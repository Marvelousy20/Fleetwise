# afozfleet.com

afozfleet.com is an AI-powered fleet maintenance and replacement planning frontend for commercial delivery, logistics and field-service operators.

The public site explains the intended product: upload fleet records, let AI understand each vehicle, forecast costs and downtime, then decide whether to repair, rotate or replace. The current planner is frontend-only. It stores vehicles and workshop records in the browser session and compares keep, rotate and replace from the figures available there. It does not run AI processing or invent forecasts.

## Scripts

```bash
npm run dev
npm test
npm run build
```

## Launch configuration

The public contact address is `support@afozfleet.com`. Override it with `NEXT_PUBLIC_CONTACT_EMAIL` if needed.

Set these only when the operator has verified the values:

- `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_CONTACT_ENDPOINT`
- `NEXT_PUBLIC_LEGAL_OPERATOR`
- `NEXT_PUBLIC_GOVERNING_LAW`
- `NEXT_PUBLIC_PRIVACY_EMAIL`
