# Futrix Teamwork

## New repository
1. Create a GitHub repo named `futrix-teamwork`.
2. Clone the repo, add this project structure, and commit.
3. Push to `main`.

## Local development
```bash
cd frontend
npm install
npm run dev
```

## Deploy to GitHub Pages
1. Ensure `main` contains `.github/workflows/deploy.yml`.
2. Push to `main` to trigger Actions.
3. In repo Settings -> Pages, set Source to `gh-pages` / `root`.

## Bind teamwork.futrix.eu
1. Add a CNAME record in DNS pointing to `Jack007777.github.io`.
2. In repo Settings -> Pages, set Custom domain to `teamwork.futrix.eu`.
3. Enable HTTPS.
