# DRIVE & GOLF — starter app

A responsive, installable public-facing PWA concept for **JF Detailing × Joel Wharton Golf**.

## What's included

- Responsive public website/app with Home, Membership, Detailing, Golf and Club Life sections.
- Proposed £49 Club Member and £99 Performance Member tiers.
- Links to `https://jfdetailing.co.uk/` and `https://book.heygoldie.com/joel-wharton`.
- Membership interest form that opens an email addressed to `info@jfdetailing.co.uk`.
- PWA manifest, service worker and app icons for home-screen installation.
- No paid hosting or developer framework required.

## Important: what is not live yet

This is a front-end starter app, not a production membership platform. It does **not** currently provide:
- Secure member accounts, password resets or private member records.
- Recurring subscription billing or automated cancellations.
- Member-only offers, redemption codes or booking synchronisation.
- An admin dashboard or database.

Do not collect passwords or payment details through this starter app. Before accepting members or payments, choose and configure a secure membership/authentication and payment provider, publish privacy and membership terms, and confirm the benefit costs and revenue split between the partners.

## Free publishing with GitHub Pages

1. Create/sign in to a GitHub account.
2. Create a new **public** repository named `drive-and-golf`.
3. Upload all files from this folder to the repository's root (not the zip file itself).
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main`, folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. Your URL will look like `https://YOUR-USERNAME.github.io/drive-and-golf/`.

GitHub Pages is free for public repositories. You can later connect a domain you own, but domain registration itself is not free.

## Add to phone

### iPhone
1. Open the published HTTPS link in Safari.
2. Tap Share.
3. Choose **Add to Home Screen**.
4. Confirm Add.

### Android
1. Open the HTTPS link in Chrome.
2. Use the browser menu and choose **Install app** or **Add to Home screen**.

## Updating the app

Edit the relevant files in GitHub and commit the changes. GitHub Pages will redeploy automatically. If the service worker keeps showing an old version after an update, change `drive-golf-v1` in `sw.js` to `drive-golf-v2`.

## Before public launch checklist

- Confirm the exact JF Detailing service names and current prices; this starter intentionally avoids publishing unverified package prices.
- Confirm Joel's current coaching offers, prices, location and booking availability.
- Agree the membership benefits, eligibility, monthly upgrade definition, revenue split and cancellation policy in writing.
- Add a privacy notice and appropriate cookie/analytics disclosures if analytics or tracking are added.
- Set up secure member sign-in and subscription payments before calling this a full membership app.
- Test links, enquiry emails, install flow and mobile layout on real devices.
