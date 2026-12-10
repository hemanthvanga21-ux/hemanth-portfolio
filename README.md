# Vanga Hemanth Reddy — Portfolio

A responsive React portfolio and Express contact API for embedded systems, IoT, hardware design, and full-stack projects.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

Open two terminals from the project root.

### Frontend

```powershell
cd client
npm install
npm run dev
```

Vite runs at <http://localhost:5173>. The portfolio contact form sends submissions directly to FormSubmit; the Express API is optional for the frontend.

### Backend

```powershell
cd server
npm install
Copy-Item .env.example .env
npm run dev
```

The optional API runs at <http://localhost:5000>. Without SMTP settings, valid API contact submissions are written as structured JSON to the server console. Configure the SMTP values in `server/.env` if you use the API to send submissions by email.

To run the production frontend and API together, build the client and start the server:

```powershell
cd client
npm install
npm run build
cd ..\server
npm install
npm start
```

The server serves `client/dist` when that directory exists.

## Contact email configuration

The portfolio form uses FormSubmit and does not require SMTP configuration. For the optional Express `/api/contact` endpoint, copy `server/.env.example` to `server/.env` and set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`, and `CONTACT_FROM`. Keep `.env` out of source control. For local fallback logging, leave the SMTP variables unset.

## Azure App Service deployment

The repository is arranged to deploy as one Node.js App Service:

1. Create a Linux Azure App Service using a Node.js 20 runtime.
2. From the repository root, build the frontend with `cd client && npm ci && npm run build`.
3. Configure the App Service startup command as `cd server && npm install --omit=dev && npm start` (or provide a root deployment pipeline that installs both packages, builds `client`, and starts `server`).
4. Set the App Service application settings `NODE_ENV=production`, `PORT=8080`, and `CORS_ORIGIN` to the deployed site origin. Configure the SMTP and contact settings in the App Service environment for email delivery.
5. Deploy the repository with both `client/dist` and `server` available to the running app. The Express server serves the built client and handles `/api/contact`.

For a split frontend/API deployment, deploy the Vite build to Static Web Apps and set `VITE_API_BASE_URL` to the API's HTTPS origin at build time. Add the deployed frontend origin to the API's `CORS_ORIGIN` setting.

## Portfolio content

Update links, experience, skills, projects, and the resume path in `client/src/data/portfolioData.js`. Place a resume PDF at `client/public/resume.pdf` or change the configured path.

