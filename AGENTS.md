# Project implementation notes

- Images live as real files in src/assets and are imported directly (no CDN pointers). Why: site is self-hosted on Vercel with no Lovable dependency.
- Keep the homepage participation calls to action in a dedicated presentation component linking to the existing invite and testimony pages; this keeps email submission logic unchanged.
