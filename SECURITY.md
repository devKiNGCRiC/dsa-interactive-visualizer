# Security Policy

## Supported versions

Only the latest version on the `main` branch, which is what runs at [algovisualizer-pro.vercel.app](https://algovisualizer-pro.vercel.app), receives security fixes.

## Reporting a vulnerability

**Please do not report security problems in public issues, discussions or pull requests.**

Report them privately through GitHub instead:

1. Go to the [**Security** tab](https://github.com/devKiNGCRiC/dsa-interactive-visualizer/security) of this repository.
2. Click **Report a vulnerability**.
3. Describe the problem, how to reproduce it, and what an attacker could do with it.

Only the maintainer can see your report. You can expect:

- an acknowledgement within **7 days**
- an update on whether it's confirmed and how it will be fixed
- credit in the advisory once it's fixed, if you'd like it

## Scope

AlgoVisualizer Pro is a static, client-side web app: there is no backend, database or user account. Useful reports include:

- cross-site scripting (XSS), for example through the custom array input
- vulnerable dependencies that actually affect the deployed site
- secrets or API keys committed to the repository
- problems with the contact form (sent through EmailJS)

Out of scope: denial-of-service against Vercel itself, issues that need a compromised device or browser, missing best-practice headers with no demonstrated impact, and reports produced by automated scanners without a working proof of concept.

## What's in place

- **Security headers** set by Vercel (`vercel.json`): `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy`
- **HTTPS** on every page (Vercel default)
- **No secrets in the code:** the only keys are public, browser-side IDs (Google Analytics, EmailJS public key) read from environment variables
- **Dependabot** alerts and automatic security update pull requests
- **Secret scanning** with push protection on the repository
- **Continuous integration:** lint, tests and a production build run on every pull request
