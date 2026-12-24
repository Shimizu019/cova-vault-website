import { writeFile } from 'node:fs/promises';

const repo = 'Shimizu019/cova-vault';
const base = 'https://github.com/' + repo + '/releases';
const releases = [];
try {
  for (let page = 1; ; page++) {
    const response = await fetch('https://api.github.com/repos/' + repo + '/releases?per_page=100&page=' + page, {
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error('GitHub HTTP ' + response.status);
    const rows = await response.json();
    for (const row of rows) {
      if (row.draft) continue;
      const apks = row.assets.filter(asset => asset.state === 'uploaded' && /\.apk$/i.test(asset.name));
      if (!apks.length) continue;
      const [apk] = apks;
      const tag = row.tag_name;
      if (apks.length !== 1 || !apk.browser_download_url.startsWith(base + '/download/') ||
          !row.html_url.startsWith(base + '/tag/') || typeof tag !== 'string' ||
          typeof row.prerelease !== 'boolean' || typeof row.published_at !== 'string' || !apk.size || !Date.parse(row.published_at)) {
        throw new Error('Review APK metadata for ' + tag);
      }
      const notes = row.body?.trim() || 'See GitHub for release details.';
      const changes = notes.split(/^#+\s*what['’]s new.*$|^what(?: is|['’]s) new.*$/im)[1]?.trim();
      const highlights = changes?.split(/\r?\n\s*\r?\n/)[0].split(/\r?\n/)
        .map(line => line.replace(/^(?:[-*]|#+) /, '').replaceAll('**', '').trim()).filter(Boolean).slice(0, 4) ?? [];
      if (notes.includes('NOT yet been verified on a real device')) {
        highlights.push('Storage after a forced app close still needs testing on a physical Android device.');
      }
      releases.push({
        tag, version: tag.replace(/^v/, ''), publishedAt: row.published_at,
        stable: !row.prerelease && /^v?\d+\.\d+\.\d+$/.test(tag), prerelease: row.prerelease,
        title: row.name || tag, notes, highlights: highlights.length ? highlights : ['View release notes on GitHub.'],
        downloads: Number.isSafeInteger(apk.download_count) ? apk.download_count : undefined,
        apkName: apk.name, apkUrl: apk.browser_download_url, githubReleaseUrl: row.html_url,
        apkSize: (apk.size / 1e6).toFixed(1) + ' MB',
        checksum: /^sha256:[a-f0-9]{64}$/i.test(apk.digest) ? apk.digest.slice(7) : undefined,
      });
    }
    if (rows.length < 100) break;
  }
  if (!releases.length) throw new Error('No published APKs');
  releases.sort((a,b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  await writeFile(new URL('../src/config/site/releases.json', import.meta.url), JSON.stringify(releases, null, 2) + '\n');
  console.log('Synced', releases.length, 'releases through', releases[0].tag);
} catch (error) {
  console.warn('Release sync failed. Using checked-in snapshot.', error.message);
  if (!process.argv.includes('--offline-ok')) process.exitCode = 1;
}
