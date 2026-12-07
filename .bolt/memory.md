# Project memory

## Product intent & audience

- Next.js (App Router) agro-tech e-commerce app branded **ARSIAN SMART AGRO** (header, footer, admin panel, favicon, chat, WhatsApp messages, invoices, all language variants).
- Features: customer/admin chat, WhatsApp messaging, invoice generation, admin panel with product upload, connection-client onboarding flow.
- Products support custom name–value attributes set at upload time, shown on product detail pages.
- Localized UI in four languages: Bengali, English, Hindi, Urdu; brand/feature strings must stay consistent across all language files.
- Contact info: WhatsApp +91 9332376959; Kolkata location; includes About, order tracking, return, and policy/info links.

## Brand personality & voice

- Agritech/professional tone; brand name uppercase "ARSIAN SMART AGRO" on branding surfaces.

## Visual design & UX direction

- Custom user logo in header, footer, admin panel, favicon, drawer, empty states; Lucide icons elsewhere.
- Mobile-first navigation: fixed bottom flat bar (white background, thin border) with Menu (hamburger), Home, Account, Search; hidden on desktop where a menu button lives in the header opening the same drawer.
- Hamburger drawer: logo + brand name on top, then About, Contact (WhatsApp/phone/location), quick links, and all categories (category tap opens its collection directly).
- Bottom bar buttons: Account reopens existing "My Account / অর্ডার দেখুন" panel; Search scrolls to search bar and focuses input (search input needs an `id` for this); Home shows all products and scrolls to top.
- Floating WhatsApp and chat-bot icons are raised above the bottom bar to avoid overlap.
- Stack: Tailwind + shadcn/ui; admin product form places repeatable attribute inputs after the image section.

## Decisions, constraints & rationale

- Product attributes stored as name–value pairs inside the existing product `data` field (no new table/migration).
- Connection client initializes lazily at usage time to unblock production build.
- Changes validated via type-check + production build (both passing for nav work).
- Watch for accidentally dropped state (e.g. `listening`) during refactors; null-checks needed when wiring attributes.

## Open questions & assumptions

- WhatsApp/chat backend source not captured; logo asset file location not recorded.
- Whether attributes need filtering/search or per-language values is undecided.
- Exact menu link set/pages (return, policies, info pages) may need confirmation.