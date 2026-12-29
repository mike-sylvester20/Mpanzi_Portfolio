# Route map

Phase 02 implements `/`, `/about` and `/contact`. All other page paths below remain reserved.
A folder becomes a page when it contains a valid `page.tsx`. A `route.ts`
defines an HTTP handler. A layout wraps child pages.

Parentheses group files without adding URL segments. The literal `admin`
folder adds the URL prefix. Keep each URL in one group only.

## Public website

Under `src/app/(website)`, the group layout provides the shared navigation and footer.
Activities, Careers and Insights use `/#activities`, `/#careers` and `/#insights` for review. The approximate map is at `/contact#location`.
Visitors will not need accounts for any public flow.

| URL | Purpose |
| --- | --- |
| `/` | Homepage |
| `/about` | Company information |
| `/activities` | Agricultural activities |
| `/activities/[slug]` | Activity details |
| `/careers` | Open vacancies |
| `/careers/[slug]` | Vacancy details |
| `/careers/[slug]/apply` | Application for that vacancy |
| `/insights` | Articles |
| `/insights/[slug]` | Article details |
| `/gallery` | Public media |
| `/contact` | Enquiries |
| `/newsletter/confirm` | Subscription confirmation |
| `/newsletter/unsubscribe` | Subscription cancellation |
| `/privacy-policy` | Privacy policy |
| `/terms` | Terms |

The bracketed folder captures one URL segment as a parameter. Use the
same detail page for every record of that kind. Adding an activity should
only require publishing a record. Subscription forms can appear within pages.

## Administrative access

`src/app/(auth)/admin` reserves `/admin/login`, `/admin/forgot-password`
and `/admin/reset-password` for staff access and recovery. These pages
will sit outside the signed-in dashboard layout.

## Dashboard

`src/app/(dashboard)/admin` will have its own layout. Route groups provide
no access control. Implement server-side authentication and permission
checks before exposing dashboard pages, data or mutations.

| URL | Purpose |
| --- | --- |
| `/admin` | Overview |
| `/admin/activities` | Activity management |
| `/admin/careers` | Vacancy publishing |
| `/admin/applications` | Review, private documents, shortlists and interviews |
| `/admin/subscribers` | Subscriber management |
| `/admin/newsletters` | Campaigns |
| `/admin/insights` | Article publishing |
| `/admin/enquiries` | Contact messages |
| `/admin/media` | Media library and gallery |
| `/admin/team` | Team profiles |
| `/admin/users` | Staff accounts |
| `/admin/settings` | Website settings |

## HTTP

`src/app/api` reserves auth, careers, applications, newsletter, contact
and webhooks. None currently accepts requests. Add a handler only for
a concrete HTTP consumer. See [architecture](architecture.md) for alternatives.
