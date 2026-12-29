import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run "npm run build" first.');
  process.exit(1);
}

function collectHtmlFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = collectHtmlFiles(distDir);
const broken = [];

// Match href="..." and src="..." attributes in HTML elements
const attrRe = /\b(?:href|src)=["']([^"']+)["']/gi;

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const relPage = path.relative(distDir, file);
  let match;
  while ((match = attrRe.exec(content)) !== null) {
    const raw = match[1].trim();
    if (
      !raw ||
      !raw.startsWith('/') ||
      raw.startsWith('//')
    ) {
      continue;
    }
    const cleanPath = raw.split('#')[0].split('?')[0];
    if (!cleanPath || cleanPath === '/') continue;

    const target = path.join(distDir, cleanPath.slice(1));
    const exists =
      (fs.existsSync(target) && fs.statSync(target).isFile()) ||
      fs.existsSync(path.join(target, 'index.html'));

    if (!exists) {
      broken.push({ page: relPage, target: raw });
    }
  }
}

for (const required of [
  'index.html',
  'downloads/index.html',
  'rss.xml',
  'feed.xml',
  'CNAME',
  'pagefind/pagefind.js',
]) {
  if (!fs.existsSync(path.join(distDir, required))) {
    broken.push({ page: '(required output)', target: `/${required}` });
  }
}

if (broken.length > 0) {
  console.error(`Found ${broken.length} broken internal link(s)/asset(s):`);
  for (const item of broken) {
    console.error(`  - ${item.page}: ${item.target}`);
  }
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML files: 0 broken internal links or missing assets.`);
