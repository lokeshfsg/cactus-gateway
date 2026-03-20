# Netlify Deployment Fix - TODO

- [x] Create TODO.md with steps
- [x] Update root package.json: Add client npm install to build script
- [x] Update netlify.toml: Set command to use root npm run build
- [x] Test locally: Run `npm run build` and verify client/build/index.html exists
- [x] Local build succeeded: client/build ready (warnings ESLint only, non-fatal)
- [ ] User: git add/commit/push fixes to repo
- [x] User: In Netlify dashboard, set Build command blank, Publish directory `client/build`
- [ ] User: Trigger new deploy (will use updated package.json + toml)
- [ ] Verify live site works (SPA routing, etc.)
