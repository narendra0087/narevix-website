# Narevix AI Technologies website

A responsive React + Vite static website using the supplied Narevix logo.

## 1. Run locally

Install Node.js (LTS), then from this folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## 2. Build for AWS S3

```bash
npm run build
```

Vite creates a `dist/` folder. Upload the **contents** of `dist/` to your S3 bucket (not the project source folder).

The site is a static frontend. It does not require a server or database.

## 3. Before publishing

- The contact section is configured for `support@narevix.in`.
- Set up email forwarding for `support@narevix.in` to your personal inbox before publishing the address.
- Review the service wording and ensure it matches the services you are ready to offer.
- Add your privacy policy and any legal/business details you want to publish.
- The contact section currently has no backend form; the email link is intended to open the visitor's email application once configured.

## 4. S3 website hosting

For a simple static website:
1. Create an S3 bucket for the website.
2. Enable static website hosting and set `index.html` as the index document.
3. Upload everything inside `dist/`.
4. For a public production website, prefer CloudFront with Origin Access Control and HTTPS rather than exposing the S3 bucket publicly.
5. Configure your domain and DNS after CloudFront is working.

S3 website endpoints do not provide HTTPS by themselves. For a production custom domain with HTTPS, use CloudFront and an ACM certificate in `us-east-1`.

## Project structure

```text
narevix-website/
├── public/
│   └── narevix-logo.webp
├── src/
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```


## Business email forwarding (free option)

Cloudflare Email Routing can forward incoming messages for `support@narevix.in` to an existing personal inbox at no charge. It requires using Cloudflare DNS for the domain and verifying the destination inbox. This provides inbound forwarding; it is not a complete hosted mailbox and does not automatically let you send replies as `support@narevix.in`. See the Cloudflare Email Routing documentation:
https://developers.cloudflare.com/email-service/get-started/route-emails/

