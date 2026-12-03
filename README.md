# Maison Lumière

A fine-jewelry storefront for Maison Lumière Paris, featuring an interactive product collection and a concierge inquiry system.

\<p align="center">   \<a href="[https://github.com/ByRaiymbek/house-of-Light/releases/tag/video](https://github.com/ByRaiymbek/house-of-Light/releases/tag/video)">     \*\*▶ Watch Project Demo\*\*   \</a> \</p>

## Screenshots

| Homepage | Collection |
| :------: | :--------: |
|          |            |

| Product page | Product details |
| :----------: | :-------------: |
|              |                 |

| Shopping experience | Shopping bag |
| :-----------------: | :----------: |
|                     |              |

| Concierge | Client care |
| :-------: | :---------: |
|           |             |

| Additional page | Website section |
| :-------------: | :-------------: |
|                 |                 |

| Website interface | Website interface |
| :---------------: | :---------------: |
|                   |                   |

## Features

- Product collection with category filters
- Product detail pages and favorites
- Shopping bag with quantity management
- Concierge inquiry form
- Client care and newsletter
- Responsive design

## Tech Stack

React · Vite · JavaScript · CSS · Node.js · Express

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The frontend and API run together.

## API

| Method | Endpoint          | Description             |
| :----: | ----------------- | ----------------------- |
|   GET  | `/api/health`     | Service status          |
|   GET  | `/api/products`   | Product collection      |
|  POST  | `/api/concierge`  | Submit an inquiry       |
|  POST  | `/api/newsletter` | Subscribe to newsletter |

Concierge inquiries and newsletter signups are stored locally in JSONL files under `data/`.

**Note:** This is a portfolio demo. Checkout uses a concierge order request; online payment processing is not implemented.

## Production

```bash
npm run build
npm start
```

The production server serves the frontend and API on port `3000`. Override with the `PORT` environment variable.
