# EventPulse — Frontend SPA (Event Ticket Booking System)

Single-page application built with **React, TypeScript, Tailwind CSS, Vite, and Vitest + React Testing Library**.

- **Live Frontend App**: https://events.aryanraval.pro
- **Live Backend API**: https://api-events.aryanraval.pro (Health: https://api-events.aryanraval.pro/api/health)
- **Backend Repository**: https://github.com/Aryan-Raval02/event-booking-backend
- **Main Overview Repository**: https://github.com/Aryan-Raval02/event-booking-system

---

## Architecture

```text
src/
├── app/                    # AppRouter & MainLayout navigation shell
├── shared/                 # HTTP client (JWT + error handling), ToastProvider, Modal, formatters
└── features/
    ├── auth/               # Login, Register, AuthContext, ProtectedRoute & AdminRoute guards
    ├── events/             # Upcoming Events Dashboard, Search/Filter Bar, Booking Modal, Admin Manager
    └── bookings/           # My Bookings list & conditional Cancellation flow
```

---

## Local Setup & Testing

1. Start the backend API server (default `http://localhost:4000`).
2. Install and run the frontend:

```bash
npm install
cp .env.example .env
npm run dev
```

Open **http://localhost:5173** (Vite proxies `/api` to `http://localhost:4000`, or set `VITE_API_BASE_URL` in `.env` for separate deployment).

Run production build and tests:

```bash
npm run build
npm test
```

**Test Results**: `4 passed (4)` in `src/test/app.test.tsx`.

---

## Application Screenshots

### Upcoming Events Dashboard & Search
![Upcoming Events Dashboard](docs/screenshots/dashboard.png)

### My Bookings & Cancellation
![My Bookings](docs/screenshots/my-bookings.png)

### Admin Event Manager
![Admin Event Manager](docs/screenshots/admin-manager.png)

---

## My AI Usage

### AI Tools Used
- **Antigravity (Gemini 4 Hydrogen)** — used for feature-sliced React architecture, Tailwind UI implementation, Vitest/RTL testing, and live browser E2E verification.

### How AI Was Used
1. Designed the responsive UI components, role-guarded routing, and booking/cancellation state updates.
2. Generated component tests verifying sold-out/past-event disabled buttons, booking modal interactions, and cancellation state transitions.
3. Verified the full running app in a headless browser across Standard User and Admin journeys.

### Reflection on Workflow Impact
Combining AI component generation with automated RTL tests and live browser verification caught Vite type declaration issues (`vite-env.d.ts`) and verified responsive layouts immediately. Raw session transcripts are stored in `prompts/antigravity-session.jsonl`.
