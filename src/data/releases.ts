export interface ReleaseAsset {
  label: string;
  description: string;
  filename: string;
  url: string;
  sha256Url?: string;
  size: string;
  primary?: boolean;
}

export interface ReleaseInfo {
  version: string;
  minorSeries: string;
  date: string;
  githubReleaseUrl: string;
  allGithubReleasesUrl: string;
  changelogUrl: string;
  historicPubUrl: string;
  source: 'github-api' | 'fallback';
  assets: {
    windows: ReleaseAsset[];
    macos: ReleaseAsset[];
    source: ReleaseAsset[];
  };
  nightlies: {
    windowsUrl: string;
    macosUrl: string;
    nightlyIndexUrl: string;
    actionsUrl: string;
    ubuntuStablePpa: string;
    ubuntuGitPpa: string;
    unofficialWikiUrl: string;
  };
}

const NIGHTLIES = {
  windowsUrl: 'https://nightly.link/quassel/quassel/workflows/main/master/Windows.zip',
  macosUrl: 'https://nightly.link/quassel/quassel/workflows/main/master/macOS.zip',
  nightlyIndexUrl: 'https://nightly.link/quassel/quassel/workflows/main/master',
  actionsUrl: 'https://github.com/quassel/quassel/actions?query=branch%3Amaster',
  ubuntuStablePpa: 'https://launchpad.net/~mamarley/+archive/quassel',
  ubuntuGitPpa: 'https://launchpad.net/~mamarley/+archive/quassel-git',
  unofficialWikiUrl: 'https://bugs.quassel-irc.org/projects/quassel-irc/wiki#Unofficial-builds',
};

const REPO_BASE = 'https://github.com/quassel/quassel';
const ALL_GITHUB_RELEASES_URL = `${REPO_BASE}/releases`;
const HISTORIC_PUB_URL = 'https://pub.quassel-irc.org/';

// Offline / rate-limit fallback (kept up-to-date as a baseline)
export const FALLBACK_RELEASE: ReleaseInfo = {
  version: '0.14.0',
  minorSeries: '0.14.x',
  date: '2022-01-01',
  githubReleaseUrl: `${REPO_BASE}/releases/tag/0.14.0`,
  allGithubReleasesUrl: ALL_GITHUB_RELEASES_URL,
  changelogUrl: `${REPO_BASE}/blob/0.14.0/ChangeLog`,
  historicPubUrl: HISTORIC_PUB_URL,
  source: 'fallback',
  assets: {
    windows: [
      {
        label: 'Windows Installer (64-bit)',
        description: 'Includes Core, Client, and standalone Monolithic Client',
        filename: 'quassel-windows-setup-0.14.0.exe',
        url: `${REPO_BASE}/releases/download/0.14.0/quassel-windows-setup-0.14.0.exe`,
        sha256Url: `${REPO_BASE}/releases/download/0.14.0/quassel-windows-setup-0.14.0.exe.sha256sum`,
        size: '79.5 MB',
        primary: true,
      },
      {
        label: 'Windows Portable Archive (64-bit)',
        description: 'All binaries packaged in a .7z archive',
        filename: 'quassel-windows-0.14.0.7z',
        url: `${REPO_BASE}/releases/download/0.14.0/quassel-windows-0.14.0.7z`,
        sha256Url: `${REPO_BASE}/releases/download/0.14.0/quassel-windows-0.14.0.7z.sha256sum`,
        size: '78.7 MB',
      },
    ],
    macos: [
      {
        label: 'macOS Monolithic Client',
        description: 'All-in-one standalone client (no separate core needed)',
        filename: 'QuasselMono-macOS-0.14.0.dmg',
        url: `${REPO_BASE}/releases/download/0.14.0/QuasselMono-macOS-0.14.0.dmg`,
        sha256Url: `${REPO_BASE}/releases/download/0.14.0/QuasselMono-macOS-0.14.0.dmg.sha256sum`,
        size: '83.8 MB',
        primary: true,
      },
      {
        label: 'macOS Client',
        description: 'Thin GUI client (connects to a remote Quassel Core)',
        filename: 'QuasselClient-macOS-0.14.0.dmg',
        url: `${REPO_BASE}/releases/download/0.14.0/QuasselClient-macOS-0.14.0.dmg`,
        sha256Url: `${REPO_BASE}/releases/download/0.14.0/QuasselClient-macOS-0.14.0.dmg.sha256sum`,
        size: '82.3 MB',
      },
      {
        label: 'macOS Core',
        description: 'Always-on server daemon for macOS',
        filename: 'QuasselCore-macOS-0.14.0.dmg',
        url: `${REPO_BASE}/releases/download/0.14.0/QuasselCore-macOS-0.14.0.dmg`,
        sha256Url: `${REPO_BASE}/releases/download/0.14.0/QuasselCore-macOS-0.14.0.dmg.sha256sum`,
        size: '7.4 MB',
      },
    ],
    source: [
      {
        label: 'Source Tarball (.tar.xz)',
        description: 'Complete source code for Linux, BSD, macOS, and Windows',
        filename: 'quassel-0.14.0.tar.xz',
        url: `${REPO_BASE}/releases/download/0.14.0/quassel-0.14.0.tar.xz`,
        sha256Url: `${REPO_BASE}/releases/download/0.14.0/quassel-0.14.0.tar.xz.sha256sum`,
        size: '3.8 MB',
        primary: true,
      },
    ],
  },
  nightlies: NIGHTLIES,
};

interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name: string;
  name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  html_url: string;
  assets: GitHubAsset[];
}

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  if (bytes >= 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }
  return `${bytes} B`;
}

function getMinorSeries(version: string): string {
  const parts = version.replace(/^v/i, '').split('.');
  if (parts.length >= 2) {
    return `${parts[0]}.${parts[1]}.x`;
  }
  return `${version}.x`;
}

function isPreReleaseTag(tag: string): boolean {
  return /[-_.](rc|alpha|beta|pre|dev)\d*/i.test(tag);
}

function archSuffix(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower.includes('arm64') || lower.includes('aarch64')) return ' (ARM64)';
  if (lower.includes('x86_64') || lower.includes('x64')) return ' (x86_64)';
  if (lower.includes('universal')) return ' (Universal)';
  return '';
}

function classifyAssets(ghAssets: GitHubAsset[]): ReleaseInfo['assets'] {
  const checksumMap = new Map<string, string>();
  for (const a of ghAssets) {
    if (a.name.endsWith('.sha256sum')) {
      checksumMap.set(a.name.slice(0, -'.sha256sum'.length), a.browser_download_url);
    } else if (a.name.endsWith('.sha256')) {
      checksumMap.set(a.name.slice(0, -'.sha256'.length), a.browser_download_url);
    }
  }

  const windows: ReleaseAsset[] = [];
  const macos: ReleaseAsset[] = [];
  const source: ReleaseAsset[] = [];

  for (const a of ghAssets) {
    const name = a.name;
    const lower = name.toLowerCase();
    // Skip checksum / signature sidecar files
    if (/\.(sha256sum|sha256|sha512sum|asc|sig)$/.test(lower)) continue;

    const sha256Url = checksumMap.get(name);
    const size = formatBytes(a.size);
    const arch = archSuffix(name);

    if (lower.endsWith('.exe')) {
      windows.push({
        label: `Windows Installer${arch || ' (64-bit)'}`,
        description: 'Includes Core, Client, and standalone Monolithic Client',
        filename: name,
        url: a.browser_download_url,
        sha256Url,
        size,
        primary: true,
      });
    } else if (lower.includes('windows') && (lower.endsWith('.7z') || lower.endsWith('.zip'))) {
      const ext = lower.endsWith('.7z') ? '.7z' : '.zip';
      windows.push({
        label: `Windows Portable Archive${arch || ' (64-bit)'}`,
        description: `All binaries packaged in a ${ext} archive`,
        filename: name,
        url: a.browser_download_url,
        sha256Url,
        size,
      });
    } else if (lower.endsWith('.dmg')) {
      if (lower.includes('mono')) {
        macos.push({
          label: `macOS Monolithic Client${arch}`,
          description: 'All-in-one standalone client (no separate core needed)',
          filename: name,
          url: a.browser_download_url,
          sha256Url,
          size,
          primary: true,
        });
      } else if (lower.includes('client')) {
        macos.push({
          label: `macOS Client${arch}`,
          description: 'Thin GUI client (connects to a remote Quassel Core)',
          filename: name,
          url: a.browser_download_url,
          sha256Url,
          size,
        });
      } else if (lower.includes('core')) {
        macos.push({
          label: `macOS Core${arch}`,
          description: 'Always-on server daemon for macOS',
          filename: name,
          url: a.browser_download_url,
          sha256Url,
          size,
        });
      } else {
        macos.push({
          label: `macOS Package${arch}`,
          description: 'macOS disk image',
          filename: name,
          url: a.browser_download_url,
          sha256Url,
          size,
        });
      }
    } else if (/\.(tar\.xz|tar\.bz2|tar\.gz)$/.test(lower)) {
      const extMatch = lower.match(/\.(tar\.(?:xz|bz2|gz))$/);
      const ext = extMatch ? `.${extMatch[1]}` : '';
      source.push({
        label: `Source Tarball (${ext})`,
        description: 'Complete source code for Linux, BSD, macOS, and Windows',
        filename: name,
        url: a.browser_download_url,
        sha256Url,
        size,
        primary: ext === '.tar.xz' || source.length === 0,
      });
    }
  }

  // Sort primary assets first, and for macOS keep Mono -> Client -> Core ordering
  windows.sort((a, b) => Number(Boolean(b.primary)) - Number(Boolean(a.primary)));
  const macOrder = (lbl: string) =>
    lbl.includes('Monolithic') ? 0 : lbl.includes('Client') ? 1 : lbl.includes('Core') ? 2 : 3;
  macos.sort((a, b) => macOrder(a.label) - macOrder(b.label));

  return { windows, macos, source };
}

