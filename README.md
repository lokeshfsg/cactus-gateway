# Cactus Gateway - Premium Web Development Agency

## MERN Stack Project
- Frontend: React (client/)
- Backend: Node/Express/MongoDB (server/)

## Local Development
```bash
npm run install:all  # Install all deps
npm run dev          # Start frontend + backend
```

## Build & Deploy to Netlify (Frontend only)
1. Local test:
   ```bash
   npm run build  # Generates client/build/
   ```
2. **Commit & push changes** to git (Netlify pulls from repo):
   ```bash
   git add .
   git commit -m "Fix Netlify build: install client deps"
   git push
   ```
3. **Netlify Dashboard** (Site > Settings > Build & deploy > Build settings):
   - **Base directory**: (blank)
   - **Build command**: Clear/delete (blank) to use netlify.toml
   - **Publish directory**: `client/build`
4. Save & Trigger deploy.

netlify.toml auto-configures:
```
[build]
  command = "npm run build"
  publish = "client/build"
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Backend: Deploy to Render Railway/Vercel separately.

Built successfully locally. Push changes to fix Netlify!

