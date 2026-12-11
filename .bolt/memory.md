# Project memory

## Product intent & audience

- Next.js (App Router) e-commerce app branded **ARSIAN SMART AGRO** (header, footer, admin panel, favicon, chat, WhatsApp messages, invoices, all language variants). Note: project summary still mentions "Falah modest apparel" — stale; live app is agro-themed and all FALAH/clothing content has been removed.
- Smart farming, poultry-rearing, and agriculture platform for Kolkata-area customers.
- Canonical category list (synced across homepage, drawer menu, admin form): Feed & Animal Fodder, Poultry Rearing, Agro Inputs, Farm Equipment, Seeds & Saplings, and more; old Abaya/Hijab/Fashion categories fully removed everywhere.
- Features: customer/admin chat ("Matiur" assistant — agro/poultry/feed answers, deployed as live edge function with WhatsApp **+91 9239030490**), WhatsApp messaging, invoice generation, admin product upload, order tracking, wallet, shipping, login, About/return/policy pages.
- Products support custom name–value attributes set at upload time; admin hint uses agro examples (Breed: Broiler/Layer/Desi, Pack Size: 1 kg/5 kg, Weight, Age, Batch). Fabric field removed.
- Localized UI in four languages: Bengali, English, Hindi, Urdu; choice persists across reload/navigation; brand/feature/category strings must stay consistent across all language files (category names have translations in all four).

## Brand personality & voice

- Agritech/professional tone; brand name uppercase "ARSIAN SMART AGRO" on branding surfaces.
- Homepage feature-card copy (4 cards) is user-specified Bengali text with matching translations: quality farm & agro products, custom pack & weight options, safe timely delivery, wholesale & farm supply.

## Visual design & UX direction

- Custom user logo in header, footer, admin panel, favicon, drawer, empty states; Lucide icons elsewhere.
- Mobile-first: fixed bottom flat bar (white, thin border) with Menu, Home, Account, Search; hidden on desktop where header menu button opens the same drawer.
- Drawer: logo + brand on top, then About, Contact (WhatsApp/phone/location), quick links, all categories (tap opens collection directly).
- Bottom bar: Account reopens "My Account / অর্ডার দেখুন" panel; Search scrolls to and focuses search input (input needs an `id`); Home shows all products and scrolls to top.
- Floating WhatsApp and chat-bot icons raised above the bottom bar to avoid overlap.
- Search placeholder is language-driven (Bengali: "পণ্য, ফিড, জাত বা প্যাক সাইজ দিয়ে খুঁজুন..."), not hardcoded English.
- Stack: Tailwind + shadcn/ui; admin product form places repeatable attribute inputs after the image section.

## Decisions, constraints & rationale

- Product attributes stored as name–value pairs inside the existing product `data` field (no new table/migration).
- Connection client initialized lazily at usage time to unblock production build.
- Chat brain is an edge function; redeploy required after changes (last deploy done and live).
- Android back button: closes the topmost open surface (product view, cart, wishlist, chat, menu) first; exit-confirm modal only triggers from home screen.
- Homepage banners had a database permission issue preventing load — fixed; banners display correctly.
- Fashion-era products keep original category IDs but display under new agro category names; new agro uploads land correctly.
- Changes validated via type-check + production build (both passing). Login, cart, orders, wallet, shipping, and admin flows intentionally untouched in recent work.
- Watch for accidentally dropped state (e.g. `listening`) during refactors; null-checks needed when wiring attributes.

## Open questions & assumptions

- Whether old fashion products should be cleaned up/removed once agro uploads replace them.
- Whether attributes need filtering/search or per-language values is undecided.
- Exact policy/info page contents (return, policies) may need confirmation.
- Project summary's "Falah apparel" description appears outdated relative to the agro rebrand; confirm intended final positioning.