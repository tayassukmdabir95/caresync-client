# CareSync | Specialist booking and telehealth

CareSync lets patients compare verified specialists, choose an available time and confirm a visit through SSLCommerz sandbox checkout. Doctors manage their schedules and document visits. Administrators verify applications and monitor bookings and transactions.

[Live site](https://caresync-abir95.vercel.app/) · [Sign in](https://caresync-abir95.vercel.app/login) · [API health](https://caresync-server-znsq.onrender.com/api/health) · [Client repository](https://github.com/tayassukmdabir95/caresync-client) · [Server repository](https://github.com/tayassukmdabir95/caresync-server)

## Demo accounts

| Role | Email | Password | Where to start |
| --- | --- | --- | --- |
| Admin | `admin@caresync.com` | `Admin@1234` | [Platform overview](https://caresync-abir95.vercel.app/dashboard/admin) |
| Doctor / Operator | `operator@example.test` | `Operator@1234` | [Schedule](https://caresync-abir95.vercel.app/dashboard/operator/slots) |
| Patient | `patient@example.test` | `Patient@1234` | [Appointments](https://caresync-abir95.vercel.app/dashboard/patient/appointments) |

These shared accounts are for an educational sandbox. Use fictional records, sample documents and sandbox payments only. Do not enter personal medical information, link a personal Google account to a shared login, or reuse these passwords elsewhere.

## Explore the platform

- **Find care.** Search by name, specialty, city or keywords in a profile. Combine fee and location filters, sort results, open a clinic or specialist profile, and save specialists for later.
- **Patient dashboard.** Reserve a slot, cancel a pending booking, see status updates every ten seconds, download PDF receipts and consultation notes, and review completed paid visits.
- **Operator dashboard.** Submit credentials for review, create online or in-person slots, mark attendance, view previous visits with the same specialist, write prescriptions and keep private notes separate from patient summaries. Track earnings, appointment volume and ratings.
- **Admin dashboard.** Review license documents, approve or reject applications, manage badges, roles, account access, departments, clinics and tickets, and inspect platform revenue and payment records.
- **[AI assistant](https://caresync-abir95.vercel.app/ai-assistant).** Patients can submit a fictional concern to Gemini for an initial department suggestion. Specialist links come from the verified directory. The assistant cannot diagnose, prescribe or replace professional care.
- **Account and support.** Email and Google sign-in, profile and avatar editing, persistent light/dark mode, a contact form and ticket tracking.

## Try a complete visit

1. As the verified operator, publish a future slot using Bangladesh time.
2. In another browser profile, sign in as the patient. Find **Demo Operator** in [Find specialists](https://caresync-abir95.vercel.app/doctors), choose the slot and complete sandbox checkout.
3. Open the operator queue, mark attendance, start the consultation, add fictional notes and complete the visit. An online visit can use an external HTTPS meeting link supplied by the operator.
4. As the patient, open the appointment details, download the consultation summary and review the visit. The payment receipt is under Payment History.
5. As the admin, compare the booking and transaction records with the overview.

## Run locally

Use Node.js 24 and npm. Start the [Express API](https://github.com/tayassukmdabir95/caresync-server#run-locally) on port 5000 first.

```bash
git clone https://github.com/tayassukmdabir95/caresync-client.git
cd caresync-client
npm ci
```

Create `.env.local` in the client root with the following setting.

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Run `npm run dev` and open [localhost:3000](http://localhost:3000). Use localhost for both services. Restart the client after changing environment variables.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the JavaScript and JSX source |
| `npm run build` | Create a production build |
| `npm start` | Serve an existing production build |

## Implementation and hosting

The frontend uses Next.js App Router, React, JavaScript, Tailwind CSS v4, Radix Slot, Motion, Lucide React and Sonner. Routes live in `src/app`, reusable UI in `src/components` and session state in `src/providers`. The route proxy checks private pages on refresh. Express enforces API permissions.

Vercel builds the project with these production values.

```dotenv
NEXT_PUBLIC_API_URL=/api
API_SERVER_URL=https://caresync-server-znsq.onrender.com
```

Browser requests use the Vercel origin. Next.js forwards API requests to Render, keeping session cookies on the site domain. Check [database connectivity](https://caresync-abir95.vercel.app/api/health/db) after deployment. Set `NEXT_PUBLIC_SUPPORT_PHONE` only if an authorized public support number is available. Keep database credentials, signing secrets and provider keys on the server.

Demo listings and homepage feedback examples are fictional. Specialist profile reviews come from completed paid visits. PDF export uses built-in Latin fonts, so some non-Latin text may render incorrectly.
