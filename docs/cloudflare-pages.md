# Deploy to Cloudflare Pages

## Prerequisites

- Hugo site pushed to [github.com/jeff123wang/freelance](https://github.com/jeff123wang/freelance)
- Cloudflare account (free)

## One-time setup

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. Authorize GitHub and select the **freelance** repository
4. Configure build:

| Setting | Value |
|---------|-------|
| Production branch | `main` |
| Framework preset | Hugo |
| Build command | `hugo` |
| Build output directory | `public` |

5. Add environment variable:

| Variable | Value |
|----------|-------|
| `HUGO_VERSION` | `0.163.1` |

6. Click **Save and Deploy**

## After first deploy

1. Note your URL: `https://freelance.pages.dev` (or the name you chose)
2. Update `baseURL` in `hugo.toml` to match your live URL
3. Commit and push — Cloudflare rebuilds automatically

## Custom domain (optional)

1. In your Pages project → **Custom domains** → **Set up a custom domain**
2. Follow DNS instructions (Cloudflare manages records if your domain is on Cloudflare)

## Contact form

1. Create a free form at [formspree.io](https://formspree.io)
2. Replace `params.formAction` in `hugo.toml` with your Formspree endpoint
3. Push to redeploy

## Local preview

Install Hugo: [gohugo.io/installation](https://gohugo.io/installation/)

```powershell
cd path\to\freelance
hugo server -D
```

Open http://localhost:1313
