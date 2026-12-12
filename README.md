# sloppykitty

Own host for the **Afterglow** PS4 browser + kernel jailbreak (firmware **12.00 – 14.02**).

Offsets, stage and scaffolding taken from the public afterglow-web tree by well0nez / m0zz.

**Live upstream reference:** https://github.com/well0nez/afterglow-web  
**This repo:** https://github.com/karter-captain/sloppykitty

---

## Status

Text / JS / HTML host files are in place.  
**Binary payloads still need to be added** (they are large and binary):

- `goldhen.bin`
- `hen.bin` (the patched copy from afterglow-web)
- `patchset-1200.bin` … `patchset-1402.bin`

Download them from the upstream repo and drop them in the root of this repo, then push.

Once the bins are present you can:

```sh
./serve.sh
# open http://<your-ip>:8000/ on the PS4 browser
```

or enable GitHub Pages on the `main` branch (`.nojekyll` is already here).

---

## Quick use once bins are present

1. Block updates with DNS if desired (`45.56.67.85` / `62.210.38.117`)
2. Clear PS4 browser data
3. Open the host page
4. Choose GoldHEN → start
5. Re-run after every full reboot

14.02 offsets inherit from the 14.00 table (see `ps4_offsets.js`).

Credits stay with the original authors. This is just the public mirror under the name you chose.
