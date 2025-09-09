# 🎟️ Interactive Event Seating Map

This project is a **React + TypeScript take-home assignment** implementing an **interactive seating map** for an event venue. It renders seats in their correct positions, allows up to 8 selections, and shows a live summary with subtotal.

The implementation focuses on **performance (15,000+ seats)**, **clean architecture**, and **accessibility basics**.

---

## 🚀 Features

- Loads venue configuration from `public/venue.json`.
- Renders all seats with **SVG** (custom seat icon).
- **Virtualised rendering**: only seats within/near the viewport are rendered → smooth at 15k seats.
- Click to **select/deselect seats** (max 8).
- Live summary with seat details + subtotal.
- Selections persist via `localStorage`.
- Works on desktop and mobile viewports.
- Includes **screen label** at bottom of the seating map.

---

## 🛠️ Tech Choices & Trade-offs

- **React + TypeScript (strict mode)** → ensures type safety and maintainability.
- **SVG (not Canvas)** → easier to integrate accessibility, scaling, and interactivity per seat.
- **Virtualisation** → instead of rendering all 15,000 `<Seat />` components, only the visible subset is rendered. This keeps FPS near 60 even on mid-range laptops.
- **Dropped keyboard navigation** → while accessible, it caused lag when managing 15k seats. Mouse/touch input was prioritised for responsiveness.
- **localStorage** → chosen for simple, persistent seat selection state across reloads.

---

## 📂 Project Structure

```
src/
  components/
    Seat.tsx        // Renders one seat as SVG
    SeatMap.tsx     // Virtualised SVG renderer for all seats
  types.ts          // Venue, Section, Seat type definitions
  App.tsx           // Main app, selection summary
public/
  venue.json        // Venue + seat layout data
```

---

## Screenshots

![Frontend Tests](../screenshot/FE.png)

![Frontend Tests](../screenshot/FE_20.png)

![Mobile Tests](../screenshot/Mobile.png)

### Tests Results: Frontend

## ![Frontend Tests](../screenshot/Frontend_test_result.png)

## 🚀 Development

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

---

## 📂 Folder Structure

```
frontend/
  ├── src/          # Application source code
  ├── public/       # Static assets
  ├── dist/         # Build output (ignored in git)
  ├── package.json  # Dependencies & scripts
  └── README.md
```

## ✅ Requirements Implemented

- [x] Load seats from JSON and render correctly
- [x] Smooth performance with 15,000 seats
- [x] Mouse selection with max 8 seats
- [x] Live seat summary with subtotal
- [x] Persist selection after reload
- [x] Responsive on desktop + mobile
- [x] Screen label in seating view

---

## 📌 Incomplete / TODO

- [ ] Keyboard navigation + accessibility enhancements (dropped due to performance issues at scale).
- [ ] WebSocket live updates for seat status.
- [ ] Heatmap toggle by price tier.
- [ ] Pinch-zoom + pan gestures on mobile.
- [ ] Dark mode with WCAG 2.1 AA contrast.
- [ ] End-to-end tests (Playwright/Cypress).

---

## 🧪 Testing

```bash
# Run Testing
yarn test
```
