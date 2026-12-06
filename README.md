# Maison Lumière

A fine-jewelry storefront for Maison Lumière Paris, featuring an interactive product collection, shopping experience, and concierge inquiry system.

\<p align="center">   \<a href="[https://github.com/ByRaiymbek/house-of-Light/releases/tag/video](https://github.com/ByRaiymbek/house-of-Light/releases/tag/video)">     \<strong>▶ Watch Project Demo\</strong>   \</a> \</p>

## Screenshots

|                                                                                                         Homepage                                                                                                         |                                                                                                    Product Collection                                                                                                   |
| :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|       \<img width="100%" src="[https://github.com/user-attachments/assets/c86db3e9-8a6a-4dc1-bffc-5ce27a002955](https://github.com/user-attachments/assets/c86db3e9-8a6a-4dc1-bffc-5ce27a002955)" alt="Homepage" />      | \<img width="100%" src="[https://github.com/user-attachments/assets/d911d142-7bad-465d-80d4-5c1ccacd8be5](https://github.com/user-attachments/assets/d911d142-7bad-465d-80d4-5c1ccacd8be5)" alt="Product Collection" /> |
|                                                                                                       Product Page                                                                                                       |                                                                                                     Product Details                                                                                                     |
|                                                                                                           :---:                                                                                                          |                                                                                                          :---:                                                                                                          |
|     \<img width="100%" src="[https://github.com/user-attachments/assets/ed581094-9993-4ba8-b5f8-3cffebb281d4](https://github.com/user-attachments/assets/ed581094-9993-4ba8-b5f8-3cffebb281d4)" alt="Product Page" />    |   \<img width="100%" src="[https://github.com/user-attachments/assets/56f2b266-5418-4d48-b005-8e340c87c441](https://github.com/user-attachments/assets/56f2b266-5418-4d48-b005-8e340c87c441)" alt="Product Details" />  |
|                                                                                                    Shopping Experience                                                                                                   |                                                                                                       Shopping Bag                                                                                                      |
|                                                                                                           :---:                                                                                                          |                                                                                                          :---:                                                                                                          |
| \<img width="100%" src="[https://github.com/user-attachments/assets/bf49a331-f63b-4301-a2e2-b7ab14046b2c](https://github.com/user-attachments/assets/bf49a331-f63b-4301-a2e2-b7ab14046b2c)" alt="Shopping Experience" /> |    \<img width="100%" src="[https://github.com/user-attachments/assets/d16eba2d-7d53-4c73-ba7a-65b466b3fea0](https://github.com/user-attachments/assets/d16eba2d-7d53-4c73-ba7a-65b466b3fea0)" alt="Shopping Bag" />    |

## Features

- **Product Collection** — Browse jewelry with category filters.
- **Product Details** — Explore individual products.
- **Favorites** — Save preferred products.
- **Shopping Bag** — Add products and manage quantities.
- **Concierge Service** — Submit personalized inquiries and order requests.
- **Client Care** — Access customer support information.
- **Newsletter** — Subscribe to updates.
- **Responsive Design** — Adapted for different screen sizes.

## Tech Stack

| Technology | Purpose                        |
| ---------- | ------------------------------ |
| React 19   | Frontend UI                    |
| Vite 6     | Development and build tooling  |
| JavaScript | Application logic              |
| CSS        | Styling and responsive layouts |
| Node.js    | Server runtime                 |
| Express 5  | Backend API                    |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/ByRaiymbek/house-of-Light.git
```

Navigate to the project directory:

```bash
cd house-of-Light
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The frontend and API run together through the Express server.

## API

| Method | Endpoint          | Description                     |
| :----: | ----------------- | ------------------------------- |
|   GET  | `/api/health`     | Check service status            |
|   GET  | `/api/products`   | Retrieve the product collection |
|  POST  | `/api/concierge`  | Submit a concierge inquiry      |
|  POST  | `/api/newsletter` | Subscribe to the newsletter     |

Concierge inquiries and newsletter subscriptions are stored locally in JSONL files under the `data/` directory.

## Production

Build the frontend:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

The production server serves the frontend and API on port `3000`.

You can override the port using the `PORT` environment variable.

## Notes

This project is a portfolio demonstration.

Checkout uses a concierge order request. Online payment processing is not implemented.
