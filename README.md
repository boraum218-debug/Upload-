# Khmer wedding e-invitation (Um Bora & Hai Naka)
- Details: `src/data/wedding.js` · Text (Khmer/English): `src/i18n.js`
- Photos: `python3 scripts/photos.py <folder>` (re-encodes to WebP, drops EXIF/GPS)
- Run: `npm install && npm run dev` · Build for Vercel: `npx vite build` (output `dist`)
- After the first deploy, set `VITE_SITE_URL` in `.env` (and in Vercel > Settings > Environment Variables) to the live address so the link preview image works, then redeploy.
- One-file preview: `PREVIEW=1 npx vite build`
