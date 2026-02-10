# VendorShield AI — Web Dashboard

Third-Party Risk Management (TPRM) platform frontend built with Next.js 14, TypeScript, and shadcn/ui.

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 (strict mode) |
| Styling | Tailwind CSS + CSS variables |
| Components | shadcn/ui (new-york style) |
| State | Zustand (local) + TanStack Query (server) |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Animations | Framer Motion |
| HTTP | Axios |
| Icons | Lucide React |

## Getting Started

### Prerequisites

- Node.js 18+
- npm (or pnpm)

### Setup

```bash
# Clone the repo
git clone <repo-url>
cd vendorshield-web

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api/v1` | Backend API base URL |
| `NEXT_PUBLIC_APP_NAME` | `VendorShield AI` | Application display name |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Frontend URL |
| `NEXT_PUBLIC_ENABLE_MOCK_DATA` | `true` | Enable mock data for development |

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build (includes type-check + lint)
npm run start    # Start production server
npm run lint     # Run ESLint
```

Add a shadcn/ui component:

```bash
npx shadcn@latest add <component-name>
```

## Project Structure

```
src/
├── app/
│   ├── (auth)/                 # Public auth pages
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   ├── (dashboard)/            # Protected pages
│   │   ├── assessments/
│   │   ├── compliance/
│   │   ├── dashboard/
│   │   ├── monitoring/
│   │   ├── reports/
│   │   ├── risks/
│   │   ├── settings/
│   │   └── vendors/
│   ├── globals.css             # Theme variables, custom effects
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Redirects to /dashboard
├── components/
│   ├── dashboard/              # Dashboard-specific components
│   ├── landing/                # Landing page components
│   ├── layout/                 # MainLayout, Sidebar, Header
│   └── ui/                     # shadcn/ui primitives
├── lib/
│   ├── api/
│   │   ├── client.ts           # Axios instance (auth interceptors)
│   │   └── endpoints.ts        # API functions by domain
│   ├── mock-data.ts            # Sample data for development
│   └── utils.ts                # cn() helper (clsx + tailwind-merge)
├── providers/
│   └── query-provider.tsx      # TanStack Query config
├── store/
│   ├── auth-store.ts           # Auth state (Zustand + localStorage)
│   └── app-store.ts            # App state (sidebar, theme)
└── types/
    └── index.ts                # All TypeScript types
```

## Architecture

### Routing

Uses Next.js App Router with two route groups:

- **`(auth)`** — Login, register, forgot-password with a split-screen layout
- **`(dashboard)`** — All protected pages wrapped in `MainLayout` (collapsible sidebar + header)

### State Management

- **Zustand** for client state (auth, UI preferences) with localStorage persistence
- **TanStack Query** for server state with 1-minute stale time and 1 retry

### API Layer

Axios client with automatic Bearer token injection and 401 auto-logout. All endpoint functions are in `src/lib/api/endpoints.ts`, grouped by domain: auth, vendors, assessments, risks, compliance, monitoring, dashboard.

### Mock Data

When `NEXT_PUBLIC_ENABLE_MOCK_DATA=true`, the app uses sample data from `src/lib/mock-data.ts`. `MainLayout` auto-logs in with a mock user when no token is present — this should be removed for production.

---

## Developed By

<div align="center">

<img width="380" height="420" alt="engr-mejba-ahmed" src="https://github.com/user-attachments/assets/83e72c39-5eaa-428a-884b-cb4714332487" />


### **Engr Mejba Ahmed**

**AI Developer | Software Engineer | Entrepreneur**

[![Portfolio](https://img.shields.io/badge/Portfolio-mejba.me-10B981?style=for-the-badge&logo=google-chrome&logoColor=white)](https://www.mejba.me)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/mejba)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mejba13)

</div>

---

## Hire / Work With Me

I build AI-powered applications, mobile apps, and enterprise solutions. Let's bring your ideas to life!

| Platform | Description | Link |
|----------|-------------|------|
| **Fiverr** | Custom builds, integrations, performance optimization | [fiverr.com/s/EgxYmWD](https://www.fiverr.com/s/EgxYmWD) |
| **Mejba Personal Portfolio** | Full portfolio & contact | [mejba.me](https://www.mejba.me) |
| **Ramlit Limited** | Software development company | [ramlit.com](https://www.ramlit.com) |
| **ColorPark Creative Agency** | UI/UX & creative solutions | [colorpark.io](https://www.colorpark.io) |
| **xCyberSecurity** | Global cybersecurity services | [xcybersecurity.io](https://www.xcybersecurity.io) |

---

## License

Private — All rights reserved.
