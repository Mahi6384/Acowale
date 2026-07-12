## Question 1 - Why did you choose this technology stack?

I chose React + Vite + TypeScript for the frontend because it allows for a component-based architecture, fast development with hot reloading, and type safety across the application. For the backend, I selected Node + Express + TypeScript to maintain consistency in language across the stack, enabling easier collaboration and understanding of the codebase. This stack also allows for a clear separation of concerns between the frontend and backend, making it easier to manage and scale the application in the future.

## Question 2 - Why did you choose this database?

I chose PostgreSQL on Neon for the database because it is a relational database that fits well with the structured and uniform nature of the feedback data. The aggregation-heavy dashboard, which requires grouping by category, is a textbook use case for a relational database. Neon provides scale-to-zero capabilities.

## Question 3 - Why did you structure your application this way?

I structured the application as a monorepo with separate frontend and backend apps to ensure that the entire solution can be reproduced from a single git clone, as required by the brief. The backend follows a layered architecture with routes, controllers, and Prisma as the data layer.

The frontend is built with controlled components and validation on both the client and server sides to ensure data integrity and a smooth user experience. I used Tailwind CSS that allows for rapid styling and a consistent design system without the overhead of managing separate stylesheets.

## Question 4 - What trade-offs did you make due to time constraints?

No auth yet on admin or feedback endpoints, so the dashboard data is currently reachable by anyone who has the API URL — that's the next thing I'm building, not a design choice I'm defending. I also dropped a submissions-over-time chart from the dashboard: the reference design showed one, but I only had point-in-time data (no daily snapshots being recorded), so a fake chart would have been decoration, not information. On the frontend specifically, I also kept the loading states as plain "Loading…" text rather than skeleton placeholders and skipped a client-side data-caching layer — both fine at this scope, but the first polish I'd add for a production feel.

## Question 5 - What would you improve if you had one more week?

First and most priority, I would implement auth on the dashboard routes, Next I would add a handful of unit tests around the zod validators. Next and very important, I would add a submissions-over-time chart to the dashboard, which would require recording daily snapshots of the feedback data. Finally, I would add a few more analytics charts to the dashboard, such as a breakdown of feedback by category and a trend chart showing how feedback has changed over time.

## Question 6 - What was the most difficult technical challenge you faced?

Not algorithmic — it was staying disciplined about scope during the dashboard redesign. I was given a reference screenshot with a full admin-console feature set (profile/avatar, live trend chart, more nav items) and had to keep deciding what to leave out because it wasn't backed by anything we'd actually built (no auth yet, so no profile; no time-series data, so no trend chart).

## Question 7 - Which AI tools did you use?

I used Claude Code (Anthropic) conversationally throughout — as a teaching/pairing tool for the backend and early frontend phases, and as a direct implementation collaborator during the UI redesign and this documentation pass.

## Question 8 - Share one instance where AI helped you.

While building the admin dashboard, the layout broke on smaller screens — the four stat cards, the header's title/controls row, and the sidebar didn't reflow for mobile. Claude pointed me at Tailwind's mobile-first responsive prefixes, so I set the stat grid to `grid-cols-2 lg:grid-cols-4`, made the shell stack with `flex-col md:flex-row` (sidebar on top on mobile, beside the content on larger screens), let the header and its search/filter controls switch from stacked to a row at the `sm`/`md` breakpoints, and wrapped the feedback table in `overflow-x-auto` so it scrolls instead of overflowing on narrow screens. I could have gotten there myself, but it saved me trial-and-error and caught the breakpoints I'd have missed.

## Question 9 - Share one instance where you disagreed with AI and why.

While wiring up the frontend's API calls, Claude suggested handling errors at each call site. I pushed back and instead built the error handling into one single axios instance in lib/api.ts, so every request — submit, dashboard fetch, analytics — runs through the same error handling instead of me repeating (or forgetting) try/catch at each call. Claude's per-call version would've worked and was quicker to write, but I valued a single source of truth for how the app talks to the API over shipping the first call a few minutes sooner.

## Question 10 - What would break first if this application suddenly had 100,000 users?

The public `POST /api/feedback` endpoint — it's unauthenticated and currently has no rate limiting, so it's the easiest thing to flood, and every submission is a write to Postgres with no queue in front of it. Right behind that: the Neon free-tier connection limit, since Prisma holds a pooled connection per running instance and a burst of traffic would exhaust it faster than the scale-to-zero cold-start would ever matter.

On the frontend, there's no client-side caching layer (no SWR/React Query): the dashboard re-runs the analytics summary on every page load, and the feedback list refetches on every filter, search, and page change. With many admins using it at once, that's a lot of repeated hits to the same aggregation endpoint — that repeated load is what would degrade the dashboard first on the client side.

## Question 11 - One thing you would improve, change, or challenge about the assignment

The reference image shows a live trend chart, but nothing in the requirements or the bonus list provides the historical data to make one meaningful — unlike the profile, which the auth bonus does cover. So I'd make it explicit whether time-series/historical data is in scope, instead of leaving candidates to guess whether to fake a chart or drop it (I dropped it).
