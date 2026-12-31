# Hosting plan

Nothing in this repository deploys the application. A clean Git build uses only sample content. Only connect a hosting account after explicit approval.

## Public sample

1. Review the complete history, including binary files, and require passing CI plus a review before merging into develop or releasing to main.
2. Once publication is approved, import the repository into a Vercel project. Select Vite, Node 24, the repository root, npm ci, npm run build and dist. Set the production branch to main. Approved merges can then trigger automatic builds. Restrict previews to trusted users or disable them.
3. Check the preview at the root and reload each hash route. Verify that the built JS contains only the sample. Inspect the network panel for missing assets and third-party requests. The app uses fragment routing so refresh requests always go to the root.

## Protected personal build

Use a separate project. Never give a public pull request or a preview build access to private content or credentials. A static Vite build embeds messages and serves images as downloadable assets to anyone with access. The Vite environment prefix exposes variables to the browser. Do not use it for secrets.

1. Obtain approval for the intended audience, processing location and hosting provider before transferring private content. Set up deployment protection on **every** domain including production, preview, generated deployment URLs and aliases. Verify the plan supports this. Vercel Authentication can restrict access to invited users but may require accounts and an eligible plan. Password Protection is a shared secret that can be forwarded. A server-side identity gateway with an explicit user allowlist can give individual revocation if direct origin access is blocked. A client-side prompt, unlisted URL or noindex does not protect content.
2. Deploy only dummy files first. From a signed-out browser, verify that the root, direct JS and image paths, cache variants and every alternative hostname require authorization. Check that approved viewers can load them and that revocation works. Disable public caching, remove bypass links and review deployment retention. Do not proceed if any direct path is accessible anonymously.
3. After protection is verified and private deployment specifically approved, export an audited main revision on a trusted private machine. Install dependencies before injecting local inputs. Restore the override and optimized images from encrypted storage into the ignored paths listed in the README. Keep original images and credentials outside the build. Use a local Vercel production build with the approved project linked, then send only the prebuilt output via Vercel CLI. Inspect the output before release and keep it out of public CI, build caches and logs. Never use an unreviewed checkout with private files.
4. Repeat access and asset checks after deployment and configuration changes. An authorized viewer can still save a copy. Keep personal release approval separate from automatic sample builds.
