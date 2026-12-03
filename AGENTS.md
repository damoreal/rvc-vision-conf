# Project implementation notes

- Images live as real files in src/assets and are imported directly (no CDN pointers). Why: site is self-hosted on Vercel with no Lovable dependency.
- Keep the homepage participation calls to action in a dedicated presentation component linking to the existing invite and testimony pages; this keeps email submission logic unchanged.
- Keep hero title light effects and artwork breathing in CSS with one shared cycle and a static reduced-motion fallback; this preserves the approved layout without JavaScript animation loops.
- Keep conference session data and the calculated total in one shared module so schedule groups and attendance statistics cannot disagree.
