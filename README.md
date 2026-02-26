# Bond Yield Calculator

A full-stack web application for computing bond yields, generating cash flow schedules, and performing premium/discount analysis. Built with TypeScript end-to-end using NestJS and React.

---

## Features

- **Yield to Maturity (YTM)** — Solved iteratively using the Newton-Raphson method
- **Current Yield** — Annual coupon income as a percentage of market price
- **Cash Flow Schedule** — Period-by-period breakdown of coupon payments and principal repayment
- **Premium / Discount Classification** — Automatic labelling based on market price vs. face value
- **Coupon Frequency** — Supports annual and semi-annual periods
- **Session-Based History** — Calculations saved per anonymous session with pagination
- **API Documentation** — Interactive Swagger UI at `/api/docs`

---

## Tech Stack

**Backend** — NestJS 10 · MongoDB (Mongoose 8) · class-validator · Swagger / OpenAPI · TypeScript 5

**Frontend** — React 18 · Vite 5 · Tailwind CSS 3 · Radix UI (shadcn/ui) · Axios · Zod · TypeScript 5

---

## Project Structure

```
bond-calculator/
├── backend/
│   └── src/
│       ├── bond/             Controller, service (YTM logic), repository, DTOs, schema
│       ├── session/          Session creation, validation, TTL management
│       ├── common/           Guards, filters, interceptors, decorators, constants
│       └── main.ts           Bootstrap, CORS, Swagger setup
│
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── bond/         BondForm, ResultsCard, CashFlowTable, HistoryList,
│       │   │                 SessionBanner, PremiumDiscountBadge
│       │   └── ui/           Button, Input, Label, Select (Radix primitives)
│       ├── hooks/            useSession, useBondCalculator, useFormValidation
│       ├── services/         Axios API client (session + bond endpoints)
│       ├── types/            Shared TypeScript interfaces
│       └── utils/            Number and date formatting helpers
│
├── .gitignore
└── README.md
```

---

## Workflow

The diagram below shows how a request flows through the system from the browser to the database and back.

```
┌─────────────────────────────────────────────────────────────────────┐
│  FRONTEND (React + Vite)                                            │
│                                                                     │
│  1. User fills in bond parameters:                                  │
│     Face Value, Coupon Rate, Market Price,                          │
│     Years to Maturity, Coupon Frequency                             │
│                                                                     │
│  2. Form validation runs client-side (Zod schema)                   │
│                                                                     │
│  3. On submit ──► Axios POST /api/bond/calculate                    │
│                    with x-session-id header                         │
└──────────────────────────┬──────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────────┐
│  BACKEND (NestJS)                                                   │
│                                                                     │
│  4. SessionGuard validates the session header                       │
│                                                                     │
│  5. ValidationPipe validates the request body (class-validator)     │
│                                                                     │
│  6. BondService.calculateBond()                                     │
│     ├── Compute current yield                                       │
│     ├── Compute YTM via Newton-Raphson iteration                    │
│     ├── Build cash flow schedule (per-period table)                 │
│     └── Determine premium / discount / par status                   │
│                                                                     │
│  7. Result is saved to MongoDB under the session ID                 │
│                                                                     │
│  8. Session calculation count is incremented                        │
│                                                                     │
│  9. JSON response returned ◄──────────────────────────────────────  │
└──────────────────────────┬──────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────────┐
│  FRONTEND                                                           │
│                                                                     │
│  10. ResultsCard renders YTM, current yield, and status badge       │
│                                                                     │
│  11. CashFlowTable renders the full payment schedule                │
│                                                                     │
│  12. HistoryList is refreshed with the new entry                    │
└─────────────────────────────────────────────────────────────────────┘
```

### Session Lifecycle

```
First Visit ──► POST /api/session ──► Server generates UUID
                                       and stores in MongoDB
                                       ──► Frontend saves session ID
                                           in memory

Subsequent Requests ──► x-session-id header attached automatically
                        ──► SessionGuard validates on every bond request

Session Expiry ──► Configurable via SESSION_TTL_DAYS (default: 30 days)
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB (local or remote)
- npm

### Backend

```bash
cd backend
npm install
cp .env.example .env     # then edit values as needed
npm run start:dev
```

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | API server port |
| `NODE_ENV` | `development` | Environment mode |
| `MONGODB_URI` | `mongodb://localhost:27017/bond_calculator` | Database connection |
| `FRONTEND_ORIGIN` | `http://localhost:5173` | Allowed CORS origin |
| `SESSION_TTL_DAYS` | `30` | Session time-to-live |

API available at `http://localhost:3000/api` — Swagger docs at `http://localhost:3000/api/docs`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App available at `http://localhost:5173`

---

## API Reference

All bond endpoints require the `x-session-id` header.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/session` | Create a new anonymous session |
| `GET` | `/api/session/me` | Get current session info |
| `DELETE` | `/api/session` | Deactivate the current session |
| `POST` | `/api/bond/calculate` | Calculate bond yield and persist result |
| `GET` | `/api/bond/history?page=1&pageSize=10` | Paginated calculation history |
| `GET` | `/api/bond/history/:id` | Retrieve a single calculation |

---

## Available Scripts

### Backend

| Command | Description |
|---|---|
| `npm run start:dev` | Start with hot-reload (development) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run start:prod` | Run the compiled production build |

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Type-check via `tsc --noEmit` |

---

## License

This project is for educational and analysis purposes.