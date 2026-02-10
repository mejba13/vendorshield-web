# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

VendorShield AI is a Third-Party Risk Management (TPRM) platform. This repo is the web frontend — a Next.js 14 App Router application with TypeScript, Tailwind CSS, and shadcn/ui components. It currently runs as a frontend-only app with mock data; the backend API is separate.

## Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

To add a shadcn/ui component:
```bash
npx shadcn@latest add <component-name>
```

## Architecture

### Route Groups (App Router)

- `src/app/(auth)/` — Public auth pages (login, register, forgot-password) with a split-screen layout
- `src/app/(dashboard)/` — Protected pages (dashboard, vendors, assessments, risks, compliance, monitoring, reports, settings) wrapped in `MainLayout` (sidebar + header)
- Root `page.tsx` redirects to `/dashboard`

### State Management

Two Zustand stores with localStorage persistence:
- **auth-store** — user, tokens, isAuthenticated, login/logout methods
- **app-store** — sidebarCollapsed, theme (light/dark/system)

Server state uses **TanStack Query** (React Query) configured in `src/providers/query-provider.tsx` with 1-minute stale time, no refetch-on-focus, 1 retry.

### API Layer

- `src/lib/api/client.ts` — Axios instance with Bearer token injection (request interceptor) and 401 auto-logout (response interceptor). Base URL from `NEXT_PUBLIC_API_URL`.
- `src/lib/api/endpoints.ts` — All API endpoint functions grouped by domain: authApi, vendorsApi, assessmentsApi, risksApi, complianceApi, monitoringApi, dashboardApi.

### UI Components

- `src/components/ui/` — shadcn/ui primitives (23 components, "new-york" style, CSS variables)
- `src/components/layout/` — MainLayout, Sidebar (collapsible), Header (search, notifications, user menu)

### Types

All TypeScript types are in `src/types/index.ts` — User, Vendor, Assessment, Risk, Certification, MonitoringEvent, DashboardStats, plus API generics (PaginatedResponse, ApiError).

### Mock Data

`src/lib/mock-data.ts` provides sample data for development. Enabled via `NEXT_PUBLIC_ENABLE_MOCK_DATA=true`. MainLayout auto-logs in with a mock user when no token is present (dev convenience — remove for production).

## Environment Variables

See `.env.example`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_APP_NAME=VendorShield AI
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_ENABLE_MOCK_DATA=true
```

## Key Conventions

- **Path alias**: `@/*` maps to `./src/*`
- **Theming**: CSS variables defined in `globals.css` with light/dark mode (class-based toggle). Custom colors: success, warning, info, plus chart colors 1–5.
- **Forms**: React Hook Form + Zod for validation
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Styling**: Tailwind CSS with `cn()` utility from `src/lib/utils.ts` (clsx + tailwind-merge)
- **No tests, no middleware, no API routes** — frontend-only, all data fetching hits external API via the Axios client
