# Frontend Deployment Guide

## 1. Project Overview

This document explains how to configure and deploy the Library Management System frontend.

The frontend is developed using React, JavaScript, Vite and Tailwind CSS.

## 2. Prerequisites

- Node.js and npm.
- GitHub account.
- Access to the frontend repository.
- A running backend API.
- A hosting platform that supports static websites.

## 3. Repository

GitHub repository:

https://github.com/graceMawia/library-client3

The React application is located inside the `client` directory.

## 4. Installation

Clone the repository:

```bash id="z9q5ps"
git clone https://github.com/graceMawia/library-client3.git
```

Navigate to the application directory:

```bash id="r4f2kb"
cd library-client3/client
```

Install dependencies:

```bash id="m5g2ak"
npm install
```

## 5. Environment Configuration

Configure the following environment variable in the hosting platform:

`VITE_API_URL`

This should contain the URL of the deployed backend API.

Do not expose private credentials or secrets in frontend environment variables.

## 6. Production Build

Generate the production build:

```bash id="y7n5vt"
npm run build
```

The generated static files are stored in the `dist` directory.

## 7. Hosting

The frontend can be deployed using a static website hosting platform such as Vercel or Netlify.

Configure the deployment with:

- Root directory: `client`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL`

## 8. Verification

After deployment, verify that:

- The website loads successfully.
- The book catalogue displays correctly.
- Registration and login work.
- Reading list functionality works.
- Booking features communicate with the backend.
- The frontend can access the deployed API.

## 9. Deployment Status

The frontend has been built successfully in the development environment.

Permanent production deployment and complete integration verification are pending.

## 10. Future Improvements

- Complete production deployment.
- Verify all frontend and backend integrations.
- Improve accessibility and responsive design.
- Add additional user interface improvements.
