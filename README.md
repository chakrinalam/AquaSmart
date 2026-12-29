# AquaSmart

AquaSmart lets people report water issues and track how authorities and NGOs respond. It uses Express, MongoDB, and Socket.IO.

## Requirements

- Node.js and npm
- MongoDB running locally, or a MongoDB Atlas connection string

## Run the app

1. Open a terminal in this project folder.
2. Install the packages:

   ```sh
   npm install
   ```

3. Copy `.env.example` to `.env`. Set `MONGODB_URI` to your database connection string and set a private `JWT_SECRET`.
4. Start the server:

   ```sh
   npm start
   ```

5. Open [http://localhost:5000](http://localhost:5000).

For development with automatic server restarts, run `npm run dev` instead of `npm start`.

## Deploy to Vercel

Import the repository into Vercel with the project root set to this folder. The
`api/index.js` function and `vercel.json` rewrite send `/api/*` requests to the
Express API. In the Vercel project settings, add `MONGODB_URI` and `JWT_SECRET`
as environment variables, then redeploy. `MONGODB_URI` must point to a MongoDB
deployment reachable from Vercel (for example, MongoDB Atlas).

The API works on Vercel, but Socket.IO requires a persistent server and is not
available in the serverless deployment. Local `npm start` still runs Socket.IO.

## Accounts

Public signup creates Citizen accounts. Create the first Admin in PowerShell by entering a password without displaying it. Replace the sample name and email with your own:

```powershell
$securePassword = Read-Host "Admin password" -AsSecureString
$env:AQUASMART_PROVISION_PASSWORD = [System.Net.NetworkCredential]::new("", $securePassword).Password
npm run provision:user -- Admin "Full Name" admin@example.com
Remove-Item Env:AQUASMART_PROVISION_PASSWORD
Remove-Variable securePassword
```

The command uses the MongoDB connection in `.env` and requires a password of at least 8 characters. After signing in as Admin, create Authority and NGO accounts from the Admin dashboard.

## Optional

- `EMAIL_USER` and `EMAIL_PASS` enable password reset emails.
- `npm run seed:risk-zones` runs the optional risk-zone seed utility.
- `GET /api/health` reports whether the app can reach MongoDB.
