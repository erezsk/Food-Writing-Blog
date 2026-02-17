# Publish Your Food Writing Blog (GitHub Pages)

This repo is configured to publish the read-only viewer.

## What gets published
- `index.html` (viewer)
- `styles.css`
- `viewer.js`

`editor.html` is not deployed by the workflow.

## First-time setup
1. Create a new GitHub repository.
2. In this folder, run:
```bash
git init
git add .
git commit -m "Initial blog"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
3. In GitHub: `Settings -> Pages`
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.

## Get your link
After push, GitHub Actions will run `Deploy Food Writing Blog`.
Your site URL will be:
- `https://<your-github-username>.github.io/<your-repo-name>/`

## Updating content
Because this is static hosting, edits made in `editor.html` stay local in your browser storage.
To update the public site, edit content in code and push again.
