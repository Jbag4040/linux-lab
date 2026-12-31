/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Single source of truth for the cache-busting version. Bumped by scripts/bump-cache.mjs,
// which also rewrites every `?v=...` on the script tag in index.html and on every internal
// import inside js/*.js, so a browser that has old files cached in memory is forced to fetch
// the new ones instead of silently keeping stale code after a deploy.
export const VERSION = '20261231102741';
