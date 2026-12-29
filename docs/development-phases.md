# Development phases

The [Phase 02 visual review](phase-02.md) includes Home, About and Contact. Later phases remain proposals.

1. **Project foundation** — Establish the source tree, neutral homepage, route map and build checks. Keep future routes inactive.
2. **Public design and accessibility** — Review the approved Stitch designs and supplied assets. Define shared styles, responsive navigation and homepage sections. Plan English and Kiswahili content, keyboard access, reduced motion and media performance before expanding to the other public pages.
3. **Data and access design** — Define PostgreSQL entities, retention rules, staff permissions and private file access. Select an authentication solution. Evaluate Neon as an optional database, plan protected storage and use isolated integration tests before connecting services.
4. **Protected administration** — Implement staff authentication, recovery and server-side authorization. Test denied access before enabling dashboard workflows. Connect public pages to published content only.
5. **Visitor workflows** — Add enquiries, vacancy applications, protected documents and newsletter delivery. Validate submissions, test consent and unsubscribe flows, and verify that public visitors need no accounts.
6. **Release readiness** — Run end-to-end, accessibility, performance and security checks. Review localization, operational monitoring and deployment configuration before deploying to Vercel.

Add focused tests alongside each implemented feature. Choose testing tools when the first testable behavior is introduced.
