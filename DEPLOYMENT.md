# Deployment and rollback guide

## Production architecture

- **Source repository:** `https://github.com/Bartwp1/lumenix-website`
- **Vercel project:** `spry-sapphire-dekrwf1`
- **Team:** `lumenix-global-sourcing-limited`
- **Framework:** Vite with `vite-react-ssg`
- **Node.js:** `24.x`
- **Build output:** `dist` and Vercel prebuilt output in `.vercel/output`
- **Workflow:** `.github/workflows/deploy.yml`

## Automatic production deployment

Every push to `main` and every manual **Run workflow** action triggers the production workflow.

The workflow performs these steps:

1. Check out the repository.
2. Set up Node.js 24.
3. Install dependencies with `npm ci --legacy-peer-deps`.
4. Link the `spry-sapphire-dekrwf1` Vercel project.
5. Pull production project settings.
6. Build static pages and Vercel prebuilt output.
7. Deploy the prebuilt output to production.

## Required secret

`VERCEL_TOKEN` must be configured in **GitHub repository → Settings → Secrets and variables → Actions**. It is used only by the deployment workflow and must never be committed.

To change the token, create a replacement in Vercel, update the GitHub secret, and rerun the workflow. Do not print the token in logs, commits, or chat.

## Manual deployment from a local machine

```bash
npm ci --legacy-peer-deps
vercel link --yes --project spry-sapphire-dekrwf1 --scope lumenix-global-sourcing-limited
vercel pull --yes --environment=production
vercel build --prod
vercel deploy --prebuilt --prod --yes --scope lumenix-global-sourcing-limited
```

Use the Vercel CLI's authenticated account. The project is pinned to Node.js `24.x`.

## Verification before declaring success

1. Require a successful `Deploy production` run in GitHub Actions.
2. Inspect the deployment and require `READY` status.
3. Check `https://lumenixsourcing.com` and `www.lumenixsourcing.com`.
4. Verify the changed routes, downloads, and interactive flows on desktop and mobile.
5. Confirm www redirects once to the apex and unknown routes return a real 404.
6. Scan public content for excluded material and confidential client or supplier information.

## Rollback

Rollback points the production alias to an earlier `READY` deployment. It does not delete the newer deployment or alter the repository.

### Vercel dashboard

1. Open the `spry-sapphire-dekrwf1` project.
2. Open **Deployments** and identify the last known-good `READY` production deployment.
3. Use the deployment action menu to **Promote** that deployment to production.
4. Recheck the apex, www redirect, and changed routes.

### Vercel CLI

List recent deployments and choose the known-good deployment URL or ID:

```bash
vercel ls --scope lumenix-global-sourcing-limited
vercel rollback <known-good-deployment-url-or-id> --scope lumenix-global-sourcing-limited
```

If a project-specific rollback command is unavailable in the installed CLI, promote the earlier deployment through the dashboard instead.

## After a failed workflow

- Read the failed step with `gh run view <run-id> --log-failed`.
- Do not promote a failed or partial build.
- Fix the cause and push the reviewed commit, or rerun with **Run workflow**.
- If the live site is already degraded, promote the previous ready deployment first, then fix CI.
