export interface RepoStats {
  stars: number | null;
  latestCommitSha: string | null;
  latestCommitDate: string | null;
  latestCommitUrl: string;
  ciBadgeUrl: string;
  ciWorkflowUrl: string;
  repologyUrl: string;
}

const REPO_URL = 'https://github.com/quassel/quassel';

const FALLBACK_STATS: RepoStats = {
  stars: null,
  latestCommitSha: null,
  latestCommitDate: null,
  latestCommitUrl: `${REPO_URL}/commits/master`,
  ciBadgeUrl: `${REPO_URL}/actions/workflows/main.yml/badge.svg?branch=master`,
  ciWorkflowUrl: `${REPO_URL}/actions/workflows/main.yml?query=branch%3Amaster`,
  repologyUrl: 'https://repology.org/project/quassel/versions',
};

let cachedRepoPromise: Promise<RepoStats> | null = null;

/**
 * Fetches lightweight repository metadata (stars and latest master commit)
 * from the GitHub API once per build. Falls back gracefully if offline.
 */
export function getRepoStats(): Promise<RepoStats> {
  if (cachedRepoPromise) return cachedRepoPromise;

  cachedRepoPromise = (async (): Promise<RepoStats> => {
    try {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'quassel-site-build',
      };
      const token = process.env.GITHUB_TOKEN;
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);

      const [repoRes, commitRes] = await Promise.all([
        fetch('https://api.github.com/repos/quassel/quassel', {
          headers,
          signal: controller.signal,
        }),
        fetch('https://api.github.com/repos/quassel/quassel/commits/master', {
          headers,
          signal: controller.signal,
        }),
      ]);
      clearTimeout(timeout);

      let stars: number | null = null;
      if (repoRes.ok) {
        const repoJson = (await repoRes.json()) as { stargazers_count?: number };
        if (typeof repoJson.stargazers_count === 'number') {
          stars = repoJson.stargazers_count;
        }
      }

      let latestCommitSha: string | null = null;
      let latestCommitDate: string | null = null;
      let latestCommitUrl = FALLBACK_STATS.latestCommitUrl;
      if (commitRes.ok) {
        const commitJson = (await commitRes.json()) as {
          sha?: string;
          html_url?: string;
          commit?: { committer?: { date?: string }; author?: { date?: string } };
        };
        if (commitJson.sha) {
          latestCommitSha = commitJson.sha.slice(0, 7);
        }
        const rawDate = commitJson.commit?.committer?.date ?? commitJson.commit?.author?.date;
        if (rawDate) {
          latestCommitDate = rawDate.slice(0, 10);
        }
        if (commitJson.html_url) {
          latestCommitUrl = commitJson.html_url;
        }
      }

      return {
        ...FALLBACK_STATS,
        stars,
        latestCommitSha,
        latestCommitDate,
        latestCommitUrl,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`[repo] Could not query GitHub repo stats (${msg}); using fallback.`);
      return FALLBACK_STATS;
    }
  })();

  return cachedRepoPromise;
}
