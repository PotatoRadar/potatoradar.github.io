import {
  LATEST_ZIP_FALLBACK_URL,
  RELEASE_MIRRORS as mirrors,
  RELEASES_API as apiUrl,
  REPO_URL as repoUrl,
  UPDATE_PUBLIC_KEY_HEX as pubKeyHex,
} from '../data/release';

const CACHE_KEY = 'pr-release-v2';
const TTL_MS = 10 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 6000;
const GRACE_MS = 1500;
const SIGNED_PREFIX = 'potato-radar-update-1';
const PACKED_PREFIX = 'potato-radar-update-zip-1';

function formatSize(bytes) {
  if (!bytes || typeof bytes !== 'number' || !isFinite(bytes)) return '';
  return Math.round(bytes / (1024 * 1024)) + ' MB';
}

function normalizeVersion(v) {
  if (typeof v !== 'string') return '';
  return v.trim().replace(/^v/, '');
}

function parseVersion(v) {
  var clean = normalizeVersion(v);
  if (!clean) return null;
  var dash = clean.indexOf('-');
  var core = dash === -1 ? clean : clean.slice(0, dash);
  var pre = dash === -1 ? null : clean.slice(dash + 1);
  if (pre !== null && (!pre || !/^[A-Za-z0-9._+-]+$/.test(pre))) return null;
  var parts = core.split('.');
  if (parts.length !== 3 || !parts.every(function (p) { return /^\d+$/.test(p); })) {
    return null;
  }
  return {
    nums: [Number(parts[0]), Number(parts[1]), Number(parts[2])],
    isStable: pre === null,
    pre: pre || '',
  };
}

function compareVersion(a, b) {
  var pa = parseVersion(a);
  var pb = parseVersion(b);
  if (!pa && !pb) return 0;
  if (pa && !pb) return 1;
  if (!pa && pb) return -1;
  for (var i = 0; i < 3; i++) {
    if (pa.nums[i] !== pb.nums[i]) return pa.nums[i] > pb.nums[i] ? 1 : -1;
  }
  if (pa.isStable !== pb.isStable) return pa.isStable ? 1 : -1;
  if (pa.pre === pb.pre) return 0;
  return pa.pre > pb.pre ? 1 : -1;
}

function isPlainAsset(name, ext) {
  return (
    typeof name === 'string' &&
    name.toLowerCase().endsWith(ext) &&
    /^[A-Za-z0-9._-]+$/.test(name)
  );
}

function hexToBytes(hex) {
  if (typeof hex !== 'string' || hex.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(hex)) {
    return null;
  }
  var out = new Uint8Array(hex.length / 2);
  for (var i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(2 * i, 2 * i + 2), 16);
  }
  return out;
}

function importVerifyKey() {
  if (!window.crypto || !window.crypto.subtle) return Promise.resolve(null);
  var raw = hexToBytes(pubKeyHex);
  if (!raw || raw.length !== 32) return Promise.resolve(null);
  return window.crypto.subtle
    .importKey('raw', raw, { name: 'Ed25519' }, false, ['verify'])
    .catch(function () {
      return null;
    });
}

function verifyEd25519(cryptoKey, lines, sigHex) {
  if (!cryptoKey) return Promise.resolve(false);
  var sig = hexToBytes(sigHex);
  if (!sig || sig.length !== 64) return Promise.resolve(false);
  var msg = new TextEncoder().encode(lines.join('\n'));
  return window.crypto.subtle
    .verify('Ed25519', cryptoKey, sig, msg)
    .catch(function () {
      return false;
    });
}

function fetchJsonWithTimeout(url, headers) {
  var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
  var timer = ctrl
    ? setTimeout(function () {
        ctrl.abort();
      }, REQUEST_TIMEOUT_MS)
    : null;
  return fetch(url, {
    headers: headers || {},
    signal: ctrl ? ctrl.signal : undefined,
  })
    .then(function (res) {
      if (!res.ok) return null;
      return res.json();
    })
    .catch(function () {
      return null;
    })
    .finally(function () {
      if (timer) clearTimeout(timer);
    });
}

