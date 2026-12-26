# Putting Vmeste online

Cloudflare builds and serves the app after every push to `main`. `wrangler.jsonc` says what to serve, and `public/_headers` sets the security headers.

## Once

1. In the Cloudflare dashboard, open **Workers & Pages**, create an application and import this GitHub repository.
2. Use these settings:
   - Project name: `vmeste`, the same as in `wrangler.jsonc`
   - Production branch: `main`
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
3. Decide on the final address, a `workers.dev` one or your own domain. Face ID is tied to it: changing it later means setting up Face ID again on both phones.
4. In Supabase, under **Authentication → URL Configuration**, set **Site URL** to that address.
5. In Supabase, under **Authentication → Passkeys**, turn passkeys on:
   - Display name: `Vmeste`
   - Relying Party ID: the address without `https://`
   - Origins: the full address with `https://`

No secrets are needed. The app contains only the project address and the publishable key.

## Changing something

- **Another Supabase project:** change `environment.live.ts` and also `connect-src` in `public/_headers`. Otherwise the browser blocks it.
- **An update** reaches a phone when the app is opened or comes back to the front. It then offers to load the new version, and never reloads by itself.
- **To try the real thing locally:** `npm run build`, then `npx wrangler dev`. `ng serve` has no service worker.
