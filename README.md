# Voyage Prive Login Playwright Tests

Automated checks for `https://www.voyage-prive.com/login/index#signin`.

## Setup

```powershell
npm install
npx playwright install chromium
```

## Run

```powershell
npm test
```

Use headed mode when you want to see the browser:

```powershell
npm run test:headed
```

## Optional Credential Test

The credential submission test is skipped unless these environment variables are set:

```powershell
$env:VOYAGE_PRIVE_EMAIL="your-email@example.com"
$env:VOYAGE_PRIVE_PASSWORD="your-password"
npm test
```

You can also copy `.env.example` to `.env` and fill in the values locally.
