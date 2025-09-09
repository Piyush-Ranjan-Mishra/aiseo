# Backend API - Express.js with Advanced Caching and Rate Limiting

This backend provides a **highly efficient API** for serving user data with **advanced caching strategies**, **rate limiting**, and **asynchronous processing** to handle high traffic and improve performance.

---

## Screenshots

### API Response time Before and After Caching

![BE Tests](../screenshot/BE_Before_and_After.png)

### Tests Results: Backend

## ![Backend Tests](../screenshot/Backend_test_result.png)

---

## 🚀 Objective

Develop a highly efficient Express.js API that serves user data while ensuring:

- Low latency responses
- Handling of high concurrent traffic
- Sophisticated caching and rate-limiting
- Asynchronous processing for database simulation

---

## 📦 Tech Stack

- **Node.js + Express.js**
- **TypeScript** for type safety
- **LRU Cache** for in-memory caching
- **Rate Limiting** to control API usage
- **Async Queue** for database simulation
- Optional: Bull or custom queue for handling concurrent requests

---

## ⚙️ Setup

1. Clone the repository and navigate to the backend folder:

```bash
git clone <repo-url>
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file for local development (optional):

```env
PORT=3000
```

4. Start the server:

```bash
npm run dev      # for development
npm start        # for production
```

5. The server will run on `http://localhost:3000` or the port specified by Render (`process.env.PORT`).

---

## 🗂 Folder Structure

```
backend/
├── controllers/     # Business logic for API endpoints
├── routes/          # Express routes
├── services/        # Cache and async queue implementations
├── utils/           # Utility functions (rate limiting, helpers)
├── server.ts        # Entry point
├── package.json     # Dependencies & scripts
└── README.md
```

---

## 📡 API Endpoints

### **1. Get User by ID**

```
GET /api/users/:id
```

- **Description:** Retrieve user data by ID.
- **Cache:** Returns cached data if available (TTL: 60 seconds).
- **Database Simulation:** If not cached, simulates a DB call with a 200ms delay.
- **Response Example (Hit):**

```json
{
  "id": 1,
  "name": "Alice",
  "email": "alice@example.com"
}
```

- **Error (Not Found):**

```json
{
  "error": "User not found"
}
```

---

### **2. Cache Management**

#### **Clear Entire Cache**

```
DELETE /api/cache
```

- Clears all cached entries.
- **Response Example:**

```json
{
  "message": "Cache cleared successfully"
}
```

#### **Cache Status**

```
GET /api/cache-status
```

- Returns cache statistics:
  - Cache hits
  - Cache misses
  - Current cache size
  - Average response time
- **Response Example:**

```json
{
  "cacheSize": 5,
  "hits": 20,
  "misses": 5,
  "averageResponseTimeMs": 210
}
```

---

### **3. Rate Limiting**

- Max **10 requests per minute**.
- Burst capacity: **5 requests in a 10-second window**.
- **Response Example (429 Too Many Requests):**

```json
{
  "error": "Rate limit exceeded. Please try again later."
}
```

---

### **4. Asynchronous Processing**

- Requests to fetch uncached users are queued.
- Concurrent requests for the same user ID wait for the first request to complete and then use the cached result.
- Ensures **non-blocking API** with low latency.

---

## ⚡ Features Summary

- **LRU Cache** with 60-second TTL
- **Cache Statistics**: hits, misses, size, avg response time
- **Concurrent Request Handling** for same ID
- **Rate Limiting**: burst + sliding window
- **Async DB Simulation** via queue
- **Manual Cache Management**: DELETE `/cache`
- **Cache Status Endpoint**: GET `/cache-status`
- Written in **TypeScript** for maintainability

---

## 📌 Notes

- Ensure all dependencies are listed in `package.json`.
- Local development can use `.env` for PORT, database URL, and other secrets.
- The API is fully scalable for high-concurrency traffic.
