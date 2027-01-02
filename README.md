# NoaLab Platform

[![CI](https://github.com/Noalab-Develop/platform/actions/workflows/ci.yml/badge.svg)](https://github.com/Noalab-Develop/platform/actions/workflows/ci.yml)

Source for the [NoaLab](https://noalab.is-a.dev/) website: the engineering journal of
José Henrique de Sousa Albano, with detailed projects, current study notes and a profile page.
The repo holds the web app and the infrastructure that deploys it.

**Live:** https://noalab.is-a.dev/

## Highlights

- **Bilingual (PT/EN):** a Next.js proxy reads `Accept-Language` and redirects `/` to `/pt` or `/en`;
  all copy lives in typed locale files (`apps/web/locales`), and each page sets its own `lang`.
- **Projects in STAR format:** problem, solution, technologies, implementation and results, with dates.
- **Study notes:** what is being studied now, kept apart from professional experience.
- **Security headers:** site-wide Content-Security-Policy, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy`, with `X-Powered-By` disabled.
- **Installable (PWA):** web app manifest, icons and a service worker (network first for pages, an
  offline page when there is no connection), so the site can be installed as an app.
- **Vulnerability feed:** critical and actively exploited CVEs from the NIST NVD API, with a description
  and mitigation steps built from each CVE's own data, as a page and an RSS feed, refreshed every hour.
- **Own analytics:** views per page and per day in a password-protected dashboard, with no third-party
  script, no cookies for visitors and no personal data stored.
- **Likes, comments and sharing:** on every study note, with no account, no third-party widget and
  comments published only after approval.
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
  app/[locale]/      # root layout, home, projetos, estudos, vulnerabilidades, sobre, tags
  app/api/vulnerabilidades/refresh/  # trigger for the vulnerability feed
  app/api/analytics/view/            # records a page view
  app/api/analytics/requests/        # exports the not-found log (needs the dashboard session)
  app/api/posts/[slug]/              # likes and comments of a study note
  app/sitemap.ts     # sitemap with pt/en alternates
  app/robots.ts
  app/llms.txt/      # plain-text profile for LLMs
  components/        # SiteHeader, ProjectList, Sidebar, Tags, PersonJsonLd
  lib/               # study notes (content.ts), SEO helpers (seo.ts) and the NVD feed (vulns/)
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

## Vulnerability feed (NVD)

`/pt/vulnerabilidades` and `/en/vulnerabilidades` list CVEs with a critical CVSS 3.x score published in
the last 7 days and CVEs added to the CISA KEV catalog in the last 30 days, using the
[NVD CVE API 2.0](https://nvd.nist.gov/developers/vulnerabilities). The RSS feed is at
`/{pt,en}/vulnerabilidades/rss.xml`.

- `lib/vulns/nvd.ts` queries the API (two calls per refresh, cached for an hour with the `nvd` tag).
- `lib/vulns/explain.ts` writes the description and the mitigation steps from the CVE itself: CWE,
  CVSS vector, affected products and fixed versions (CPE), references tagged as patch, vendor
  advisory or mitigation, and the CISA required action. If the NVD has no fix yet, it says so.
- `.github/workflows/nvd-feed.yml` runs every hour: it calls `/api/vulnerabilidades/refresh`, which
  fetches the NVD and refreshes the page and the RSS, then compares the list with the previous run and
  announces the new CVEs in the run summary and, optionally, in a Slack or Discord webhook.
- If the NVD is down, the previous version of the page stays online.

Configuration:

| Where | Name | Value |
|---|---|---|
| Vercel (Production) | `CRON_SECRET` | a long random string |
| Vercel (optional) | `NVD_API_KEY` | free key from nvd.nist.gov, raises the rate limit |
| GitHub secret | `NVD_REFRESH_SECRET` | the same value as `CRON_SECRET` |
| GitHub secret (optional) | `NVD_WEBHOOK_URL` | Slack or Discord incoming webhook |

This product uses data from the NVD API but is not endorsed or certified by the NVD.

## Analytics

`/pt/analytics` and `/en/analytics` show the most viewed pages, the views per day and the top page of
each day, for the last 7, 30 or 90 days. The pages are not linked from the menu nor indexed.

- `components/PageViews.tsx` sends the path of each page opened to `/api/analytics/view`, which adds one to
  that page's counter for the day (Brasília time) in Redis. No IP or visitor identifier is stored with the views.
- Known bots, preview deployments, paths that don't exist and the owner's visits while signed in are not counted.
- These are page views, not unique visitors, and counting starts when the feature is deployed.
- Days are never deleted: the dashboard goes back 90 days, older ones stay in Redis under `views:YYYY-MM-DD`.

Configuration, in Vercel (Production), followed by a new deploy:

| Name | Value |
|---|---|
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | created when an Upstash Redis database (Vercel Marketplace) is connected to the project |
| `ANALYTICS_PASSWORD` | the dashboard password: a long random string |
| `NOT_FOUND_LOG_RULES` (optional) | which not-found requests to log, one rule per line: a regular expression, or `label => expression`. The dashboard shows and exports these requests (CSV and JSON). They are deleted after 180 days |

Without them the site works normally and nothing is recorded.

## Likes, comments and sharing

Each study note ends with a like button, share links (LinkedIn, WhatsApp, X, copy link and the device's own
share menu) and comments. The Portuguese and English versions share the same likes and comments.

- **Configuration:** none besides the analytics one. It uses the same Redis and `ANALYTICS_PASSWORD`. Without them, or in
  preview deployments, only the share links are shown.
- **Moderation:** a comment waits in `/pt/analytics` (Comments section) until it is approved or deleted. Comments
  sent while signed in to the dashboard are published right away with an "author" badge.
- **Limits:** per client and per hour, 5 comments and 30 likes; at most 200 comments wait for approval at a time.
  Comments are shown as plain text, so links in them are not clickable.
- **Privacy (LGPD):** a comment stores the name or nickname given, the text and the date. No email is asked and the IP is
  not stored: the limits use a keyed hash of it that expires in one hour. Deleting a comment in the
  dashboard erases it.
- **One like per device:** the first like sets an `HttpOnly` cookie with a random code, and the total is the number of
  distinct codes. Visitors who never like get no cookie. Without a login or fingerprinting, the same person counts again
  in another browser, in a private window, after clearing cookies or on another domain of the site.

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
