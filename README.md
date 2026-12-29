# ElNino-Improved

Drop-in host for the BreadJS/elnino FontRanges chain, tuned for the recurring failures on 14.40/14.42.

## What changed vs upstream

- Explicit retry loop (configurable 1–8) around the FontRanges entry.
- Recoverable-error classifier for `no-observer-client` / `no-observer-weakptr` and `P12FD_ENTRY_MISS`.
- Forced GC + spray-array reset between attempts.
- On-screen attempt counter and status line.
- Same modular load path; core exploit code is still the upstream `boot.fast.js` / `arw.js` / `fontranges-entry.js`.

## Usage

1. Serve this directory (or the full upstream tree with these two files overlaid).
2. Point PS5 DNS at the host, open User's Guide.
3. Adjust max retries / delay in the control strip if the first run is flaky.
4. On success the success banner appears and elfldr should be on 127.0.0.1:9021.

## 14.42 spray tweak

`src/webkit/fontranges-entry.js` raises `FR_MAX_CYCLES` to 320 and `FR_SPRAY_KEEP` to 12 on 14.40/14.42 so the CSSFontFaceSet has more harvested buckets before the `no-observer-client` abort. Other firmwares keep the upstream values.

Author: local research fork. No AI attribution in commits.
