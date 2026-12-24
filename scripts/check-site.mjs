import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.mjs';

const vite = await createServer({
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});
try {
  const load = (path) => vite.ssrLoadModule('/src/' + path);
  const { initialPreview, previewBalance, applyEntry } = await load('lib/financePreview.ts');
  assert.equal(previewBalance(initialPreview), 205000);
  const spent = applyEntry(initialPreview, 'expense', '201.50', true).preview;
  assert.equal(spent.food, 100150);
  assert.equal(previewBalance(applyEntry(spent, 'income', '1.50', false).preview), 185000);
  assert(applyEntry(initialPreview, 'income', '0', false).error);
  assert(applyEntry(initialPreview, 'contribution', '1800.01', false).error);
  assert.equal(applyEntry(initialPreview, 'contribution', '1800', false).preview.saved, 300000);
  const { features } = await load('data/features.ts');
  const { documentationTopics } = await load('data/documentation.ts');
  const { moduleGroups, moduleMeta } = await load('data/moduleMeta.ts');
  assert.deepEqual(
    moduleGroups.flatMap((group) => group.keys).sort(),
    features.map((feature) => feature.key).sort(),
  );
  for (const feature of features) {
    assert(moduleMeta[feature.key], feature.key);
    assert(
      documentationTopics.some((topic) => topic.id === feature.docsId),
      feature.docsId,
    );
  }
  const { androidScreenshotKeys } = await load('components/common/PhoneMockup.tsx');
  assert.equal(new Set(androidScreenshotKeys).size, 9);
  for (const key of androidScreenshotKeys)
    assert(existsSync('public/assets/images/screenshots/' + key + '.jpg'), key);
  const { searchDemo } = await load('lib/demoSearch.ts');
  const { createInitialDemoState } = await load('data/demoData.ts');
  const data = createInitialDemoState();
  assert.deepEqual(searchDemo(data, '  '), []);
  assert.deepEqual(searchDemo(data, data.credentials[0].password), []);
  assert.equal(searchDemo(data, data.notes[0].title.toUpperCase())[0].id, 'notes');
  data.tasks.push({ id: 'test', title: 'Dynamic test task' });
  assert.equal(searchDemo(data, ' dynamic TEST ')[0].id, 'tasks');
  const { parseCentavos, formatPeso, walletSummary, savingsPercent } = await load('lib/demoMoney.ts');
  assert.equal(parseCentavos('137.62'), 13762);
  assert.equal(parseCentavos('0.10') + parseCentavos('0.20'), 30);
  assert.equal(formatPeso(355000), '₱3,550');
  assert.equal(savingsPercent(9999, 10000), 99);
  assert.equal(savingsPercent(10000, 10000), 100);
  for (const bad of ['', 'NaN', '1.002', '1e2', '-1', 'Infinity', '1x', '1000000000']) {
    assert.equal(parseCentavos(bad), null);
  }
  assert.equal(walletSummary(data.wallets, data.walletRecords).balance, 355000);
  assert.equal(searchDemo(data, 'jeepney')[0].id, 'peralog');
  assert.equal(searchDemo(data, 'lunch')[0].id, 'wallet-tracker');
  const rollover = createInitialDemoState(new Date(2026, 11, 31));
  assert.deepEqual(
    rollover.tasks.map((item) => item.dueDate),
    ['2026-12-31', '2026-12-30', '2027-01-02'],
  );
  const { releases, releaseChannel, getDownloadOptions, recommendedRelease } =
    await load('config/site/site.ts');
  const stable = releases.find((item) => item.stable && item.apkUrl);
  const beta = releases.find((item) => releaseChannel(item) === 'beta' && item.apkUrl);
  assert(stable && beta);
  assert.equal(recommendedRelease, stable);
  assert.deepEqual(getDownloadOptions([beta, stable, stable]), [stable, beta]);
  assert.deepEqual(getDownloadOptions([{ ...stable, apkUrl: undefined }, beta]), [beta]);
  assert.deepEqual(getDownloadOptions([]), []);
  const channels = new Set(releases.map(releaseChannel));
  assert(channels.has('beta') && channels.has('stable'));
  for (const [index, entry] of releases.entries()) {
    assert(!index || Date.parse(entry.publishedAt) <= Date.parse(releases[index - 1].publishedAt));
    assert.equal(
      entry.apkUrl,
      'https://github.com/Shimizu019/cova-vault/releases/download/' + entry.tag + '/' + entry.apkName,
    );
    if (entry.checksum) assert.match(entry.checksum, /^[a-f0-9]{64}$/);
  }
  for (const [page, expected] of Object.entries({
    Home: 'Explore Cova Vault',
    Download: stable.apkUrl,
    Documentation: 'Search guides',
    Changelog: 'Search versions',
    Demo: 'Start tour',
    Security: 'Common questions',
    About: 'Cova Vault',
    Features: 'Credentials',
  })) {
    const component = (await load('pages/' + page + '.tsx')).default;
    const html = renderToStaticMarkup(
      createElement(StaticRouter, { location: '/' }, createElement(component)),
    );
    assert(html.includes(expected), page);
    assert.equal(html.match(/<h1\b/g)?.length, 1, page + ' page heading');
    if (page === 'Home') {
      const screenshots = [...html.matchAll(/src="(\/assets\/images\/screenshots\/[^"]+)"/g)];
      assert(screenshots.length > 0);
      assert(html.includes('Start guided tour') && html.includes('Everything in one vault'));
      assert(html.includes('Common questions') && html.includes('Security &amp; limitations'));
      assert(!html.includes('? Windows') && !html.includes(' ? Open source'));
      const { default: VaultSample } = await load('components/common/VaultSample.tsx');
      for (const feature of features) {
        assert(html.includes('value="' + feature.key + '"'), feature.key);
        const preview = renderToStaticMarkup(createElement(VaultSample, { screen: feature.key, data }));
        assert(preview.length > 0, feature.key);
      }
      for (const [, src] of screenshots) assert(existsSync('public' + src));
    }
    if (page === 'Documentation') {
      for (const topic of documentationTopics) {
        const location = '/documentation#' + topic.id;
        const guide = renderToStaticMarkup(
          createElement(StaticRouter, { location }, createElement(component)),
        );
        assert(guide.includes('id="' + topic.id + '"'), topic.id);
      }
    }
    if (page === 'Demo') {
      assert(!html.includes('Upgrade Pro') && !html.includes('sandbox ?'));
      const renderDemo = (search) =>
        renderToStaticMarkup(
          createElement(StaticRouter, { location: '/demo?' + search }, createElement(component)),
        );
      for (const feature of features) {
        const screen = renderDemo('module=' + feature.key);
        const title = feature.key === 'calendar' ? 'Calendar' : feature.name;
        assert.equal(screen.match(/<h1\b/g)?.length, 1, feature.key + ' page heading');
        assert(screen.includes('title="' + title + '"'), feature.key);
      }
      for (const id of ['profile', 'dashboard', 'schedule', ...features.map((f) => f.key)]) {
        const phone = renderDemo('module=' + id + '&view=phone');
        assert(phone.includes('max-w-[390px]'), id);
        if (id === 'profile') assert(phone.includes('Change avatar color'));
        if (id === 'password-generator') assert(phone.includes('Use in new credential'));
      }
      assert(renderDemo('module=invalid').includes('title="Dashboard"'));
      for (const [index, target] of ['credentials', 'tasks', 'wallet', 'savings'].entries()) {
        assert(renderDemo('tour=' + (index + 1)).includes('data-tour="' + target + '"'), target);
      }
      assert(renderDemo('tour=complete').includes('Tour complete'));
    }
    if (page === 'Changelog') assert(html.includes('/documentation#backup'));
    if (page === 'Security') assert(html.includes('Windows desktop') && !html.includes('.exe'));
    if (page === 'Features') {
      for (const feature of features) assert(html.includes('href="/demo?module=' + feature.key + '"'));
    }
    if (page === 'Download' || page === 'Home') {
      assert(html.includes('GitHub release ' + stable.tag));
      assert(html.includes(stable.apkUrl) && html.includes(beta.tag));
    }
    console.log(page, 'OK');
  }
} finally {
  await vite.close();
}
