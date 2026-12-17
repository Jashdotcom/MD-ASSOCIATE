# MD & ASSOCIATE – Business Website

A modern, responsive business website for **MD & ASSOCIATE**, providing accounting, financial management, payroll, taxation, and statutory compliance services to businesses and individuals.

**Live Website:** https://md-associate.vercel.app/

## About the Project

This website serves as the firm's digital presence, allowing visitors to explore its services, learn about the partners, understand the industries served, and submit enquiries through a contact form.

The website focuses on a clean interface, responsive design, clear service information, and reliable contact functionality.

## Features

- Responsive design for desktop, tablet, and mobile devices.
- Modern UI with a professional blue, navy, and white colour scheme.
- Dedicated pages for services and their detailed descriptions.
- About Us and partner information pages.
- Industries We Serve section.
- Contact form with email delivery.
- API-based contact form rate limiting.
- Privacy Policy, Disclaimer, and Terms & Conditions pages.
- SEO metadata and social sharing metadata.
- Production deployment through Vercel.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling and responsive layouts |
| Node.js | Runtime environment |
| Nodemailer | Contact form email delivery |
| Gmail SMTP | Email service |
| Upstash Redis | Rate limiting |
| Vercel | Hosting and deployment |
| Git & GitHub | Version control |

## Project Structure

```text
MD-ASSOCIATE/
│
├── app/
│   ├── about/
│   ├── services/
│   ├── partners/
│   ├── contact/
│   ├── disclaimer/
│   ├── privacy-policy/
│   ├── terms/
│   └── api/
│       └── contact/
│
├── components/
│   ├── layout/
│   ├── sections/
│   └── ui/
│
├── data/
│   ├── company.ts
│   └── industries.ts
│
├── lib/
│   └── email.ts
│
├── public/
│
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

*Note: This is a high-level project structure; individual folders may contain additional files.*

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the project

```bash
cd MD-ASSOCIATE
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

Add the following variables:

```env
CONTACT_EMAIL=
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=
SMTP_PASS=

UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

Use your own credentials. Never commit `.env.local` or expose SMTP passwords and Redis tokens publicly.

### 5. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Create production build
npm run start     # Start production server
npm run lint      # Run ESLint
```

## Deployment

The website is hosted on **Vercel** and connected to GitHub.

The production branch is `master`.

To publish updates:

```bash
git add .
git commit -m "Describe your changes"
git push origin master
```

Vercel automatically starts a new production deployment after changes are pushed to the connected production branch.

## Security

- Environment variables are used for sensitive credentials.
- Contact form submissions are protected using rate limiting.
- Upstash Redis provides shared rate-limit storage.
- Production rate limiting is configured to fail closed if its required Redis service is unavailable.
- SMTP and Redis credentials must remain private.

## Business Contact

**MD & ASSOCIATE**

Kandivali East, Mumbai, Maharashtra, India.

Email: md.associate1717@gmail.com

Website: https://md-associate.vercel.app/

---

Developed to establish a professional online presence for MD & ASSOCIATE.
