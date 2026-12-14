# Girish Portfolio

A static HTML, CSS, and browser JavaScript portfolio. Cloudflare Workers serves the files in public/; Firebase Authentication and Cloud Firestore provide editor sign-in, live content, and uploaded portfolio files. The site needs no Node server, API routes, Firebase Storage bucket, or build command.

## Deploy to Cloudflare Workers

The Worker name in wrangler.jsonc is girishportfolio. Connect this repository to Workers Builds with:

- Production branch: main
- Root directory: /
- Build command: leave blank
- Deploy command: npx wrangler deploy

Enable the workers.dev hostname under the Worker's Domains & Routes settings. New commits to main deploy the static assets from public/.

## Firebase setup

The Firebase web app config is in public/firebase-config.js. It contains public client identifiers; Firebase Authentication and Firestore Security Rules protect writes.

1. In Firebase Console, enable Email/Password under Authentication and create the portfolio owner account.
2. Create or select the project's Firestore database. No Cloud Storage bucket is used.
3. Add the Worker hostname and any custom domain to Firebase Authentication's authorized domains.
4. Publish the rules in firestore.rules using Firebase Console > Firestore Database > Rules, or run firebase deploy --only firestore:rules. The rules allow public reads for portfolio content and media, and writes only from girish.t2004@gmail.com.
5. Open the deployed site, use the private editor shortcut, sign in, and save. The public portfolio listens to the portfolio/content Firestore document.

Firestore media files are stored as separate documents in portfolioMedia. The editor compresses images to JPEG and resizes them to fit Firestore's 1 MiB document limit. PDF uploads are limited to 640 KB. The current resume is included as public/GirishResume.pdf and can be linked without uploading it again. Images can also be added by URL.

Firestore includes a free quota for one database: 1 GiB stored data, 50,000 document reads and 20,000 writes per day, and 10 GiB outbound transfer per month. If a Spark project exceeds its no-cost quota, Firestore pauses that product for the remainder of the month; it does not automatically switch to paid usage. See [Firestore pricing and free quota](https://firebase.google.com/docs/firestore/pricing) and [Firestore limits](https://firebase.google.com/docs/firestore/quotas).

## Editing

The editor saves profile and About text, resume education and certifications, experience, skills, navigation, custom sections, contact links, projects, case studies, project screenshots, and the resume link to Firestore. Changes auto-save while editing and can also be saved with Save now. Lists can be added, reordered, and removed.

Legacy project URLs (adidas.html, churn.html, cinema.html, ecommerce.html, and upi.html) redirect to the shared Firestore-backed case-study page.
