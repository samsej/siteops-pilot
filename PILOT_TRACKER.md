# SiteOps pilot tracker: Coat-Tech

© 2026 SamSej. Confidential. Status as of 12 Dec 2026. Live at https://samsej.github.io/siteops-pilot/ (repo `samsej/siteops-pilot`).

**What the pilot is:** a web portal running on fictional demo data, saved in the user's browser. There is no server and no mobile app. Stakeholders started reviewing on 5 Dec; the modules below were added on 7 Dec while that review was under way.

## Included (working and tested)

| Area | What works | Roles | Added |
| --- | --- | --- | --- |
| Dashboard | Today's headcount, payroll status and due date, labour cost, advances, retention held. Needs-attention list covers payroll, attendance, advances, retention, reports awaiting approval, overdue snags, supplier bill mismatches, sub bills awaiting approval and lost assets. Getting-started guide. | Owner, office | 5 Dec, extended 7 Dec |
| Attendance | Daily marking by site with overtime; deputation to another site; monthly register; unsaved-change warning; locked months frozen | Owner, office, supervisor | 5 Dec |
| Payroll | Run from attendance; PF, ESI and PT; PT exemption for women up to ₹25,000; salary-advance recovery; approve and lock; payslips; cost split by site and cost centre | Owner, office | 5 Dec, PT exemption 7 Dec |
| Payroll files | Bank transfer file with account number and IFSC; EPFO ECR text file; ESIC upload file; Tally journal (XML); wage register; PF & ESI summary | Office | ECR, ESIC, Tally, bank columns 7 Dec |
| Workers | Mobile number, gender, UAN, ESIC IP number, bank account and IFSC (format-checked); paid-leave balance; "details missing" flag | Owner, office | 7 Dec |
| Payslip | UAN and leave balance shown; "Send on WhatsApp" | Owner, office | 7 Dec |
| Advances & expenses | Site and salary advances, expenses with bill photos, cash returned, ageing alerts | All (supervisor logs expenses) | Photos 7 Dec |
| Client bills & retention | 70/30 steps with a clear next action; compliance document checklist; green certificate; retention due date; photo evidence pack | Owner, office | Photos 7 Dec |
| Projects & BOQ | BOQ items per site in sq ft or tonne, with rate, paint system and progress from daily reports | Owner, office | 7 Dec |
| Daily progress | Supervisor reports quantity done per BOQ item, with notes and photos; crew count taken from attendance; office approves or sends back; warns if a quantity runs more than 10% over the BOQ | Owner, office, supervisor | 7 Dec |
| Snags | Log with photo, assign, set a fix-by date, overdue flag, close with an after-photo | Owner, office, supervisor | 7 Dec |
| Subcontractors | Labour-only work orders per tonne or sq ft, linked to a BOQ item. Monthly bill pre-filled from approved reports, less retention, TDS 194C (1% / 2%) and advance recovery; approve, mark paid | Owner, office | 7 Dec |
| Assets & tools | Register with tag and cost; issue to a person and site; return with condition; repair; report lost; full hand-over history | Owner, office, supervisor | 7 Dec |
| Paint purchasing | One list sent to several stores; side-by-side quotes with the lowest marked; PO (a reason is required if it isn't the lowest); goods received at site; 3-way match of PO, receipt and bill | Owner, office | 7 Dec |
| Profit & loss | Per site and month, or to date: work done less labour, subcontract, paint, site expenses and head-office share. Net and margin, plus net, cost and rate per sq ft or per tonne | Owner, office | 7 Dec |
| Quote estimator | Suggested rate from the actual cost per unit of past jobs at a target margin; warns when a proposed rate is below past cost and shows the expected loss | Owner, office | 7 Dec |
| Client approvals | Client contact view: progress bars, bills with photo evidence, one-click verification, acknowledgement of daily reports; no costs or wages shown | Client contact (demo role) | 7 Dec |
| Purchase orders | Two lists: POs **received** from clients (value, billed, payment received, left to bill, validity, with bills linked to the PO) and POs **issued** to suppliers or subcontractors (deliveries against each line, supplier bill check, paid). Generate a printable PO with GST and amount in words; share on WhatsApp. POs from Paint purchasing appear automatically | Owner, office | 11 Dec |
| Worker app (`checkin.html`) | Separate phone page for workers, no login: tap your name once, then three big buttons for attendance (arrived / leaving / not coming, with location and optional selfie), advance request (amount and reason buttons) and photo (problem, material, safety, work done). Marathi, Hindi and English. Shows the worker whether each request was approved. "Also send on WhatsApp" sends a structured copy, with the photo, to the supervisor | Workers, supervisors | 11 Dec |
| Worker requests (portal inbox) | Check-ins with distance from site and selfie → add to attendance (one or all); advance requests → approve as a salary advance with monthly recovery, or reject; photos → make a snag or mark noted. Share card with the app link, QR code and WhatsApp | Owner, office, supervisor | 11 Dec |
| Google Sheet master lists | [SiteOps master lists](https://docs.google.com/spreadsheets/d/1Rd5S4snWNE48rxWdK9SYVQwTKAuiLY29MqTZi56iOtw/edit) holds Workers, Sites, Clients, Suppliers and Subcontractors, with dropdowns. The portal syncs it on open and on **Sync now** (Rates & data). Matches workers by Code and sites by Site code; new rows are added, removed workers are made inactive, bad rows are skipped and listed. Bank, IFSC, UAN and ESIC stay in the portal. Owner sets the link; office can sync | Owner (link), office (sync) | 12 Dec |
| Setup | Editable statutory rates (owner only), cost centres, sites, activity log, backup and restore, reset to demo | Owner, office | 5 Dec |

## Menu (12 Dec)

Grouped by what people are trying to do; related screens share one menu item with tabs. Owner menu: 15 items (was 19).

| Group | Items (tabs) |
| --- | --- |
| Home | Dashboard · Worker requests · Client approvals (client role only) |
| Workers & pay | Attendance (Mark daily, Monthly register) · Payroll · Advances & expenses · Workers |
| Sites & projects | Projects & BOQ · Daily progress · Snags (site issues) · Assets & tools |
| Money | Client bills & POs (Bills & retention, Client POs received) · Buying & POs (Quotes & comparison, POs issued) · Subcontractors |
| Reports (owner only) | Profit & loss · Quote estimator |
| Settings | Settings & data (Rates & data, Sites & cost centres) |

## Roles and access (12 Dec)

| Can do | Owner | Office / accounts | Supervisor | Client contact |
| --- | --- | --- | --- | --- |
| Dashboard | Full business view | "Accounts desk": tasks for payroll, bills, payments, compliance | Not shown | Not shown |
| Attendance, register, worker requests | Yes | Yes | Yes | No |
| Payroll | Approve & lock, unlock | Prepare, **send to owner for approval**, download files | No | No |
| Advances | Issue; approve worker requests | Log expenses and cash returned (no new advances) | Log expenses | No |
| Workers | Everything | Add and edit details; wage rate and pay type locked | No | No |
| Client bills, client POs | Yes | Yes | No | Approves own bills |
| Supplier POs, Paint purchasing | Raise POs | Request quotes, record deliveries, enter and pay bills | No | No |
| Subcontractors | Approve bills | Prepare bills, mark paid | No | No |
| Daily progress | Approve or send back | View | Submit | Acknowledge |
| Projects & BOQ | Edit | View | No | Progress only |
| Profit & loss, quote estimator, sites & cost centres | Yes | **No** | No | No |
| Statutory rates | Edit | View | No | No |

## Pending: needs a decision or account from SamSej / Coat-Tech

| Item | What's needed | Recommendation |
| --- | --- | --- |
| Real logins and permissions | A backend | Supabase (free tier, Mumbai region): create a project and share its URL and public key |
| Shared database (everyone sees the same data) | Same backend | As above; the pilot's data model carries over |
| Worker app reaching the office from any phone | The shared database | The worker app is built; today a request reaches the portal only on the same device, plus the WhatsApp copy to the supervisor. Once the database exists, requests arrive in the portal from every phone |
| Automatic WhatsApp alerts | WhatsApp Business API account | Share buttons already work without it |
| Marathi / Hindi screens | Aditya to confirm | Start with the attendance and daily progress screens |
| GST e-invoicing | Confirm whether Coat-Tech's turnover requires it | Add once confirmed |

## Known pilot limits

- Google Sheet sync needs the sheet shared as "Anyone with the link: Viewer", so anyone holding that link can read names, roles, sites, mobile numbers and wage rates. Keep the link private; this goes away with the shared database (Supabase can sync with Sheets privately).
- Sync is one-way (sheet → portal). Edits to these lists made inside the portal are replaced at the next sync.

- Data and photos stay in the browser where they were entered; use Rates & data → backup to move data. Photos are not included in the backup.
- The role switcher is for demonstration only, not security. Do not enter real worker, bank or salary data yet.
- ECR, ESIC, bank and Tally file layouts follow the published formats as understood; check each against the portal or bank template on first real use.
- TDS 194C is deducted on every sub bill; the ₹30,000 single / ₹1,00,000 annual thresholds are not yet applied.

## Assumptions to confirm with Coat-Tech

- Purchase orders: the demo call note was unclear on direction, so both are built: POs Coat-Tech receives (from clients or main contractors) and POs it issues (to suppliers or subcontractors).
- Worker app Marathi and Hindi wording was written by Claude; Aditya should check it reads naturally for the crews (e.g. "उचल" for advance).

- The 3 cost centre names are placeholders.
- PF is on Basic + DA (50% for monthly staff, 100% of wage for daily workers) with a ₹15,000 ceiling; it may have been raised to ₹25,000 in Sep 2026, so the CA must confirm. The "12.5%" Aditya mentioned is still unexplained.
- ESI applies up to ₹21,000 gross a month (daily wage × 26 for daily workers). Overtime is paid at 2×.
- Profit per sq ft is measured on each site's main BOQ item, the one with the largest value.
- Head-office cost is shared across project sites in proportion to work done.

## How to review

1. Open the portal as Owner and follow the Getting started guide on the dashboard.
2. Daily progress → today's report → approve it → see Projects & BOQ progress move.
3. Subcontractors → monthly bill (quantity pre-filled) → approve → mark paid.
4. Paint purchasing → RFQ-002 → add a quote → raise PO → record goods received.
5. Profit & loss → pick a month → find the site making a loss.
6. Quote estimator → enter a low rate to see the below-cost warning.
7. Switch "Viewing as" to Client contact → verify a bill.
8. Rates & data → Reset to demo data to start over.
