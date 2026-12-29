# Tier 3 Portfolio Website — Specification (`spec.md`)

## 1. Purpose & Scope
A production-grade, "simple yet gorgeous" personal portfolio & client-conversion platform for **Al-Amin** (`alamin4410`), combining:
- **Public Portfolio (`/`):** Hero with live availability, animated underline, Short/Detailed bio toggle, 1-click Copy Email, unified Social Hub (GitHub, LinkedIn, Facebook, X, WhatsApp, TikTok, Bluesky, Mastodon, Telegram, Email), filterable Project Showcase + Slide-over Case Study Drawer, Live GitHub Pulse, Experience & Skills, Client Testimonials, Working Contact Form, Live Dhaka Telemetry Footer, `Cmd+K` Command Palette, Dark/Light mode, and 4 Accent Colors.
- **Database-Backed CMS (`/admin`):** Password-protected admin dashboard to create, edit, and delete Projects & Blog/Notes, and view/manage incoming Contact Inquiries.
- **AI Portfolio Assistant (Floating Widget):** Interactive Q&A assistant grounded in live portfolio data (projects, skills, experience, contact channels), powered by Gemini API when `GEMINI_API_KEY` is configured, with a deterministic smart fallback when offline or unconfigured.

## 2. Explicit Non-Goals (v1)
- Public user registration / multi-tenant accounts (only single-owner `/admin` access).
- Payment gateway / checkout flows.
- Heavy 3D WebGL scenes that degrade mobile performance.

## 3. Acceptance Criteria
- **AC1 (Public Portfolio):** `/` renders with 0 console errors, smooth Lenis scrolling, `Cmd+K` palette, Dark/Light mode, Accent switcher, and all 10 verified social/contact links.
- **AC2 (Database & Admin):** Projects and Inquiries persist in SQLite (`portfolio.db` via `@libsql/client`). `/admin` requires valid `ADMIN_PASSWORD` login (HMAC-signed `httpOnly` cookie) and supports full Project CRUD + Inquiry status viewing.
- **AC3 (Working Contact API):** `POST /api/contact` validates input, stores inquiry in SQLite, and optionally notifies Telegram if `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID` are set.
- **AC4 (AI Assistant):** `POST /api/chat` answers visitor questions concisely using live portfolio context, never leaking `.env` secrets.
- **AC5 (Quality Gates):** `npx tsc --noEmit` (or `next build` TypeScript check), `npm run lint`, and `npm run build` pass with 0 errors, followed by live browser QA on Desktop (`1440px`) and Mobile (`390px`).
