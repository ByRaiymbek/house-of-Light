# Maison Lumière

A fine-jewelry storefront for Maison Lumière Paris, featuring an interactive product collection and a concierge inquiry system.

\<p align="center">
&#x20; \<a href="[https://github.com/ByRaiymbek/house-of-Light/releases/tag/video](https://github.com/ByRaiymbek/house-of-Light/releases/tag/video)">
&#x20;   \<strong>▶ Watch Project Demo\</strong>
&#x20; \</a>
\</p>

## Screenshots

\<p align="center">   \<img src="[https://github.com/user-attachments/assets/167d7dde-0d9d-4cc1-b453-8ddc1d96c648](https://github.com/user-attachments/assets/167d7dde-0d9d-4cc1-b453-8ddc1d96c648)" width="49%" alt="Homepage"/>   \<img src="[https://github.com/user-attachments/assets/65e70f0b-da6c-4f9a-8539-624a9ed48f41](https://github.com/user-attachments/assets/65e70f0b-da6c-4f9a-8539-624a9ed48f41)" width="49%" alt="Collection"/> \</p>

\<p align="center">   \<img src="[https://github.com/user-attachments/assets/22315c43-e725-494b-b948-1e5caf4c14d2](https://github.com/user-attachments/assets/22315c43-e725-494b-b948-1e5caf4c14d2)" width="49%" alt="Product page"/>   \<img src="[https://github.com/user-attachments/assets/dae9b882-cc2c-4d9a-bd24-b7d36f7c5823](https://github.com/user-attachments/assets/dae9b882-cc2c-4d9a-bd24-b7d36f7c5823)" width="49%" alt="Product details"/> \</p>

\<p align="center">   \<img src="[https://github.com/user-attachments/assets/2f90f4a0-a5a5-4189-99b0-2eec647f362a](https://github.com/user-attachments/assets/2f90f4a0-a5a5-4189-99b0-2eec647f362a)" width="49%" alt="Shopping experience"/>   \<img src="[https://github.com/user-attachments/assets/84980c10-f047-4621-80fb-67cafa114766](https://github.com/user-attachments/assets/84980c10-f047-4621-80fb-67cafa114766)" width="49%" alt="Shopping bag"/> \</p>

\<p align="center">   \<img src="[https://github.com/user-attachments/assets/ffc2a9f8-c1b4-496b-b4e9-732c83710cd5](https://github.com/user-attachments/assets/ffc2a9f8-c1b4-496b-b4e9-732c83710cd5)" width="49%" alt="Concierge"/>   \<img src="[https://github.com/user-attachments/assets/9c6091c6-7a81-4f17-9226-d1a095a3278f](https://github.com/user-attachments/assets/9c6091c6-7a81-4f17-9226-d1a095a3278f)" width="49%" alt="Client care"/> \</p>

\<p align="center">   \<img src="[https://github.com/user-attachments/assets/6dcc77f5-7c54-45cc-8d7a-39124ae54cec](https://github.com/user-attachments/assets/6dcc77f5-7c54-45cc-8d7a-39124ae54cec)" width="49%" alt="Additional page"/>   \<img src="[https://github.com/user-attachments/assets/f9cef5fe-daaf-4b72-b124-1b1e3b0739d4](https://github.com/user-attachments/assets/f9cef5fe-daaf-4b72-b124-1b1e3b0739d4)" width="49%" alt="Website section"/> \</p>

\<p align="center">   \<img src="[https://github.com/user-attachments/assets/51befa72-da95-4764-8682-b141de6c753b](https://github.com/user-attachments/assets/51befa72-da95-4764-8682-b141de6c753b)" width="49%" alt="Website interface"/>   \<img src="[https://github.com/user-attachments/assets/079ac597-4f77-4e4f-a03e-3924f823019a](https://github.com/user-attachments/assets/079ac597-4f77-4e4f-a03e-3924f823019a)" width="49%" alt="Website interface"/> \</p>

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
| ------ | ----------------- | ----------------------- |
| GET    | `/api/health`     | Service status          |
| GET    | `/api/products`   | Product collection      |
| POST   | `/api/concierge`  | Submit an inquiry       |
| POST   | `/api/newsletter` | Subscribe to newsletter |

Concierge inquiries and newsletter signups are stored locally in JSONL files under `data/`.

**Note:** This is a portfolio demo. Checkout uses a concierge order request; online payment processing is not implemented.

## Production

```bash
npm run build
npm start
```

The production server serves the frontend and API on port `3000`. Override with the `PORT` environment variable.
