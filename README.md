# Fleetwise

Fleetwise is a fleet maintenance and replacement planning frontend for commercial delivery, logistics and field-service operators.

The public site explains the product. The planner lets an operator add vehicles, record repairs, import a mapped CSV and compare keep, rotate and replace using figures they enter. Planner records stay in the browser session.

## Scripts

```bash
npm run dev
npm test
npm run build
```

## Launch configuration

Set these only when the operator has verified the values:

- `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_CONTACT_ENDPOINT`
- `NEXT_PUBLIC_LEGAL_OPERATOR`
- `NEXT_PUBLIC_GOVERNING_LAW`
- `NEXT_PUBLIC_PRIVACY_EMAIL`
