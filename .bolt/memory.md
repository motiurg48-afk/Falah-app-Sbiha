# Project memory

## Product intent & audience

- Next.js (App Router) agro-tech application branded **ARSIAN SMART AGRO** (applied across header, footer, admin panel, favicon, chat, WhatsApp messages, invoices, and all language variants).
- Features: customer/admin chat, WhatsApp messaging, invoice generation, admin panel with product upload, connection-client onboarding flow.
- Products support custom attributes (name–value pairs) defined at upload time and shown to customers on product detail pages.
- UI copy exists in multiple languages including Bengali; brand/feature strings must stay consistent across language files.

## Brand personality & voice

- Agritech/professional tone; brand name spelled uppercase "ARSIAN SMART AGRO" in branding surfaces.

## Visual design & UX direction

- Custom user-supplied logo used in header, footer, admin panel, favicon, and empty-state placeholders; Lucide icons for other logos.
- Stack: Tailwind + shadcn/ui; admin product form places the repeatable attribute (name–value) inputs after the image section.

## Decisions, constraints & rationale

- Product attributes stored as name–value pairs inside the existing product `data` field rather than a new table — avoids schema migration.
- Attributes are added dynamically (multiple entries) in the admin upload form; customer side renders them in product details.
- Connection client initializes lazily at usage time (not at page-generation) to unblock production build.
- Changes validated via type-check + production build; a null-check fix was needed when wiring attributes.

## Open questions & assumptions

- Full localization language set unknown (Bengali confirmed).
- WhatsApp/chat backend source not captured; logo asset file location not recorded.
- Whether attributes need filtering/search or per-language values is undecided.