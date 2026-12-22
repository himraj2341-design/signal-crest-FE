# Signal Crest Media — Website (frontend phase)

Marketing site and loan application frontend for **Signal Crest Media**, a US-focused performance
marketing and consumer lead generation company.

| Route | What it is |
| --- | --- |
| `/` | Home: Hero, About, Services, Industries, Media Buying, Lead Generation, Partnerships, Contact |
| `/loan-application` | Six-step loan application with validation and a review screen (no backend yet) |
| `/privacy-policy` | Privacy Policy (draft, pending attorney review) |
| `/terms-and-conditions` | Terms & Conditions (draft, pending attorney review) |

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Lucide React.
Fonts: DM Serif Display (headings) and Manrope (body), loaded with `next/font`.

## Run it

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_API_BASE_URL
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm start
```

### Backend (signal-crest-be)

The loan form talks to the signal-crest-be backend at `NEXT_PUBLIC_API_BASE_URL` (no trailing slash):

- `GET /api/consent-language`: the consent text, shown word for word next to the Submit button.
- `POST /api/leads`: the application. The backend adds `campaignName`, `submittedAt`, `consentAt`,
  `consentLanguage`, `ipAddress` and `userAgent`, and forwards it to Freshway Media.

Notes:
- The value is inlined at build time: set it in Vercel (or your host) and **rebuild** after changing it.
  It is a public URL, never a secret. The Freshway key stays on the backend.
- The backend's `CORS_ORIGINS` must list this site's address (e.g. `https://signalcrestmedia.com`, and
  `http://localhost:3000` for local development).
- Locally the backend must not use port 3000 (Next.js uses it). For example run it on 4000 and set
  `NEXT_PUBLIC_API_BASE_URL=http://localhost:4000`.
- Without the variable the form still works up to the review screen, which says applications are not
  available yet and keeps Submit disabled.

## Structure

```
src/
  app/
    layout.tsx                 fonts, metadata, Navbar + Footer
    page.tsx                   Home
    loan-application/page.tsx  Loan application page
    globals.css                design tokens (@theme) and utilities
    icon.svg, favicon.ico, apple-icon.png
  components/
    layout/   Navbar, Footer
    home/     Hero, CrestVisual, About, Services, Industries, MediaBuying,
              LeadGeneration, Partnerships, Contact, ContactForm, SectionHeading
    loan/     LoanForm (state + navigation), FormProgress, ReviewStep, FieldGroup,
              PersonalInformation, AddressInformation, LoanInformation,
              EmploymentInformation, BankingInformation,
              SubmissionConsent (consent + acknowledgment), SubmissionOutcome, useConsentLanguage
    ui/       Logo, Button, Container, Eyebrow, Reveal, WaveLines
    ui/form/  FieldShell, TextField, TextAreaField, SelectField, ChoiceGroup, CheckboxField
  lib/
    site.ts          site name, URL, section list
    validation.ts    email / US phone / ZIP / SSN / ABA routing validators
    useToday.ts      client-only "today" for date limits
    loan/
      options.ts     select values (exact API values), US states
      steps.ts       step titles and order
      initial.ts     empty form state
      validation.ts  per-step rules
      payload.ts     form state → typed LoanApplicationPayload
    api/
      config.ts      NEXT_PUBLIC_API_BASE_URL
      leads.ts       fetchConsentLanguage(), submitLead() → typed outcome
  types/
    loan.ts          form interfaces per step, payload type
    api.ts           backend response envelope and submission outcomes
```

## Loan form data handling

- Form state lives only in React memory: nothing goes to `localStorage`, `sessionStorage`, cookies or the URL.
- SSN, routing and account numbers use masked inputs with a show/hide toggle and autocomplete off.
- The review screen shows the backend's consent text word for word, directly above a button that reads
  exactly **Submit**, with an unchecked checkbox. If the text can't be loaded, Submit stays disabled.
- `trustedFormCertificateUrl` is read from the `xxTrustedFormCertUrl` hidden input, which stays empty until
  the TrustedForm script is installed. Nothing is fabricated.
- The minimum requirements (age 18+, monthly take-home income of at least $1,000, at least 3 months
  employed) are checked on their own steps. They live in `ELIGIBILITY` in `src/lib/loan/validation.ts`
  and must match the backend's rules, which it enforces again.
- Submit sends the payload once (double clicks are ignored). Outcomes:

  | Backend answer | What the consumer sees |
  |---|---|
  | 200 accepted | Sent to `redirectUrl` (http/https only), or a "received" screen |
  | 200 declined / duplicate / unknown status | Final "no match" / "already have it" screen |
  | 400 | The step with the field opens, the server's message shows on that field |
  | 403 (`nonUsIp` / `nonResidentialIp`) | Message above the buttons: US home or mobile connections only, turn off any VPN or proxy; details kept |
  | 429, 502, 503 | Message above the buttons; details kept so they can try again later |
  | 504, lost connection, no answer after 95 s | "Still being processed" screen, **no way to resubmit** |

- After a final answer the form data is cleared from memory. Nothing is logged in the browser.

## Legal pages

- All placeholders live in `src/lib/legal.ts` (`PLACEHOLDER`). Replace them there, and turn the Freshway
  placeholders into real links once the official URLs are confirmed.
- `LEGAL_DRAFT` in the same file shows a "draft pending review" notice; set it to `false` only after approval.
- Yellow "To confirm before publication" callouts (`<Confirm>`) mark facts to verify against the real backend,
  hosting and contracts. Search for `ATTORNEY REVIEW` for provisions that need counsel's sign-off.
- The review screen of the loan form has a required, unchecked acknowledgment (text in `ACKNOWLEDGMENT_PARTS`).
  It is stored separately from the API `consent` fields and is not part of the Freshway payload.

## Before launch (needed from the client)

- Backend URL for production (`NEXT_PUBLIC_API_BASE_URL`) and this site's domain in the backend's `CORS_ORIGINS`.
- Lawyer-approved consent text in the backend's `CONSENT_LANGUAGE` (with the real brand name and partner list
  URL).
- TrustedForm account / script.
- Business contact details (email, phone, address) if they should appear on the site.
- Privacy policy and terms pages, plus any lending disclaimer for the footer.
- Production domain (`src/lib/site.ts`).
