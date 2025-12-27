Calculator — Deploy to Vercel

This is a static calculator site (HTML, CSS, JS). Files:
- index.html
- styles.css
- calculator.js

Two easy deployment options are provided below: via the Vercel web dashboard (recommended) or the Vercel CLI.

1) Deploy via Vercel web (GitHub)
- Create a GitHub repository and push this project.
  ```powershell
  cd "z:\ROZA\december25\calculator"
  git init
  git add .
  git commit -m "Initial commit - calculator site"
  git branch -M main
  git remote add origin https://github.com/<your-username>/<repo-name>.git
  git push -u origin main
  ```
- Go to https://vercel.com, sign in, click "New Project", import your GitHub repo, accept defaults for a static site, and deploy.

2) Deploy via Vercel CLI (fast, from your machine)
- Install Node.js and npm if needed, then install Vercel CLI:
  ```powershell
  npm i -g vercel
  ```
- Login and deploy:
  ```powershell
  cd "z:\ROZA\december25\calculator"
  vercel login
  vercel --prod
  ```
- Follow prompts; Vercel will upload the files and give you a public URL.

Notes and tips
- Vercel auto-detects static sites. No build step required for this project.
- If you want a custom domain, add it in the Vercel dashboard after deployment.
- The public URL is persisted for each production deploy.

Files of interest
- [december25/calculator/index.html](december25/calculator/index.html)
- [december25/calculator/styles.css](december25/calculator/styles.css)
- [december25/calculator/calculator.js](december25/calculator/calculator.js)

If you want, I can:
- Initialize a Git repo and push to GitHub for you (you'll need to provide a repo URL or grant access).
- Run the `vercel` CLI from your machine (I can show exact commands and options).
