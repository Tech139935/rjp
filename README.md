# RobloxJantaParty Website

This is a static site for the RobloxJantaParty landing pages.

## Deploy with GitHub Pages

1. Create a GitHub repository and push this folder as the repository root.
2. Make sure your repo has a default branch named `main`.
3. Enable GitHub Pages in repo settings:
   - Source: `GitHub Actions / main` or `main` branch root.
4. A workflow is included at `.github/workflows/pages.yml` to publish the root site automatically.

## Custom domain

To use `robloxjantaparty.com` as your live URL:

1. Register the domain at a domain registrar.
2. Keep the `CNAME` file at the repo root; it already contains `robloxjantaparty.com`.
3. In your DNS records, point the domain to GitHub Pages:
   - `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` to `USERNAME.github.io` (replace `USERNAME` with your GitHub username)

## Local preview

Run a local web server to preview the site:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Notes

- The site is fully static and uses HTML, CSS, and JavaScript only.
- The join form includes a FormSubmit email action, which requires a live site URL or proxy to send email reliably.
