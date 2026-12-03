# Report landing page (BRIA Report 2026)

Lead-capture page for the report _Brazilian Talent in Ireland_. One page per language, so campaign links (UTM) are reported per version:

| Language   | Public URL              | Route file                                    |
| ---------- | ----------------------- | --------------------------------------------- |
| English    | `/en/report-2026`       | `app/[locale]/report-2026/page.tsx`           |
| Portuguese | `/pt-BR/relatorio-2026` | same file, through a `next.config.ts` rewrite |

The pages are regular Next.js routes under `app/[locale]/report-2026`, with their own header (logo and EN | PT switch) and footer line `layout (no site Navbar or Footer: the form is the only action on the page). Copy lives in`content/{en,pt-BR}/report-page.json`(landing),`report-event-page.json`(event pages) and`report-chrome.json`(header and footer), read through`services/report.ts`. Components are `components/sections/report-*.tsx`; the form API calls and React Query hooks are in `services/api/report.ts`.

Portuguese keeps its own slugs (`relatorio-2026`, `evento`, `evento-interesse`). `next.config.ts` rewrites them to the `report-2026` routes and redirects the other locale's slug to the right one (for example `/pt-BR/report-2026` to `/pt-BR/relatorio-2026`), so the language switch works. Slugs per locale are listed in `services/report.ts`. Images live in `public/assets/report-2026/`.

The old static HTML pages and their generators (`build-landing.py`, `build-forms.py` in the BRIA report project) are retired: change copy in the JSON files above.

## How a lead is saved

```
form (React form in the page)
  └─ POST /api/report-lead            app/api/report-lead/route.ts
       Zod validation, honeypot, never trusts the browser
       └─ POST Apps Script web app     docs/report-landing-page/apps-script/Code.gs
            checks the shared secret
            appends a row to the "Leads" tab of BRIA's Google Sheet
