# Enterprise Usage Monitoring & Admin Platform

React + TypeScript + Vite + Tailwind dashboard: mock REST (`json-server`), TanStack Query, Axios, Recharts, and Gemini-backed AI panels (dev proxy). Assignment scope is **frontend-first**; no real backend.

---

## Setup

**Prerequisites:** Node.js 20+ (recommended), npm.

```bash
npm install
cp .env.example .env   # Windows: copy .env.example .env
```

Configure `.env` (never commit it):

| Variable | Purpose |
| --- | --- |
| `VITE_API_BASE_URL` | Mock API base (default `http://127.0.0.1:3001`) |
| `VITE_GEMINI_API_KEY` | Gemini key (required for AI) |
| `VITE_GEMINI_MODEL` | Optional model id (default `gemini-2.0-flash`) |

**Run mock API + app** (avoids `ERR_CONNECTION_REFUSED` on port 3001):

```bash
npm run dev:all
```

**Or** two terminals: `npm run api` then `npm run dev`.

**Mock login:** valid email + password with 6+ characters.

> **AI keys:** For this assignment, Gemini is called from the browser (with a Vite dev proxy). **In production, route AI through a backend** so keys and prompts are not exposed.

---

## Overall system design

The UI is split into **pages**, **layouts**, and **reusable components** (`common`, `layout`, `dashboard`, `charts`, `tables`, `ai`). **React Router** handles public vs protected routes; **mock auth** persists a token in `localStorage` and gates the dashboard shell.

**Server-shaped data** (metrics, table rows, activity feed) is loaded with **TanStack Query** through a single **Axios** instance (`baseURL`, JSON headers, auth header interceptor, `401` cleanup). That keeps caching, refetch, and loading/error states consistent across the app.

**Gemini** lives in `services`: the UI triggers `generateContent` only; prompts and responses are display concerns, not business rules on a real server.

---

## API structure

`json-server` serves **`db.json`** as REST. The app uses:

| Resource | Example | Role |
| --- | --- | --- |
| `summary` | `GET /summary/1` | Single dashboard document (KPIs + chart series) |
| `monitoringRecords` | `GET /monitoringRecords` | List of user/org usage rows |
| `recentActivity` | `GET /recentActivity` | Sidebar activity feed |

No custom server routes: standard json-server conventions only.

---

## Data modeling approach

Types in `src/types/` mirror the JSON contract:

- **`MonitoringRecord`** — identity + tenant + `apiUsage` + `status` (`active` \| `warning` \| `blocked`) + `lastActive` (ISO string).
- **`DashboardSummary`** — scalar KPIs plus three `ChartPoint[]` arrays (`name`, `value`) for line, bar, and pie charts.
- **`RecentActivityItem`** — short event copy, timestamp, and `variant` for styling.

The client treats **`summary` as one logical row** (`id: 1`) so the dashboard has a stable URL shape without a custom backend.

---

## Assumptions made

- **No real authentication or authorization** beyond a simulated token and route guard.
- **json-server** is a stand-in for enterprise APIs; no pagination/sorting on the wire—table behavior is **client-side** on the fetched list.
- **Chart percentages** are illustrative values in dummy data, not computed analytics.
- **Gemini** availability, quotas, and key restrictions are external; the UI only surfaces HTTP errors.

---

## How dummy data is used

All dashboard metrics, charts, table rows, and sidebar activity come from **`db.json`**. Editing that file updates what the UI shows after refresh (and json-server reload if watching). No seed scripts are required for the assignment flow.

---

## Future improvements

- Implement real-time monitoring using **WebSockets** or **Server-Sent Events (SSE)**.
- Add **role-based authentication** and **permission management**.
- Integrate **backend services** for secure AI API handling.
- Implement **notification and alert system** for abnormal usage patterns.
- Add **advanced analytics** and **customizable dashboard widgets**.
- Introduce **audit logs** and **activity tracking**.
- Improve scalability using a **microservices-based backend architecture**.
- Add **organization-level multi-tenant** support.
- Enhance the **AI assistant** with contextual insights and anomaly detection.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev:all` | json-server + Vite |
| `npm run dev` | Vite only |
| `npm run api` | json-server only |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview build |
| `npm run lint` | ESLint |
