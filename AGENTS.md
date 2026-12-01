# Project implementation notes

- Images live as real files in src/assets and are imported directly (no CDN pointers). Why: site is self-hosted on Vercel with no Lovable dependency.

- The hero uses the local Manifestation artwork with CSS-only light layers and pointer depth; keep touch scrolling native and honor reduced-motion preferences to avoid heavy rendering or permission-dependent effects.
- Pre-artwork-hero restore checkpoint: `0af304a`; restore the affected files from this commit if the photo-carousel design is requested again.
