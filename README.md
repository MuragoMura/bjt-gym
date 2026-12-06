# BJT Gym

A local-first Japanese study app for the moment when textbook Japanese meets a real workplace. Practice reading a chart under time pressure, choosing the right keigo for a customer or colleague, and interpreting business messages before committing to an answer.

- **Course player:** guided lessons, placement, checkpoints, and focused review.
- **Business practice:** alternating chart, reading, keigo, and timed drills.
- **Study system:** spaced review, a kanban timer, analytics, and JSON card import.
- **Local by default:** SQLite stores study progress on your computer. The core app does not need a login or an API key.

Start with **Course**, try the **BJT** drills, then open **Review** or **Timer**. This is an independent study project, not an official BJT/JLPT product or score predictor.

## Run locally

Use Node.js 22 or newer and npm.

1. Run `npm ci`.
2. Copy `.env.example` to `.env` (`Copy-Item .env.example .env` in PowerShell or `cp .env.example .env` on macOS/Linux).
3. Run `npm run db:setup` and `npm run db:seed`.
4. Run `npm run dev` and open <http://localhost:3000>.

The server binds to loopback. It has no multi-user authentication; do not expose it on a public host. The optional pitch coach sends the pitch text to OpenAI only if you configure an API key and submit a pitch. It is not required for the core course.

## Content and contributions

This public edition ships with a starter dataset. It does not redistribute textbook PDFs, book audio, downloaded dictionaries, or anyone’s study history. PRs for original examples, accessibility, clearer explanations, and reproducible scoring or scheduling fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for guidance.

Run `npm test`, `npm run typecheck`, and `npm run build` before submitting changes. The app uses Next.js, TypeScript, Prisma, and SQLite.

The original source and included original starter content are available under the [MIT license](LICENSE). Dependencies retain their own licenses.
