# Girish Portfolio

The portfolio is a static HTML, CSS, and browser JavaScript site. Cloudflare serves the files from the public folder; Firebase Authentication, Firestore, and Storage provide admin sign-in, live content, and file uploads. The site does not need an Express server, Node runtime, or API routes.

## Cloudflare Workers (Static Assets)

This is a static HTML, CSS, and browser JavaScript site. `wrangler.jsonc` serves the `public/` directory as Worker Static Assets; the site does not require a Node server or a build step. The configured Worker name is `girishportfolio` and must match the Cloudflare Worker being deployed.

For Workers Builds, connect this GitHub repository to the Worker and set:

- Production branch: `main`
- Root directory: `/`
- Build command: leave blank
- Deploy command: `npx wrangler deploy`
- Preview command: `npx wrangler preview`

Enable the `workers.dev` route under the Worker’s Domains & Routes settings. Once the Git connection is active, pushes to `main` deploy the contents of `public/`.

## Firebase setup

The Firebase web app configuration is in public/firebase-config.js. Firebase web API keys are public identifiers; Firebase Authentication and Security Rules protect writes.

1. In Firebase Console, enable Email/Password under Authentication and create the portfolio owner's account.
2. Create or select the portfolio Firestore database and provision a Cloud Storage bucket. Firebase Storage currently requires the project to use the Blaze plan. In Firebase Console → Storage → Files, copy the bucket name shown there and make sure it exactly matches `storageBucket` in `public/firebase-config.js`. New buckets use `PROJECT_ID.firebasestorage.app`; older buckets may use `PROJECT_ID.appspot.com`. See [Firebase Storage setup](https://firebase.google.com/docs/storage/web/start) and [Storage billing requirements](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024).
3. Add the Cloudflare Pages hostname (and any custom domain) to Firebase Authentication's authorized domains.
4. Publish firestore.rules and storage.rules. They currently allow writes only for girish.t2004@gmail.com, the email shown in the portfolio. If the Firebase admin account uses another email, replace that email in both rules before publishing.
5. Deploy the rules with the Firebase CLI: firebase deploy --only firestore:rules,storage. This is a Firebase configuration step; the website itself remains static.
6. Open the deployed site, choose Edit portfolio in the footer, sign in with the Firebase admin account, and save. The starter content is written to portfolio/content; public pages then read it live.

Firestore reads and Storage file reads are public because portfolio content and images are public. Only the configured owner account can write content or upload files. Keep the rules restrictive; do not allow public writes.

## Editing

The footer editor saves profile details, navigation, skills, projects, case-study sections, project screenshots, custom sections, contact links, and resume URLs to Firestore. Image and PDF files upload directly from the browser to Firebase Storage. Projects and custom sections can be added, removed, and reordered.

Legacy project URLs (adidas.html, churn.html, cinema.html, ecommerce.html, and upi.html) redirect to the shared Firebase-backed case-study page.
