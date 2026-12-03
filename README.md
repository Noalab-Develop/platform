# NoAlab Platform

[![CI](https://github.com/Noalab-Develop/platform/actions/workflows/ci.yml/badge.svg)](https://github.com/Noalab-Develop/platform/actions/workflows/ci.yml)

Source for the [NoAlab](https://noalab.vercel.app/) website: the engineering journal of
José Henrique de Sousa Albano, with detailed projects, current study notes and a profile page.
The repo holds the web app and the infrastructure that deploys it.

**Live:** https://noalab.vercel.app/

## Highlights

- **Bilingual (PT/EN):** a Next.js proxy reads `Accept-Language` and redirects `/` to `/pt` or `/en`;
  all copy lives in typed locale files (`apps/web/locales`), and each page sets its own `lang`.
- **Projects in STAR format:** problem, solution, technologies, implementation and results, with dates.
- **Study notes:** what is being studied now, kept apart from professional experience.
- **Readable by search engines, ATS and AI tools:** schema.org `Person` JSON-LD, hreflang, Open Graph,
  `sitemap.xml`, `robots.txt` and a plain-text `/llms.txt` profile.
- **Infrastructure as code:** Vercel projects for `dev` and `prod` managed with Terraform.
- **CI on every PR:** lint and production build for the web app, plus `terraform validate` and `plan`.

## Stack

| Layer | Tech |
|---|---|
| Web | Next.js 16 (App Router, static generation), React 19, TypeScript, Tailwind CSS 4 |
| Infra | Terraform with the Vercel provider (`infra/terraform/{dev,prod}`) |
| CI | GitHub Actions (`.github/workflows/ci.yml`, `terraform.yml`) |

## Repository layout

```
apps/web/
  app/[locale]/      # root layout, home, projetos, estudos, sobre, tags
  app/sitemap.ts     # sitemap with pt/en alternates
  app/robots.ts
  app/llms.txt/      # plain-text profile for LLMs
  components/        # SiteHeader, ProjectList, Sidebar, Tags, PersonJsonLd
  lib/               # study notes (content.ts) and SEO helpers (seo.ts)
  locales/           # pt.ts, en.ts (profile, timeline and projects)
  proxy.ts           # language detection and redirect
infra/terraform/
  dev/  prod/        # Vercel environments
```

## Running locally

Prerequisites: Node.js 20+.

```bash
git clone https://github.com/Noalab-Develop/platform.git
cd platform/apps/web
npm install
npm run dev
```

Open http://localhost:3000. You'll be redirected to `/pt` or `/en` based on your browser language.

## Checks

The same commands CI runs:

```bash
cd apps/web
npm run lint
npm run build
```

Infrastructure (needs `VERCEL_API_TOKEN` in the environment):

```bash
cd infra/terraform/dev
terraform init
terraform validate
terraform plan
```
