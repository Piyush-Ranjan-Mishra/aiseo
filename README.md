# Monolithic Project (Frontend + Backend)

This repository is a **monorepo** that contains both the frontend and backend of a monolithic application.  
The **frontend** is a Single Page Application (SPA) and the **backend** provides APIs and also serves the frontend build files.

---

**_Frontent Link_** https://aiseotest.netlify.app/

**Backend Link\_** https://aiseo-pvfi.onrender.com (Free instance will spin down with inactivity, which can delay requests by 50 seconds or more.)

---

## Screenshots

![Frontend Tests](./screenshot/FE.png)

![Frontend Tests](./screenshot/FE_20.png)

![Mobile Tests](./screenshot/Mobile.png)

### Tests Results: Frontend and Backend

![Frontend Tests](./screenshot/Frontend_test_result.png)

---

![Backend Tests](./screenshot/Backend_test_result.png)

---

## 📂 Project Structure

```
.
├── frontend/   # React SPA (build served by backend)
├── backend/    # Node.js/Express or similar backend server
└── README.md   # Root-level documentation
```

---

## 🚀 Getting Started

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd <repo-folder>
```

### 2. Setup Frontend

```bash
cd frontend
yarn
yarn build   # production build
```

### 3. Setup Backend

```bash
cd ../backend
yarn

# Copy frontend build output into backend/public
cp -r ../frontend/dist/* ./public/

# Start backend server (serves frontend + APIs)
yarn start
```

---

## 📌 Notes

- The **backend serves the frontend build** from the `public/` folder.
- Use `.env` files for environment-specific variables (ignored in git).
- `node_modules/` and `dist/` folders are ignored globally (see `.gitignore`).

---

## 🛠️ Development Workflow

- During development, you can run the **frontend dev server** and **backend dev server** separately.
- For production, always build the frontend and let the backend serve it.

---

## 📜 License

This project is licensed under the MIT License.