function parseGithubRelease(release) {
  if (!release || typeof release.tag_name !== 'string') return null;
  var version = normalizeVersion(release.tag_name);
  if (!parseVersion(version)) return null;
  var assets = Array.isArray(release.assets) ? release.assets : [];
  var exeAsset = assets.find(function (a) {
    return a && isPlainAsset(a.name, '.exe');
  });
  var zipAsset = assets.find(function (a) {
    return (
      a &&
      isPlainAsset(a.name, '.zip') &&
      /windows/i.test(a.name) &&
      !/news/i.test(a.name)
    );
  });
  if (!exeAsset) return null;
  return {
    source: 'github',
    version: version,
    tag: 'v' + version,
    exeName: exeAsset.name,
    exeSize: typeof exeAsset.size === 'number' ? exeAsset.size : 0,
    exeUrl: exeAsset.browser_download_url || '',
    zipName: zipAsset ? zipAsset.name : '',
    zipSize: zipAsset && typeof zipAsset.size === 'number' ? zipAsset.size : 0,
    zipUrl: zipAsset ? zipAsset.browser_download_url || '' : '',
  };
}

function verifyMirrorRelease(data, cryptoKey, mirrorBase) {
  if (!data || !cryptoKey) return Promise.resolve(null);
  if (
    typeof data.version !== 'string' ||
    !parseVersion(data.version) ||
    !isPlainAsset(data.exe, '.exe') ||
    typeof data.size !== 'number' ||
    typeof data.sha256 !== 'string' ||
    !Array.isArray(data.notes) ||
    !data.notes.every(function (n) { return typeof n === 'string'; }) ||
    typeof data.sig !== 'string'
  ) {
    return Promise.resolve(null);
  }

  var exeLines = [SIGNED_PREFIX, data.version, data.exe, String(data.size), data.sha256].concat(
    data.notes,
  );
  return verifyEd25519(cryptoKey, exeLines, data.sig).then(function (okExe) {
    if (!okExe) return null;
    var hasZip = data.zip && typeof data.zip === 'object';
    var zipPromise = hasZip
      ? isPlainAsset(data.zip.name, '.zip') &&
        typeof data.zip.size === 'number' &&
        typeof data.zip.sha256 === 'string' &&
        typeof data.zip.sig === 'string'
        ? verifyEd25519(
            cryptoKey,
            [
              PACKED_PREFIX,
              data.version,
              data.zip.name,
              String(data.zip.size),
              data.zip.sha256,
            ],
            data.zip.sig,
          )
        : Promise.resolve(false)
      : Promise.resolve(false);

    return zipPromise.then(function (okZip) {
      var version = normalizeVersion(data.version);
      return {
        source: 'mirror',
        mirrorBase: mirrorBase,
        version: version,
        tag: 'v' + version,
        exeName: data.exe,
        exeSize: data.size,
        exeUrl: '',
        zipName: okZip ? data.zip.name : '',
        zipSize: okZip ? data.zip.size : 0,
        zipUrl: '',
      };
    });
  });
}

function applyRelease(info) {
  if (!info || !info.version) return;
  document.querySelectorAll('[data-release-version]').forEach(function (el) {
    el.textContent = info.version;
  });
  if (info.exeUrl) {
    document.querySelectorAll('[data-download-exe]').forEach(function (el) {
      el.setAttribute('href', info.exeUrl);
    });
  }
  if (info.exeSize) {
    document.querySelectorAll('[data-exe-size]').forEach(function (el) {
      el.textContent = info.exeSize;
      el.hidden = false;
    });
  }
  if (info.zipUrl) {
    document.querySelectorAll('[data-download-zip]').forEach(function (el) {
      el.setAttribute('href', info.zipUrl);
    });
  }
  if (info.zipSize) {
    document.querySelectorAll('[data-zip-size]').forEach(function (el) {
      el.textContent = info.zipSize;
      el.hidden = false;
    });
  }
  if (info.mirrorExeUrl) {
    document.querySelectorAll('[data-download-mirror-exe]').forEach(function (el) {
      el.setAttribute('href', info.mirrorExeUrl);
    });
  }
}

