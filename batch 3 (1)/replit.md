# Gomez AI Quantum-OERMS Systems — Zambia/Global

## Overview

A full-stack AI, Cybersecurity, Quantum, and Robotic-powered Organisational Ethics and Reputation Management System (AI Quantum-OERMS). Built for both public and private sectors in Zambia and globally.

## System Name
**Gomez AI Quantum-OERMS Systems - Zambia/Global**

## Contact & Payment Info
- **Contact**: +260972661770
- **Address**: Meanwood Vorna, Chongwe, Lusaka Province, Zambia
- **PayPal**: gmphalo@hotmail.com
- **Bank**: FNB-Zambia, Account: Gomezgani Mphalo, Branch: Industrial, Acc No: 63097855854, Branch Code: 260002

## Features Completed
- Admin Dashboard (owner view: KPIs, revenue charts, client plan breakdown)
- Client Dashboard (subscriber view: reputation gauge, incidents, billing)
- How It Works brochure page
- About & Our Team page (Gomezgani Mphalo founder profile)
- Gmail API brochure email sending (`POST /api/send-brochure`)
- **14-Day Free Trial system**: `trials` DB table, `POST/GET /api/trials` endpoints, `/free-trial` signup page with plan selection + registration form + success confirmation
- **Full Response Centre**: `incident_responses` DB table; new API endpoints `GET/POST /api/incidents/:id/responses`, `PATCH /api/incidents/:id/responses/:responseId`, `GET /api/incidents/:id/recommendations`; AI counteraction playbook engine (category + severity → priority-ordered actionable steps); 5-stage status progression (Identified → Investigating → Responding → Mitigating → Resolved); response action accountability tracking; incidents page fully rebuilt as "Incident Registry & Response Centre"
- **Services page**: Reframed as "Identify the Risk. Deliver the Solution." with Two-Pillar section (Risk Identification + Counteraction & Resolution); plan features updated to include AI counteraction playbook and Response Centre access

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/gomez-oerms)
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (API server)
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion

## Features

### Pages
1. **Landing Page** - Hero with system branding, mission, technology pillars
2. **Dashboard** - Command Center with real-time stats, incident charts, recent incidents
3. **Incidents** - Full list with filters (sector/category/severity/status), report new incident modal
4. **Sectors** - 25 monitored sectors (public ministries, private, global orgs) with reputation scores
5. **Reputation Monitor** - Reputation scores with trend indicators (improving/stable/declining)
6. **Alerts** - System alerts with priority and type badges
7. **Services** - Services offered with payment information
8. **Contact & Billing** - Contact form, PayPal, bank details, address

### Technology Domains Covered
- Ethical Scandals & Misconduct
- Corruption & Anti-Corruption
- Cybersecurity & Ethical Hacking
- Quantum Computing & Quantum Internet
- Cloud Computing
- Cryptography & Blockchain
- Generative AI & AI Ethics
- STEM Education & Research
- Robotics & Automation
- Drones & UAV
- Public Mistrust & Communication
- Data Privacy & Protection
- Supply Chain Integrity
- Environmental & Social Governance (ESG)
- Financial Fraud & Governance

### Sectors Covered
- **Public**: All Zambian Government Ministries (15+)
- **Private**: Mining, Banking, Telecoms, Healthcare, Technology, etc.
- **Global**: UN, AU, SADC, World Bank, IMF, INTERPOL, WEF, etc.

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── gomez-oerms/        # React + Vite frontend (serves at /)
│   └── api-server/         # Express API server
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/
│   └── src/seed.ts         # Database seed script
└── ...
```

## Database Schema
- `sectors` - Public/private/global sectors with reputation scores
- `incidents` - Ethics/security/reputation incidents with severity and status
- `reputation_scores` - Entity reputation scores with trends
- `alerts` - System alerts with priorities and types

## API Endpoints
- `GET /api/healthz` - Health check
- `GET/POST /api/incidents` - List/create incidents
- `GET/PATCH /api/incidents/:id` - Get/update incident
- `GET/POST /api/sectors` - List/create sectors
- `GET /api/reputation` - Reputation scores
- `GET/POST /api/alerts` - List/create alerts
- `GET /api/reports/dashboard` - Dashboard statistics

## Seed Data
Run `pnpm --filter @workspace/scripts run seed` to populate the database with:
- 25 sectors (15 Zambian ministries + private + global)
- 15 incidents across all technology domains
- 22 reputation scores
- 10 alerts (critical to low priority)
