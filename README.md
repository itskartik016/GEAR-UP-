# GEAR UP

A campus placement planner for final-year students. Balance coding practice, coursework, interviews and everyday commitments on one timetable.

## Try it
Clone this project with `git clone https://github.com/itskartik016/GEAR-UP-.git` and run `cd GEAR-UP-`. Use Node 24 and npm. Run `npm install`, then `npm run dev` and visit http://127.0.0.1:8080. Run `npm test` for the scheduling checks. Restart the dev command after source changes.

## What it does
- Generates 4–8 weeks of Java DSA, web development, CS fundamentals, aptitude, project, communication and application tasks.
- Adjusts study blocks to the role, priorities and weekday workload. Reserve a fixed slot for lunch or gym using Other.
- Pauses subjects without advancing their lessons. Tracks completion, streaks, revision reminders, mock feedback and application deadlines.
- Supports light and dark themes. Dates and times use IST.

## Architecture
React + TypeScript render the dashboard. The scheduler in src/plan.ts reserves manual tasks and divides remaining time into weighted 15-minute units. src/storage.ts selects the persistence layer at build time. The private Worker exposes GET and PUT /api/plan. D1 stores one versioned JSON document. A stale update returns HTTP 409 instead of overwriting a more recent plan.

## Free portfolio demo on GitHub Pages
The docs folder already contains the demo. Visitors get their own plan in browser local storage. Clearing site data deletes it. Avoid entering sensitive information. No sign-in or cross-device sync in the demo.

1. In Settings > Pages, select Deploy from a branch, then main and /docs.
2. After deployment, open https://itskartik016.github.io/GEAR-UP-/.
3. After UI changes, run `npm run demo` and commit the updated docs directory.

## Optional private full-stack deployment
Use a separate Cloudflare Workers deployment for personal use. This standalone edition starts with an empty database. It does not use ChatGPT sign-in or import previous records.

1. Run npm install and npm run build.
2. Run npx wrangler login and npx wrangler d1 create gear-up.
3. Copy the database ID into wrangler.jsonc in place of REPLACE_WITH_D1_ID. If Wrangler offers to edit the file automatically, keep only one DB binding. Keep your account configuration local.
4. Run npx wrangler d1 execute gear-up --remote --file=schema.sql on the new database.
5. Run npx wrangler deploy. The Worker returns 503 until you run npx wrangler secret put GEAR_UP_PASSWORD and enter a unique, long, random ASCII password at the prompt. Never commit the password.
6. Open the HTTPS Worker URL and use username owner with that password. Use only on trusted devices. Browser Basic authentication can cache credentials. This is a single-owner app with no user registration or password recovery. Use Cloudflare Access or another managed identity provider before expanding access.

Hosting limits and service terms apply. The Worker caps the plan at 1 MB. Reminders appear in the app only. The public demo and private Worker do not share data.

## Development notes
Built with AI assistance. The planner uses deterministic scheduling rules. No AI API key is required. Useful extensions include calendar export, tests for schedule conflicts across midnight and accessible drag-and-drop rescheduling.
