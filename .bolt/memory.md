# Project memory

## Product intent & audience

- Next.js (App Router) agro-tech e-commerce app branded **ARSIAN SMART AGRO** (header, footer, admin panel, favicon, chat, WhatsApp messages, invoices, all language variants).
- Positioned as a smart farming, poultry-rearing, and agriculture platform (previously fashion/abaya content fully converted).
- Categories now farming-themed: feed & animal fodder, poultry rearing, agro inputs, farm equipment, seeds & saplings, etc.
- Features: customer/admin chat, WhatsApp messaging, invoice generation, admin panel with product upload, connection-client onboarding flow, order tracking, About/return/policy pages.
- Products support custom name–value attributes set at upload time; admin hint uses agro examples (Breed, Weight, Pack Size, Age, Batch).
- Localized UI in four languages: Bengali, English, Hindi, Urdu; language choice persists across reload/navigation; brand/feature strings must stay consistent across all language files.
- Contact: WhatsApp/phone **+91 9239030490** (updated everywhere: return notice, chat replies, payment number); Kolkata location.

## Brand personality & voice

- Agritech/professional tone; brand name uppercase "ARSIAN SMART AGRO" on branding surfaces.
- Homepage feature-card copy (4 cards) is user-specified Bengali text with matching translations: quality farm & agro products, custom pack & weight options, safe timely delivery, wholesale & farm supply.

## Visual design & UX direction

- Custom user logo in header, footer, admin panel, favicon, drawer, empty states; Lucide icons elsewhere.
- Mobile-first: fixed bottom flat bar (white, thin border) with Menu, Home, Account, Search; hidden on desktop where header menu button opens the same drawer.
- Drawer: logo + brand on top, then About, Contact (WhatsApp/phone/location), quick links, all categories (tap opens collection directly).
- Bottom bar: Account reopens existing "My Account / অর্ডার দেখুন" panel; Search scrolls to and focuses search input (input needs an `id`); Home shows all products and scrolls to top.
- Floating WhatsApp and chat-bot icons raised above the bottom bar to avoid overlap.
- Search bar placeholder is language-driven (Bengali: "পণ্য, ফিড, জাত বা প্যাক সাইজ দিয়ে খুঁজুন..."), not hardcoded English.
- Stack: Tailwind + shadcn/ui; admin product form places repeatable attribute inputs after the image section.

## Decisions, constraints & rationale

- Product attributes stored as name–value pairs inside the existing product `data` field (no new table/migration).
- Connection client initialized lazily at usage time to unblock production build.
- Fashion-era products keep their original category IDs but display under new agro category names; new agro uploads land correctly.
- Changes validated via type-check + production build (both passing for i18n conversion and nav work).
- Watch for accidentally dropped state (e.g. `listening`) during refactors; null-checks needed when wiring attributes.

## Open questions & assumptions

- Whether old fashion products should be cleaned up/removed once agro uploads replace them.
- Whether attributes need filtering/search or per-language values is undecided.
- Exact policy/info page contents (return, policies) may need confirmation.