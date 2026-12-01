# Deployment

## Active architecture

- Public static website: Next.js static export in `out/`, served by the Cloudflare Worker `tungphat-static-assets` on the custom domain `https://gotungphat.com`.
- Legacy public hostnames `mdftungphat.com` and `www.mdftungphat.com` redirect to the canonical host. Preserve those redirects during frontend releases.
- Payload CMS: Cloudflare Worker `tungphat-payload-cms`, with the separate Cloudflare Pages hostname gateway at `https://cms.mdftungphat.com`; its D1 and R2 bindings are independent of the static website Worker.
- Cloudflare Pages project `tungphat-light-cms-production` serves the CMS gateway, not the public static website.
- GitHub Actions CI validates pull requests and pushes to `main`; it does not deploy the public site. The verified production deployment command is `npm run deploy:site`.

## Release commands

- Run `npm run verify` before release. The production command also runs this gate before deploying.
- Deploy the public static website with `npm run deploy:site`. Wrangler records the checked out Git SHA in the Worker Version message.
- Use `npm run deploy:site:staging` for the isolated static release Worker. Confirm its `X-Robots-Tag: noindex, nofollow` response before approving a production release.
- Deploy Payload only for a separately approved CMS release with `npm --prefix payload-cms run deploy:verified`. A static website release does not require a CMS deployment.

Neither the static website deploy nor its staging deploy runs supplier synchronization, D1 migrations, CMS deployment, or R2 cleanup.

## Verification

After a public release, verify live requests at `https://gotungphat.com`, including the changed routes, sitemap, robots directives, canonicals, metadata, static pagination, catalogue media, and redirects from the legacy hosts. Confirm the active `tungphat-static-assets` deployment/version and its 100% traffic allocation in Wrangler deployment history.

Never print or commit `.env*`, `.dev.vars*`, Cloudflare credentials, or secret values. Use Cloudflare secret management for Worker secrets. Do not alter the CMS D1 or R2 bindings during a static site release.
