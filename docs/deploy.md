# Putting Vmeste online

Vercel builds and serves the app after every push to `main`. `vercel.json` holds the build settings and the security headers. Vercel’s Angular preset opens the app for its own routes.

## Once

1. In Vercel, choose **Add New → Project** and import this GitHub repository.
2. Name the project. The name becomes the free address, such as `vmeste.vercel.app` if it is still available. `vercel.json` sets everything else.
3. Deploy, then decide on the final address, the `vercel.app` one or your own domain. Face ID is tied to it: changing it later means setting up Face ID again on both phones. Use the project's main address, not the longer one that each deployment gets.
4. In Supabase, under **Authentication → URL Configuration**, set **Site URL** to that address.
5. In Supabase, under **Authentication → Passkeys**, turn passkeys on:
   - Display name: `Vmeste`
   - Relying Party ID: the address without `https://`
   - Origins: the full address with `https://`

No secrets are needed. The app contains only the project address and the publishable key.

## Changing something

- **Another Supabase project:** change `environment.live.ts` and also `connect-src` in `vercel.json`. Otherwise the browser blocks it.
- **An update** reaches a phone when the app is opened or comes back to the front. It then offers to load the new version, and never reloads by itself.
- **The service worker** runs only in production builds, not with `ng serve`.
