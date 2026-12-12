# sloppykitty

Public host notes and pointer for the **Afterglow** PS4 browser + kernel chain (firmware **12.00 – 14.02**).

This repo is a clean public landing for the 14.02 (and nearby) jailbreak method.  
The working exploit chain, offsets, patchsets and payloads live upstream:

**Upstream (use this):**  
https://github.com/well0nez/afterglow-web

Credits: **well0nez / m0zz** (Afterglow kernel), raw13g (host scaffolding), SiSTRo (GoldHEN).

---

## What it does

- WebKit entry from the PS4 browser
- Kernel stage (Afterglow) → uid 0, R/W, RWX mmap, syscall 11
- Loads **GoldHEN 2.4b18.14** (or the included patched ps4-hen)
- Semi-tethered (re-run after full power-off / reboot)

Confirmed on hardware for 12.00 through 14.02.

---

## Quick use (no local files needed)

1. On the PS4 set a DNS that blocks Sony update servers if you want to stay on 14.02  
   (common: `45.56.67.85` or `62.210.38.117`)
2. Clear browser cookies / website data
3. Open one of the live hosts in the PS4 Internet Browser:
   - https://well0nez.github.io/afterglow-web/
   - http://webkitty.arabpixel.net/
4. Select **GoldHEN**, press start (autostart optional)
5. On failure just reopen the browser and try again. WebKit-stage fails are free.

After a successful run GoldHEN services come up. Reboot = re-run the page.

---

## Self-host / offline

Clone the real source and serve it yourself:

```sh
git clone https://github.com/well0nez/afterglow-web.git
cd afterglow-web
./serve.sh          # default port 8000
# or AFTERGLOW_PORT=8080 ./serve.sh
```

Then open `http://<your-ip>:8000/` from the PS4 browser.

The folder already contains:
- `goldhen.bin` / `hen.bin` (hen is pre-patched for the 14.00+ sceSblPfsSetKeys address)
- per-firmware `patchset-*.bin` (including 1402)
- static pages + the Afterglow JS stage

For GitHub Pages style hosting you can fork `well0nez/afterglow-web` directly and enable Pages on the `main` branch (it already has `.nojekyll`).

---

## Important notes from upstream

- The chain must start from the landing page (referrer guard).
- If you ever see “the handles are NOT defused” → **do not close the browser**; cold-start the console.
- Unpatched upstream hen.bin freezes on app launch on 14.00+; the copy in afterglow-web is already fixed.
- Expect occasional retries. WebKit failures cost nothing.

Full technical write-up and failure modes: see `TECHNICAL.md` and `README.md` in the upstream repo.

---

## License / provenance

Everything that actually runs the exploit belongs to the original authors.  
This repository only points at the public chain and gives usage notes so the method stays easy to find for 14.02 users.

If you want the full static tree under this same name, clone upstream and push the contents here yourself (or open an issue and ask).
