# Personal Portfolio

A static portfolio website ready for GitHub Pages.

## Customize

Edit `index.html` and replace:

- `Your Name`
- `your.email@example.com`
- `github.com/yourusername`
- `linkedin.com/in/yourusername`
- Project titles, descriptions, and links
- The about and currently sections

The hero image is stored at `assets/hero-workspace.png`.

## Publish on GitHub Pages

From this folder:

```powershell
git init
git add .
git commit -m "Add portfolio site"
git branch -M main
```

Create a new empty repository on GitHub, then connect and push it:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Then open the repository on GitHub:

1. Go to **Settings**.
2. Open **Pages**.
3. Set the source to deploy from a branch.
4. Choose `main` and `/ (root)`.
5. Save.

Your site will publish at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

This local folder is already initialized and committed, so you only need the `git remote add` and `git push` commands once the GitHub repository exists.
