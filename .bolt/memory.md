# Project memory

## Product intent & audience

- Next.js (App Router) agro-tech application rebranded from "Falah" to **ARSIAN SMART AGRO** (applied across header, footer, admin panel, favicon, chat, WhatsApp messages, invoices, and all language variants).
- Features include: customer/admin chat, WhatsApp messaging integration, invoice generation, admin panel, connection-client flow (likely device/config onboarding).
- UI copy exists in multiple languages, including Bengali; brand strings must be updated consistently across all language files.

## Brand personality & voice

- Agritech/professional tone; brand name spelled uppercase "ARSIAN SMART AGRO" in branding surfaces.

## Visual design & UX direction

- Custom user-supplied logo image used in header, footer, admin panel, favicon, and placeholder (empty-state) images; use Lucide icons for other logos per `.bolt/prompt`.
- Stack: Tailwind + shadcn/ui per template; keep placeholder image slots backed by the brand logo.

## Decisions, constraints & rationale

- Connection client was being initialized at page-generation time with empty configuration; refactored to lazily initialize at usage time to unblock production build.
- Rebrand was a global find/replace plus localized message/invoice copy updates; verified via type-check and production build (both passing).

## Open questions & assumptions

- Exact language set for localization (Bengali confirmed; others unspecified).
- Source of WhatsApp/templates and chat backend not yet captured in memory.
- No persistent store for brand assets noted; logo file location not recorded.