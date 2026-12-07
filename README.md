# Smruti Ranjan Pradhan’s cybersecurity portfolio

Run the Next.js site locally with the repository’s locked dependencies.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. To verify behavior under the production Content Security Policy, run `npm run lint`, `npm run build`, and `npm run start`.

Homepage copy, public work, article links, and profile destinations are defined in `src/app/portfolio-content.ts` and rendered by `src/app/page.tsx`.

`src/proxy.ts` generates a fresh CSP nonce for each page response. Deploy with a Next.js server runtime that supports Proxy and dynamic rendering. The vulnerability reporting contact is served from `public/.well-known/security.txt`.

## Public CV

The CV buttons download `public/Smruti-Ranjan-Pradhan-CV.pdf` directly. Replace that file when updating the public CV. Review it for private contact details and internal information before deployment.