function finalizeResults(results) {
  if (!results.length) return;
  var best = results[0];
  for (var i = 1; i < results.length; i++) {
    var cmp = compareVersion(results[i].version, best.version);
    if (cmp > 0 || (cmp === 0 && results[i].source === 'github' && best.source !== 'github')) {
      best = results[i];
    }
  }
  var fastestMirror = results.find(function (r) {
    return r.source === 'mirror' && r.version === best.version && r.mirrorBase;
  });
  var mirrorBase = fastestMirror ? fastestMirror.mirrorBase : mirrors[0];
  var dlPrefix = repoUrl + '/releases/download/' + best.tag + '/';
  var zipName = best.zipName;
  var zipSize = best.zipSize;
  if (!zipName) {
    var withZip = results.find(function (r) {
      return r.version === best.version && r.zipName;
    });
    if (withZip) {
      zipName = withZip.zipName;
      zipSize = withZip.zipSize;
    }
  }

  var info = {
    version: best.tag,
    exeUrl: best.exeUrl || dlPrefix + best.exeName,
    exeSize: formatSize(best.exeSize),
    zipUrl: best.zipUrl || (zipName ? dlPrefix + zipName : ''),
    zipSize: formatSize(zipSize),
    mirrorExeUrl: mirrorBase ? mirrorBase + '/releases/download/' + best.tag + '/' + best.exeName : '',
  };

  applyRelease(info);

  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: info }));
  } catch (_err) {
    /* ignore cache write errors */
  }
}

function enableVersionCheck() {
  const button = document.querySelector('[data-check-release]');
  const badge = document.querySelector('[data-version-badge]');
  if (!button || !badge) return;

  try {
    var cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      var cached = JSON.parse(cachedRaw);
      if (cached && cached.ts && Date.now() - cached.ts < TTL_MS && cached.data) {
        applyRelease(cached.data);
        return;
      }
    }
  } catch (_err) {
    /* ignore cache errors */
  }

  // Loading the page (including lazy images) must never contact a release host.
  // Keep the permanent links usable even while discovery is running or offline.
  badge.hidden = true;
  button.hidden = false;
  button.addEventListener('click', check);
  let pending;
  const intent = new AbortController();
  for (const link of document.querySelectorAll('[data-download-exe], [data-download-zip], [data-download-mirror-exe]')) {
    link.addEventListener('pointermove', check, { signal: intent.signal });
    link.addEventListener('focus', check, { signal: intent.signal });
  }

  function check() {
    if (button.disabled || button.hidden) return pending;
    intent.abort();
    button.disabled = true;
    button.textContent = button.dataset.checking;
    pending = discoverRelease().then(results => {
      if (results.length) {
        finalizeResults(results);
        button.hidden = true;
        badge.hidden = false;
      } else {
        button.disabled = false;
        button.textContent = button.dataset.retry;
      }
    });
    return pending;
  }

  // The ZIP filename contains the version. A first tap can arrive before
  // discovery finishes. Wait briefly on plain ZIP clicks only.
  const zip = document.querySelector('[data-download-zip]');
  zip?.addEventListener('click', async event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (zip.href !== LATEST_ZIP_FALLBACK_URL || button.hidden) return;
    event.preventDefault();
    if (zip.ariaBusy === 'true') return;
    zip.ariaBusy = 'true';
    try {
      await Promise.race([check(), new Promise(resolve => setTimeout(resolve, 2500))]);
    } finally {
      zip.ariaBusy = 'false';
      location.assign(zip.href);
    }
  });
}

async function discoverRelease() {
  const cryptoKey = await importVerifyKey();
  const tasks = [
    fetchJsonWithTimeout(apiUrl, { Accept: 'application/vnd.github+json' }).then(parseGithubRelease),
  ];

  // Only use mirror metadata if this browser can verify its Ed25519 signature.
  if (cryptoKey) {
    for (const mirrorBase of mirrors) {
      const url = mirrorBase + '/releases/latest/download/latest.json';
      tasks.push(fetchJsonWithTimeout(url).then(data => verifyMirrorRelease(data, cryptoKey, mirrorBase)));
    }
  }

  // Preserve the 1.5s comparison window after the first usable result.
  const results = [];
  let graceTimer;
  await new Promise(resolve => {
    const collect = tasks.map(async task => {
      const entry = await task;
      if (!entry) return;
      results.push(entry);
      if (results.length === 1) graceTimer = setTimeout(resolve, GRACE_MS);
    });
    Promise.allSettled(collect).then(resolve);
  });
  clearTimeout(graceTimer);
  return results;
}

enableVersionCheck();
