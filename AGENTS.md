# Project Architecture Rules

- Build blog article metadata through `buildBlogHead` so canonical, social, breadcrumb, and article data stay consistent.
- Keep long-form façade editorial content in a typed browser-safe content module consumed by its dedicated route so visible FAQs and structured data share one source.
- Keep completed partition-order facts and FAQs in a browser-safe content module consumed by the dedicated editorial route so visible content and metadata remain consistent.
- Keep one-off architectural guides in dedicated blog routes using shared Layout, Button and buildBlogHead so existing site navigation and metadata remain consistent.
- Keep glass-door selection copy and FAQs in a browser-safe content module consumed by the dedicated guide and listing so editorial data has one source of truth.
- Keep supplied long-form contractor briefs as generated browser-safe content modules (structured blocks + FAQs) consumed by a dedicated blog route, so visible FAQs and FAQ schema share one source.
- Keep the broad glass-and-aluminium solutions guide in one typed content module shared by its existing article and listing; refresh the established URL rather than adding a competing broad-intent article.
- Keep the homepage as the imported scroll-driven photographic journey with scoped gold-theme styling; disable competing navigation and smooth-scroll widgets on that route, preserve reduced-motion readability, and retain the shared saved enquiry and footer links.
- Opening videos keep architecture pixel-locked to one shared still frame (only sky and lighting move) and each clip plays forward then reversed so every clip starts and ends on that frame; alternate them with incoming-only fades and no opening parallax, pause offscreen/hidden, and show the high-priority still without video downloads for reduced motion; why: any camera drift or clip mismatch reads as shaking.
- Keep the AI project advisor's service catalogue and input validation in a browser-safe module, with the gateway call in a server-only module behind a server function, so recommendations can only link to real service pages.
- Keep trade-focused interior design editorial copy and FAQs in a browser-safe content module shared by its article and listing so visible content and search metadata agree.
- Keep public enquiry inserts field-scoped and bounded by database RLS; visitors can submit quotes but cannot supply IDs/timestamps or read existing enquiries.
- Keep enquiry source validation, insert payloads and WhatsApp URL construction in one browser-safe module; reserve the handoff tab before saving and retain a visible link so blocked popups do not lose the handoff.
- Use one shared enquiry form and validated server action across contact, service and location pages so every quote is saved before WhatsApp handoff.
- Keep the supplied consent helper unchanged and coordinate optional event dispatch at the root; require explicit analytics acceptance and allowlisted event fields so private lead data never enters analytics.
- Keep company permissions in protected user_roles and fetch/update leads through authenticated server functions and RLS; sign-in alone never grants company access.
- Retire old public URLs with a server-handler 301 route file pointing at the closest current page; why: keeps visitors and search signals.
- Render the fit-out call-out once from the shared Layout, with the page rule in a browser-safe module; why: every service, location and blog page gets it server-rendered without per-page edits, and the fit-out page and homepage stay excluded.
