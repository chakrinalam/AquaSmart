# AquaSmart

AquaSmart is a community water issue reporting and response dashboard. Citizens submit reports, authorities track them, and NGOs can work on response tasks. The server uses Express, Socket.IO, and MongoDB through Mongoose.

## Requirements

- Node.js 18 or newer
- MongoDB running locally or a MongoDB connection string

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `JWT_SECRET`. Set `MONGODB_URI` if MongoDB is not at the local default.
3. Start the app with `npm start` (or `npm run dev` while developing).
4. Open `http://localhost:5000`.

The default database is `water-crisis` on the local MongoDB server. `GET /api/health` reports whether the database connection is active.

## Accounts and roles

Public registration creates Citizen accounts only. Authority, NGO, and Admin accounts must be provisioned by an administrator through a trusted database or internal process. Do not expose privileged account creation publicly.

To provision a privileged account after deployment, run the following from a trusted terminal with `MONGODB_URI` set to the deployed database and `JWT_SECRET` configured. Set a temporary `AQUASMART_PROVISION_PASSWORD` in that terminal, then run one command per account:

```sh
npm run provision:user -- Authority "Authority User" authority@example.com
npm run provision:user -- NGO "NGO User" ngo@example.com
npm run provision:user -- Admin "System Admin" admin@example.com
```

Use a unique strong password for each account, then clear `AQUASMART_PROVISION_PASSWORD` from the terminal environment. The command refuses to overwrite an existing account. After provisioning, users sign in through the deployed homepage and are redirected to their role dashboard.

In PowerShell, enter the password without displaying it, run the command, and clear the temporary variable:

```powershell
$securePassword = Read-Host "Temporary account password" -AsSecureString
$env:AQUASMART_PROVISION_PASSWORD = [System.Net.NetworkCredential]::new("", $securePassword).Password
npm run provision:user -- Authority "Authority User" authority@example.com
Remove-Item Env:AQUASMART_PROVISION_PASSWORD
Remove-Variable securePassword
```

## Project layout

- `server.js` — Express and Socket.IO server
- `config/` — MongoDB and email setup
- `models/` — Mongoose schemas
- `routes/` — API endpoints
- `middleware/` — authentication and role checks
- `public/` — static pages, styles, and browser scripts
- `seedRiskZones.js` — optional risk-zone seed utility

## Main API routes

- `/api/auth` — registration, login, and password reset
- `/api/complaints` — submit and manage water issue reports
- `/api/risk-zones` — risk summaries and trends
- `/api/stats` — authority and admin analytics

The browser uses the same host for API calls, so local development does not require a hard-coded frontend API URL.
