# Maison Lumière

A responsive Maison Lumière Paris fine-jewelry storefront, with a small API for the collection and concierge inquiries.

## Run locally

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app and API run together.

Product cards open detail pages at `/products/{id}`. The shopping bag is available at `/cart`, supports quantity changes and removal, and persists in browser storage. Checkout is a concierge order request; payment processing is not enabled in this portfolio demo.

## API

- `GET /api/health` — service status
- `GET /api/products` — collection catalog
- `POST /api/concierge` — validates and saves a customer inquiry
- `POST /api/newsletter` — validates and saves a newsletter signup

Concierge requests are written to `data/inquiries.jsonl` and that local data directory is ignored by Git. This is a portfolio/demo backend; connect a managed database, email delivery, and production spam protection before using it for real customer data.

## Production

```sh
npm run build
npm start
```

The production server serves the built frontend and API on port `3000` (override with `PORT`).
