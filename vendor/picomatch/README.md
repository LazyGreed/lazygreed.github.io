# picomatch (vendored local patch)

Vendored copy of MIT-licensed [`picomatch@4.0.7`](https://github.com/micromatch/picomatch) (`package.json` bumped to `4.0.8` locally) with a targeted fix in `lib/parse.js` for `GHSA-fc5q-39xc-vjpf` / `CVE-2026-112366` (single-branch and nested repeating extglob ReDoS) until upstream publishes `>=4.0.8`.