let cachedPromise: Promise<ReleaseInfo> | null = null;

/**
 * Fetches the latest STABLE Quassel release from GitHub Releases at build time.
 * Strictly ignores drafts, GitHub Pre-releases, and rc/alpha/beta tags.
 * Caches the result for the duration of the build and falls back cleanly if offline.
 */
export function getLatestRelease(): Promise<ReleaseInfo> {
  if (cachedPromise) return cachedPromise;

  cachedPromise = (async (): Promise<ReleaseInfo> => {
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

      const res = await fetch('https://api.github.com/repos/quassel/quassel/releases?per_page=20', {
        headers,
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!res.ok) {
        console.warn(`[releases] GitHub API returned HTTP ${res.status}; using fallback release.`);
        return FALLBACK_RELEASE;
      }

      const releases = (await res.json()) as GitHubRelease[];
      const stable = releases.find(
        (r) => !r.draft && !r.prerelease && !isPreReleaseTag(r.tag_name)
      );

      if (!stable) {
        console.warn('[releases] No stable release found in GitHub API response; using fallback.');
        return FALLBACK_RELEASE;
      }

      const version = stable.tag_name.replace(/^v/i, '');
      const assets = classifyAssets(stable.assets ?? []);
      const hasAnyAssets =
        assets.windows.length > 0 || assets.macos.length > 0 || assets.source.length > 0;

      if (!hasAnyAssets) {
        console.warn(`[releases] Stable release ${version} had no recognized assets; using fallback.`);
        return FALLBACK_RELEASE;
      }

      return {
        version,
        minorSeries: getMinorSeries(version),
        date: stable.published_at ? stable.published_at.slice(0, 10) : FALLBACK_RELEASE.date,
        githubReleaseUrl: stable.html_url,
        allGithubReleasesUrl: ALL_GITHUB_RELEASES_URL,
        changelogUrl: `${REPO_BASE}/blob/${encodeURIComponent(stable.tag_name)}/ChangeLog`,
        historicPubUrl: HISTORIC_PUB_URL,
        source: 'github-api',
        assets: {
          windows: assets.windows.length > 0 ? assets.windows : FALLBACK_RELEASE.assets.windows,
          macos: assets.macos.length > 0 ? assets.macos : FALLBACK_RELEASE.assets.macos,
          source: assets.source.length > 0 ? assets.source : FALLBACK_RELEASE.assets.source,
        },
        nightlies: NIGHTLIES,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`[releases] Could not query GitHub Releases (${msg}); using fallback release.`);
      return FALLBACK_RELEASE;
    }
  })();

  return cachedPromise;
}
