import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-core';

const origin = 'https://potatoradar.test';
const repo = 'https://github.com/Simohara/potato-radar';
const latest = repo + '/releases/latest/download/radar-app.exe';
let browser;

before(async () => {
  browser = await chromium.launch({ channel: 'chrome' });
});
after(async () => browser?.close());

// Serve the built site in memory. Never contact GitHub or a real mirror in CI.
async function openSite(t, path, options = {}) {
  const page = await browser.newPage({ locale: 'zh-CN', ...options });
  t.after(() => page.close());
  page.setDefaultTimeout(5000);
  const external = [];
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) {
      external.push(url.href);
      return route.abort();
    }
    const file = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
    return route.fulfill({ path: 'dist' + file });
  });
  await page.goto(origin + path);
  return { page, external, errors };
}

async function stubRelease(page) {
  let calls = 0;
  await page.route('https://api.github.com/**', route => {
    calls++;
    return route.fulfill({
      headers: { 'Access-Control-Allow-Origin': origin },
      json: {
        tag_name: 'v1.2.3',
        assets: [
          { name: 'radar-app.exe', size: 1048576 },
          { name: 'radar-windows.zip', size: 2097152 },
        ],
      },
    });
  });
  return () => calls;
}

for (const path of ['/', '/zh-tw/', '/en/', '/ja/']) {
  test(path + ' renders with zero third-party requests, including lazy images', async t => {
    const { page, external, errors } = await openSite(t, path, { viewport: { width: 390, height: 844 } });
    await page.locator('#team').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => [...document.images].every(img => img.complete));
    await page.waitForLoadState('networkidle');
    assert.deepEqual(external, []);
    assert.deepEqual(errors, []);
    assert.equal(await page.locator('#team img').count(), 4);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.ok(await page.evaluate(() => [...document.images].every(img => img.naturalWidth > 0)));
    assert.ok(await page.locator('[data-check-release]').isVisible());
    assert.equal(await page.locator('[data-download-exe]').first().getAttribute('href'), latest);
  });
}

test('offline release check keeps the defaults, supports retry and caches a successful result', async t => {
  const { page, external, errors } = await openSite(t, '/');
  const check = page.locator('[data-check-release]');
  const exe = page.locator('[data-download-exe]').first();
  const zip = page.locator('[data-download-zip]');
  await check.click();
  await page.getByRole('button', { name: '重试查询' }).waitFor();
  assert.ok(external.some(url => url.startsWith('https://api.github.com/')));
  assert.equal(await exe.getAttribute('href'), latest);
  assert.equal(await zip.getAttribute('href'), repo + '/releases/latest');
  assert.ok((await page.locator('[data-download-mirror-exe]').getAttribute('href')).endsWith(latest));

  const calls = await stubRelease(page);
  await check.click();
  await page.locator('[data-version-badge]').waitFor();
  assert.equal(await exe.getAttribute('href'), repo + '/releases/download/v1.2.3/radar-app.exe');
  assert.equal(await zip.getAttribute('href'), repo + '/releases/download/v1.2.3/radar-windows.zip');
  const beforeReload = external.length;
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.locator('[data-version-badge]').innerText(), 'v1.2.3');
  assert.equal(calls(), 1);
  assert.equal(external.length, beforeReload);
  assert.deepEqual(errors, []);
});

test('keyboard focus starts only one lookup and unsigned mirrors cannot replace the download', async t => {
  const { page, external, errors } = await openSite(t, '/en/');
  let mirrorCalls = 0;
  await page.route('**/latest.json', route => {
    mirrorCalls++;
    return route.fulfill({
      headers: { 'Access-Control-Allow-Origin': origin },
      json: { version: '99.0.0', exe: 'other.exe', size: 1, sha256: '0'.repeat(64), notes: [], sig: '00'.repeat(64) },
    });
  });
  const exe = page.locator('[data-download-exe]').first();
  await exe.focus();
  await page.locator('[data-download-zip]').focus();
  await page.getByRole('button', { name: 'Try again' }).waitFor();
  assert.equal(external.length, 1);
  assert.ok(mirrorCalls > 0);
  assert.equal(await exe.getAttribute('href'), latest);
  assert.deepEqual(errors, []);
});

test('without JavaScript the static download links remain usable', async t => {
  const { page, external } = await openSite(t, '/', { javaScriptEnabled: false });
  assert.ok(await page.locator('[data-version-badge]').isVisible());
  assert.ok(await page.locator('[data-check-release]').isHidden());
  assert.equal(await page.locator('[data-download-exe]').first().getAttribute('href'), latest);
  assert.deepEqual(external, []);
});

test('a first tap on ZIP resolves the portable archive without a prior hover', async t => {
  const { page } = await openSite(t, '/', { hasTouch: true });
  const calls = await stubRelease(page);
  const target = repo + '/releases/download/v1.2.3/radar-windows.zip';
  await page.route(target, route => route.fulfill({ status: 204 }));
  const download = page.waitForRequest(target);
  await page.locator('[data-download-zip]').tap();
  await download;
  assert.equal(calls(), 1);
});
