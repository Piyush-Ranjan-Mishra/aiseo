# 🎟️ Interactive Event Seating Map - Full Stack

This project is a **React + TypeScript frontend** paired with an **Express.js backend** implementing an **interactive seating map** for an event venue. It handles **seat rendering, selection, caching, rate-limited API requests**, and **high concurrency performance**.

The implementation focuses on **performance (15,000+ seats)**, **clean architecture**, and **accessibility basics**.

---

## 🏗️ Architecture Overview

```
root/
├── frontend/       # React + TypeScript app
├── backend/        # Express.js API with caching, rate-limiting, async queue
├── package.json    # Root dependencies (optional)
└── README.md       # This comprehensive documentation
```

- **Frontend**: Renders seats as SVG, supports selection up to 8 seats, persists selection, mobile-friendly, virtualised rendering for 15k+ seats.
- **Backend**: Serves API requests for user data with LRU caching, rate limiting, and asynchronous processing to handle high concurrency.

---

**_Frontent Link_** https://aiseotest.netlify.app/

**Backend Link\_** https://aiseo-pvfi.onrender.com (Free instance will spin down with inactivity, which can delay requests by 50 seconds or more.)

---

## Screenshots

![Frontend Tests](./screenshot/FE.png)

![Frontend Tests](./screenshot/FE_20.png)

![Mobile Tests](./screenshot/Mobile.png)

![BE Tests](./screenshot/BE_Before_and_After.png)

### Tests Results: Frontend and Backend

![Frontend Tests](./screenshot/Frontend_test_result.png)

---

![Backend Tests](./screenshot/Backend_test_result.png)

---

## 🚀 Features

### Frontend

- Loads venue configuration from `public/venue.json`.
- Renders all seats with **SVG** (custom seat icon).
- **Virtualised rendering** for smooth performance (15k seats).
- Mouse/touch selection (max 8 seats).
- Live seat summary with subtotal.
- Selection persistence via `localStorage`.
- Works on desktop and mobile.
- Screen label at bottom of seating map.

### Backend

- **Express.js server** written in TypeScript.
- **LRU in-memory caching** with 60-second TTL.
- Cache statistics: hits, misses, size, average response time.
- Manual cache management endpoints:
  - `DELETE /api/cache` → clears cache
  - `GET /api/cache-status` → returns cache stats
- **Rate limiting**: 10 requests/min, burst 5 requests/10s.
- **Async request queue** for simulating database calls.
- Efficient handling of concurrent requests for same user ID.

---

## 🛠️ Tech Choices & Trade-offs

### Frontend

- **React + TypeScript** → type safety, maintainability
- **SVG + Virtualisation** → interactive and high-performance rendering
- **localStorage** → persistent seat selection
- **Dropped keyboard navigation** for performance reasons (15k seats)

### Backend

- **Express + TypeScript** → type safety and maintainability
- **LRU Cache** → reduces repeated DB simulation calls
- **Rate limiting** → protects against burst traffic
- **Async Queue** → non-blocking handling of concurrent requests

---

## 📂 Project Structure

```
frontend/
  ├── src/          # Application source code
  │   ├── components/
  │   │   ├── Seat.tsx
  │   │   └── SeatMap.tsx
  │   └── App.tsx
  ├── public/       # Static assets, venue.json
  ├── dist/         # Build output
  ├── package.json
  └── README.md

backend/
  ├── controllers/  # Business logic for API endpoints
  ├── routes/       # Express routes
  ├── services/     # Cache and async queue implementations
  ├── utils/        # Utility functions (rate limiting, helpers)
  ├── server.ts     # Entry point
  ├── package.json
  └── README.md
```

---

## 🚀 Development

### Frontend

```bash
# Install dependencies
yarn

# Start dev server
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview
```

### Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start dev server
npm run dev

# Production start
npm start
```

---

## 🌐 Deployment

### Frontend

- Deploy static frontend to **Netlify** or similar.
- Configure build command: `npm install && npm run build`
- Publish directory: `frontend/dist`
- Optionally use `_redirects` for SPA routing:

```
/* /index.html 200
```

### Backend

- Deploy backend to **Render** (or Railway/Heroku):
  - Environment: Node
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Add environment variables if needed (`.env`)
- Backend serves API endpoints at Render-provided URL.

---

## ✅ Requirements Implemented

### Frontend

- [x] Load seats from JSON and render correctly
- [x] Smooth performance with 15,000 seats
- [x] Mouse selection with max 8 seats
- [x] Live seat summary with subtotal
- [x] Persist selection after reload
- [x] Responsive on desktop + mobile
- [x] Screen label in seating view

### Backend

- [x] Express.js server with TypeScript
- [x] LRU in-memory caching (60s TTL)
- [x] Cache statistics & manual cache management
- [x] GET `/users/:id` with async queue for DB simulation
- [x] Rate limiting (10 requests/min, burst 5/10s)
- [x] Handle concurrent requests efficiently
- [x] Bonus endpoints: `/cache` (DELETE), `/cache-status` (GET)

---

## 📌 Incomplete / TODO

- Frontend:

  - [ ] Keyboard navigation + accessibility enhancements
  - [ ] WebSocket live updates for seat status
  - [ ] Heatmap toggle by price tier
  - [ ] Pinch-zoom + pan gestures on mobile
  - [ ] Dark mode with WCAG 2.1 AA contrast
  - [ ] End-to-end tests (Playwright/Cypress)

- Backend:
  - [ ] Persist cache to database (currently in-memory)
  - [ ] Add authentication & user management
  - [ ] Add database integration for real user data
  - [ ] Monitoring & metrics for production traffic

---

## 🧪 Testing

### Frontend

```bash
yarn test
```

### Backend

```bash
npm test
```
