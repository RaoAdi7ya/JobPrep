# JobPrep

[Open JobPrep](https://jobprep-two-delta.vercel.app)  ·  [![Verify](https://github.com/RaoAdi7ya/JobPrep/actions/workflows/verify.yml/badge.svg)](https://github.com/RaoAdi7ya/JobPrep/actions)

**Interview practice tailored to a job description.** Bring a résumé or describe your experience, then review technical questions, behavioral prompts, skill gaps and a study plan.

[Run locally](#run-locally) · [How it works](#how-it-works) · [Verification](#verification)

## How it works

| Step | Implementation |
| --- | --- |
| Sign in | Express verifies credentials with bcrypt and sends a short-lived JWT in an HTTP-only cookie. |
| Build a report | The API extracts text from a PDF (up to 3 MB, first 10 pages) and sends the relevant text and role description to Groq. |
| Practice | React presents the structured report. MongoDB stores reports for the signed-in user. |
| Export | The server checks report ownership and renders a tailored résumé with Puppeteer. |

Treat AI feedback as practice material. Check generated claims before using an export. **Use fictional data for demos.** Extracted text is sent to the model provider and saved with your report.

## Run locally

Use Node.js 22.13+ and MongoDB. Create `Backend/.env` with `MONGO_URI`, `JWT_SECRET`, `GROQ_API_KEY` and a local Chrome executable path in `CHROME_PATH`. Never commit credentials.

```sh
npm ci --prefix Backend
npm ci --prefix Frontend
npm start --prefix Backend
# In a second terminal
npm run dev --prefix Frontend
```

Open http://localhost:5173. The API listens on port 3000. On Vercel the UI and API share an origin. The project root contains the routing and build configuration.

## Verification

```sh
node --test Backend/test/access.test.js
npm run build --prefix Frontend
```

The regression test checks that PDF lookups include the authenticated user ID. For a manual smoke test, create a sample report, reopen it from history and verify another account cannot download it.
