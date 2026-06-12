# GGO Tech Help

Patient technology help for seniors — Hugo site for [Cloudflare Pages](https://pages.cloudflare.com/).

## Quick start

1. Edit contact info in `hugo.toml` (phone, email, location, Formspree URL)
2. Adjust pricing in `data/pricing.yaml` if needed
3. Install [Hugo](https://gohugo.io/installation/) and run:

```powershell
hugo server -D
```

4. Deploy: see [docs/cloudflare-pages.md](docs/cloudflare-pages.md)

## Project layout

| Path | Purpose |
|------|---------|
| `content/_index.md` | Hero headline |
| `data/*.yaml` | Services, pricing, boundaries, testimonials |
| `layouts/` | Single-page site template |
| `static/guides/` | Printable cheat sheets |
| `static/outreach/` | Community flyer |
| `docs/` | Pilot checklist, intake form, outreach copy |

## Business docs

- [Client intake & session recap](docs/client-intake.md)
- [Pilot checklist](docs/pilot-checklist.md)
- [Local outreach](docs/outreach-nextdoor.md)

## Brand

**GGO Tech Help** — uses logo from `static/images/logo.svg` (GGO palette: teal `#3497B5`, green `#78A957`).
