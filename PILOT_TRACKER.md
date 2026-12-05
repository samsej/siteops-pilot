# SiteOps pilot tracker: Coat-Tech

© 2026 SamSej. Confidential. Pilot status as of 5 Dec 2026.

**What the pilot is:** a web-only portal covering Coat-Tech's top need, attendance into payroll, plus advances and the 70/30 client retention tracker. It runs with fictional demo data and has no mobile app. It is one HTML file with no server, so it can be hosted on GitHub Pages for free.

## Included in the pilot (working and tested)

| Area | What works | Who uses it |
| --- | --- | --- |
| Dashboard | On-site-today count, last month's payroll status and due date (5th), month-to-date labour cost, advances outstanding, retention held, a "needs attention" list, today's coverage by site, labour cost by cost centre | Owners, office |
| Mark attendance | Pick a date and site. Mark each worker P / H / A / L / WO with overtime hours, or "mark all present". Depute a worker from another site. Locked months cannot be edited | Owners, office, supervisor |
| Attendance register | Monthly muster grid by worker and day with totals, filtered by site; days worked at another site are flagged; CSV export | All |
| Payroll | Monthly run from attendance. Monthly and daily-wage workers, overtime at 2×, PF (employee + employer EPF/EPS, EDLI, admin) with ceiling, ESI with gross ceiling, Maharashtra PT slabs, salary-advance recovery. Approve and lock (owner unlock only), payslips, employer cost split by site and cost centre | Owners, office |
| Payroll exports | Bank transfer CSV, wage register CSV, PF & ESI summary CSV | Office |
| Advances & expenses | Issue site or salary advances; log expenses with bill reference against them; record cash returned; balance and ageing with an alert past 30 days; salary advances recovered automatically on payroll lock | All (supervisor logs expenses) |
| Client bills & retention | Bills with the verification % (default 70) and retention % (30). Steps: verified → first tranche received → compliance documents ticked → green certificate → retention due date (+30 days) → retention received | Owners, office |
| Workers, sites, cost centres | Add and edit workers (rate, pay type, Basic %, PF/ESI flags, active), sites with client and cost centre, rename the 3 cost centres | Owners, office |
| Rates & data | All statutory rates editable by owners only; activity log of every change; JSON backup and restore; reset to demo data | Owners |
| Roles | Switcher for Owner / Office / Supervisor; each sees only their modules | All |

## Usability review, 5 Dec 2026 (fixed)

| Problem found | Fix |
| --- | --- |
| No starting point for a first-time user | "Getting started" guide on the dashboard: 6 tasks that tick off as they are done; can be hidden and brought back from the menu |
| Users could assume Aditya's entries are visible to Vivek | Guide and menu both say data is saved only in this browser |
| Attendance buttons showed only codes (P/H/A/L/WO) | Full words on desktop (Present, Half day, Absent, Leave, Off); codes with a legend on phones |
| "Mark all present" overwrote people already marked absent | Now "Mark the rest present": fills only unmarked workers |
| Leaving attendance silently dropped unsaved marks | Warning before leaving or switching date/site; "unsaved changes" shown beside a sticky Save button |
| Overtime could be entered for absent workers | Overtime box enabled only for present workers |
| Bill steps all looked alike, so the next action was unclear | Done steps in green with dates, one orange "Next:" button, later steps greyed; says when documents must be ticked first |
| Payroll Draft vs Lock unexplained; "n.a." in ESI column | One-line explanation of each state; "not covered" with reason; glossary of PF, ESI, PT |
| Vague dashboard title | "Today at Coat-Tech" |

## Pending (not in the pilot)

| Item | Why it matters | Planned phase |
| --- | --- | --- |
| Real login and permissions | The role switcher is a demo, not security | Before any real data |
| Shared cloud database | Pilot data lives in one browser; backup/restore moves it | Before any real data |
| Mobile app: GPS + selfie / face check-in, offline | Proves presence at the plant gate | Phase 1 (full build) |
| Worker bank details and bank-specific upload format | Bank file currently lacks account / IFSC columns | Phase 1 |
| EPFO ECR and ESIC upload formats; UAN / IP numbers | Direct portal uploads | Phase 1 |
| PT exemptions per worker (e.g. women up to ₹25,000), leave policy and balances | Payroll accuracy | Phase 1 |
| Bill photo uploads for expenses and client evidence | Cummins-style backup photos | Phase 2–3 |
| Subcontract work orders by tonnage, sub RA bills, TDS | Labour-only subcontracting | Phase 2 |
| Asset register (grinders, sprayers, compressors) | Accountability | Phase 2 |
| Daily progress reports, BOQ, tasks, snags | Site execution | Phase 2 |
| Supplier RFQ comparison → PO → goods received | Paint purchase control | Phase 3 |
| Client portal for POC approvals | Client trust | Phase 3 |
| P&L per sq ft / per tonne and quote estimator | Margin learning loop | Phase 4 |
| Tally export, WhatsApp alerts | Integration | Phase 4 |
| Marathi / Hindi interface | Supervisor adoption | Decide with Aditya |

## Assumptions to confirm with Coat-Tech

- The 3 cost centre names are placeholders: Industrial projects, Residential projects, Head office & stores.
- PF on Basic + DA (50% of salary for monthly staff, 100% of wage for daily workers), with a ₹15,000 ceiling. A raise to ₹25,000 was reported in Sep 2026, so the CA must confirm. The "12.5%" Aditya mentioned still needs explaining.
- ESI applies when monthly gross (daily wage × 26 for daily workers) is ₹21,000 or less.
- Monthly staff are paid for present, half, leave and weekly-off days; daily workers only for days worked. Unmarked days are unpaid and flagged.
- Overtime is paid at 2× the hourly rate on an 8-hour shift and excluded from PF.

## How to review

1. Open the portal; it starts as Owner with demo data.
2. Mark attendance → today → "Mark all present" → Save.
3. Payroll → last month → open a payslip → Approve & lock → download the bank file.
4. Advances → issue an advance → log an expense against it.
5. Client bills → move a bill through verification → documents → green certificate.
6. Switch "Viewing as" to Site supervisor to see the reduced menu.
7. Rates & data → Reset to demo data to start over.
