# Vero — Autonomous CFO (frontend demo)

Vero helps small business owners forecast 13 weeks of cash flow and check unexpected bills against their agreements before deciding what to pay.

**Live demo:** [vero-cfo.vercel.app](https://vero-cfo.vercel.app/)

Built as a team for the Collabothon 2026 Autonomous CFO challenge. The original project, with the FastAPI backend, the AI service and the OpenShift deployment, is [hold-my-laptop/autonomous-cfo](https://github.com/hold-my-laptop/autonomous-cfo).

This repo contains only the part I worked on: the frontend (the owner interface). Here it runs on its own in the browser against demo data. There is no backend, and the demo resets when you reload the page.

## Stack

TypeScript, React 19, Vite, TanStack Query, Tailwind CSS, Recharts.

## Run locally

The cash forecast is computed in the browser from the organizer-provided sample bank statement in [data/](data/pizzeria-amalfi-bank-statement-2025-v6.csv).

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## Try the demo

1. Open **Overview** to see Pizzeria Amalfi's cash forecast and the decisions waiting for approval.
2. Open **Upload a bill** and choose **Rent adjustment from the landlord** (the bundled [demo PDF](public/demo/doc_rent_adjustment_2025_06.pdf)).
3. Open **Cost changes**. The landlord asks for €4,104 a month. Lease §4.2 allows a change only once the price index has moved 5 %. It moved 3.06 % (117.6 → 121.2), so the rent stays €3,800. The disputed €304 a month is €3,648 a year and €912 inside the forecast window.
4. Inspect the clause, notice and calculation, review the German letter draft, then approve or decline the actions. Bank transfers are simulated.

## Deploy

It's a static site. On Vercel or Netlify use build command `npm run build` and output directory `dist`. `vercel.json` sends every route to `index.html` so deep links work.
