export const REPO = 'Simohara/potato-radar';
export const ORG_URL = 'https://github.com/PotatoRadar';
export const REPO_URL = 'https://github.com/Simohara/potato-radar';
export const RELEASES_API = 'https://api.github.com/repos/Simohara/potato-radar/releases/latest';
export const RELEASES_PAGE = 'https://github.com/Simohara/potato-radar/releases/latest';

// Permanent versionless entrypoints (never hardcode a specific release tag).
export const LATEST_EXE_URL =
  'https://github.com/Simohara/potato-radar/releases/latest/download/radar-app.exe';
export const LATEST_ZIP_FALLBACK_URL = RELEASES_PAGE;

// Ed25519 public key matching `crates/radar-app/src/update.rs` for verifying mirrored `latest.json`.
export const UPDATE_PUBLIC_KEY_HEX =
  'e4dae9e64a1abdc8a44c67d6078b51b6ef1f43a373f183b411d0f32e2224746b';

// CORS-enabled mirror prefixes aligned with `crates/radar-app/src/update.rs`.
export const RELEASE_MIRRORS = [
  'https://gh-proxy.org/https://github.com/Simohara/potato-radar',
  'https://cdn.gh-proxy.org/https://github.com/Simohara/potato-radar',
  'https://cdn.crashmc.com/https://github.com/Simohara/potato-radar',
  'https://cors.isteed.cc/github.com/Simohara/potato-radar',
] as const;

export const DEFAULT_MIRROR_EXE_URL = `${RELEASE_MIRRORS[0]}/releases/latest/download/radar-app.exe`;

export const QQ_GROUP = '274187814';
export const AFDIAN_URL = 'https://ifdian.net/a/Tsurumi2778';
export const BMAC_URL = 'https://buymeacoffee.com/Simohara';
export const LICENSE_URL = 'https://github.com/Simohara/potato-radar/blob/main/LICENSE';
export const LICENSE_EXCEPTION_URL =
  'https://github.com/Simohara/potato-radar/blob/main/LICENSE-EXCEPTION';
export const PRIVACY_ISSUES_URL = 'https://github.com/Simohara/potato-radar/issues';