```

When the API answers `201`, the page shows the thank-you message and downloads the report PDF in the browser through `/api/report-download` (one English file for both pages), with a link in the message in case the download is blocked. The report is not emailed.

The PDF is **not** in this repository, because the repository is public on GitHub. Its link lives in the Apps Script property `REPORT_PDF_URL` (a direct file URL or a Google Drive share link, turned into a direct download), so changing the file needs no Vercel change or deploy. `app/api/report-download/route.ts` asks the Apps Script for it (`action: "report_pdf"`, with the shared secret) only from the launch moment; before that, or if the link is missing, it sends the visitor back to the landing page.

**Launch moment: one place.** `announcementBar.startsAt` in `content/en/global.json` (keep `content/pt-BR/global.json` equal) opens the home bar, the PDF download and the landing-page form together (`libs/report-release.ts`). Now `2026-12-01T17:30:00Z` (17:30 in Ireland, GMT in December). To launch earlier or later, change it there and commit. Until then `/api/report-release` answers `{"released": false}` and the landing pages show "Coming soon" / "Em breve" instead of the form, so nobody leaves details before the report exists.

The Apps Script URL and the secret stay on the server (Vercel env vars). The browser only sees `/api/report-lead`, so nobody can write to the Sheet without going through the validation.

Columns in the Sheet: `submitted_at, name, email, organisation, profile, consent, updates, lang, utm_source, utm_medium, utm_campaign, utm_content, utm_term, landing_url, referrer, report_email`. `profile` always holds the English label, also for the Portuguese page. `report_email` stays `not_sent: no report url`, because `REPORT_URL_EN` is left empty (the email code in `Code.gs` is unused).

## Launch event pages

Two more pages (same route folder) save to the same Sheet through the same Apps Script, each in its own tab. They send no email.

| Page                                                      | Public URLs                                                                | API route             | Tab              | Columns (plus the tracking ones)                           |
| --------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------- | ---------------- | ---------------------------------------------------------- |
| RSVP (invited guests)                                     | `/en/report-2026/event`, `/pt-BR/relatorio-2026/evento`                    | `/api/event-rsvp`     | `RSVP`           | `submitted_at, name, email, institution, consent, updates` |
| Interest in attending (open community, no place promised) | `/en/report-2026/event-interest`, `/pt-BR/relatorio-2026/evento-interesse` | `/api/event-interest` | `Event interest` | `submitted_at, name, email, consent, updates`              |

Tracking columns: `lang, utm_source, utm_medium, utm_campaign, utm_content, utm_term, landing_url, referrer`. Both tabs end with `phone`: an optional field on the page (country code select + number). The routes validate it (`phoneFields`, `isValidPhone`, `withPhone` in `libs/sheet-forms.ts`) and send one `phone` value such as `+353 87 123 4567`, or an empty string. The tabs are created with their header row on the first submission; `getSheet_` also adds a missing header cell (such as `phone`) to a tab created before the column existed.

The landing page's thank-you card no longer invites people to the launch event, and the event-interest page is closed: it shows "Registrations closed" / "Inscrições encerradas" instead of the form (the `closed` entry of `interest` in `content/{en,pt-BR}/report-event-page.json`; 25 November 2026, places are full). Remove that entry to reopen the form.

### Sponsors and Supporters sections

Both event pages show a Sponsors section under the hero, and the report landing shows a Supporters section right above its footer, each with its own list. They are loaded in the browser (React Query) from `GET /api/event-sponsors?page=event` and `?page=report` (`app/api/event-sponsors/route.ts`). The route posts `{secret, action: "sponsors"}` to the same Apps Script, which reads a separate Google Sheet (tab `Sponsors`: `order, name, logo, website, event, report`, where the two checkbox columns say where each logo shows) and the logos' Drive folder, and returns each ticked row with its logo as a base64 data URI. The route keeps only the rows for the requested page, validates every item with Zod, drops anything that is not a `data:image/...` logo or an `http(s)` link, and is cached on the CDN for 10 minutes (`CDN-Cache-Control`), so the Sheet can change without a deploy. Up to six logos sit in one row; more than six scroll as a marquee (static grid under `prefers-reduced-motion`). If the route fails or the list is empty, the section stays hidden.

Extra script properties: `SPONSORS_SHEET_ID` and `SPONSORS_FOLDER_ID`. `appsscript.json` adds the `spreadsheets` scope (`SpreadsheetApp.openById` does not accept `spreadsheets.readonly`; the script only reads the sponsors Sheet) and the read-only `drive.readonly` scope; run `testSponsors` once to grant them, then publish a new version. No new Vercel env vars.

## Setup (once)

1. **Sheet.** With BRIA's Google account, create a Google Sheet (for example _BRIA Report 2026 · Leads_). Share it only with the people who need the leads: the privacy policy says only authorised BRIA team members can access it.
2. **Script.** In the Sheet: Extensions > Apps Script. Replace `Code.gs` with `apps-script/Code.gs`. In Project settings, tick _Show "appsscript.json"_ and replace it with `apps-script/appsscript.json`.
3. **Script properties** (Project settings > Script properties):

   | Property         | Value                                                                                                 |
   | ---------------- | ----------------------------------------------------------------------------------------------------- |
   | `SHARED_SECRET`  | a long random string, for example from `openssl rand -hex 32`                                         |
   | `REPORT_URL_EN`  | leave empty: the report is downloaded on the page, not emailed                                        |
   | `REPORT_URL_PT`  | leave empty                                                                                           |
   | `REPLY_TO`       | optional, the address replies and unsubscribe requests go to                                          |
   | `TEST_EMAIL`     | optional, used only by `testDoPost`                                                                   |
   | `REPORT_PDF_URL` | link to the final report PDF (Drive: _Anyone with the link: Viewer_). Run `testReportPdf` to check it |

4. **Test inside Apps Script.** Run `testDoPost` once and accept the permissions (Sheets of this file, send email as you). A row appears in the `Leads` tab.
5. **Deploy.** Deploy > New deployment > Web app. Execute as: _Me_. Who has access: _Anyone_. Copy the URL ending in `/exec`.
6. **Vercel.** Add the env vars to the project (Production and Preview), then redeploy:

   ```
   REPORT_LEADS_SCRIPT_URL=<the /exec URL>
   REPORT_LEADS_SECRET=<the same SHARED_SECRET>
   ```

After editing `Code.gs`, publish with Deploy > Manage deployments > Edit > New version. The `/exec` URL stays the same.

## Test the whole flow

```bash
curl -i -X POST http://localhost:3002/api/report-lead \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test Lead","email":"test@example.com","profile":"Other","consent":true,"updates":false,"lang":"en","utm_source":"test"}'
```

`201` means the row was saved. `400` is a validation error, `500` means the env vars are missing, `502` means the Apps Script call failed (check Executions in Apps Script).

## Before launch

- [ ] `REPORT_LEADS_SCRIPT_URL` and `REPORT_LEADS_SECRET` set on Vercel.
- [ ] Report PDF on Google Drive (_Anyone with the link: Viewer_), its link in the Apps Script property `REPORT_PDF_URL`, `testReportPdf` run, and the new `Code.gs` published (Deploy > Manage deployments > Edit > New version). The script must be the one `REPORT_LEADS_SCRIPT_URL` on Vercel points to.
- [ ] Home announcement bar: `announcementBar.startsAt` in `content/en/global.json` and `content/pt-BR/global.json` matches the launch (now `2026-12-01T17:30:00Z`). The bar turns on by itself at that moment, checked in the visitor's browser, with no redeploy. Remove `startsAt` to show it right away; `enabled: false` hides it regardless of the date.
- [ ] Share image (`og:image`, 1200×630) when there is one.

## Cookies and analytics

Google Analytics 4 (`G-MZVWM336V1`) runs on the whole site, these pages included, only after the visitor accepts the cookie banner. One script does it everywhere: `public/cookie-consent.js`, loaded by `app/[locale]/layout.tsx`.

- The banner shows until the visitor chooses. "Decline" is as prominent as "Accept", as the Irish DPC requires.
- The choice is kept in `localStorage` (`bria_consent` = `granted` or `denied`) and is shared by the site and these pages.
- Any link ending in `#cookie-settings` reopens the banner (site footer, Information column, and the footer of these pages). Declining after accepting deletes the `_ga` cookies.
- Ads signals stay off (`ad_storage`, `ad_user_data` and `ad_personalization` denied). Vercel Analytics keeps running without cookies.
- To change the measurement ID, edit `GA_ID` at the top of `public/cookie-consent.js`.
