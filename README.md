# BugWise

BugWise is an AI-assisted bug tracking app built with Next.js, Clerk, MongoDB, and Tailwind CSS. It helps teams report issues, detect duplicates, organize bug status, and generate fix suggestions from the bug context.

## Highlights

- Secure authentication with Clerk
- Protected dashboard and per-user bug ownership
- Bug reporting flow with title, description, priority, and error message
- AI-generated suggestions for likely cause and possible fix
- Duplicate detection using TF-IDF similarity scoring
- Bug status management and personal bug history
- Personal access tokens for VS Code extension users
- CSV export support for bug records
- Standalone VS Code extension package for editor-based bug submission
- Responsive UI with modern landing, dashboard, loading, and toast states

## Tech Stack

- Next.js 15 App Router
- React 19
- Clerk
- MongoDB with Mongoose
- Tailwind CSS
- Sonner
- Framer Motion
- OpenAI SDK with rule-based fallback logic

## Core Features

### Authentication

Users can sign up, sign in, and access protected routes through Clerk. Authenticated users are redirected into the main dashboard, while unauthenticated users are routed to the auth pages.

### Bug Reporting

Each bug report can include:

- Title
- Description
- Error message
- Priority

When a report is submitted, the app stores it against the current user and runs duplicate detection plus AI enrichment.

### Duplicate Detection

BugWise compares incoming reports against existing bugs using TF-IDF similarity. If a close match is found, the app flags the report as a possible duplicate and stores the score.

### AI Suggestions

The app can generate debugging guidance such as:

- Likely root cause
- Suggested fix
- Severity hints
- Triage direction

If `OPENAI_API_KEY` is not configured, the app falls back to built-in rule-based suggestions.

### Dashboard Experience

Authenticated users can:

- View bug metrics
- Browse their submitted bugs
- Inspect recent suggestions
- Update bug status
- Export records
- Create and revoke personal extension tokens from `/settings`

## Project Structure

```text
app/         App Router pages, layouts, loading states, and API routes
components/  Reusable UI and client-side components
lib/         Shared server utilities such as MongoDB connection helpers
models/      Mongoose schemas
services/    AI logic, duplicate detection, and text analysis helpers
utils/       Small utility helpers
public/      Static assets
```

## Environment Variables

Create a `.env.local` file in the project root and add:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key_optional
BUGWISE_EXTENSION_API_KEY=your_extension_shared_secret_optional
BUGWISE_EXTENSION_USER_ID=extension-user_optional
BUGWISE_EXTENSION_REPORTER_NAME=VS_Code_Extension_optional
BUGWISE_EXTENSION_REPORTER_EMAIL=extension@bugwise.local_optional
OPEN_API_KEY=key
```

Notes:

- `MONGODB_URI` is required.
- Clerk keys are required for authentication.
- `OPENAI_API_KEY` is optional.
- For normal/public extension usage, users should create personal access tokens inside the app under `/settings`.
- `BUGWISE_EXTENSION_API_KEY` is only needed for the legacy shared-secret extension mode.
- The other `BUGWISE_EXTENSION_*` values are optional defaults for legacy shared-secret extension reports.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Add the required values to `.env.local`.

### 3. Start the development server

```bash
npm run dev
```

### 4. Open the app

Visit `http://localhost:3000`.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Main Routes

- `/`
- `/sign-in`
- `/sign-up`
- `/dashboard`
- `/report-bug`
- `/my-bugs`
- `/settings`
- `/api/bugs`
- `/api/bugs/[id]`
- `/api/bugs/export`
- `/api/extension/bugs`
- `/api/extension/tokens`
- `/api/extension/tokens/[id]`

## Production Check

Run the following before deployment:

```bash
npm run lint
npm run build
```

## Why This Project

BugWise is designed to make bug reporting faster and triage more consistent. Instead of storing raw issue data only, it adds duplicate awareness and AI-assisted guidance so teams can move from report to action more quickly.

## VS Code Extension

A standalone VS Code extension package is included in [vscode-extension/bugwise-vscode](/d:/ai-bug-tracker/ai-bug-tracker/ai-bug-tracker/vscode-extension/bugwise-vscode).

It talks to the deployed app through `POST /api/extension/bugs` and `GET /api/extension/bugs`.

Recommended setup:

1. Sign in to BugWise
2. Open `/settings`
3. Create a personal access token under `Extension Tokens`
4. Install the VS Code extension from the packaged `.vsix` or the extension folder
5. Run `BugWise: Configure Connection`
6. Enter:
   - your deployed BugWise URL
   - your personal access token

Legacy shared-secret mode using `BUGWISE_EXTENSION_API_KEY` is still supported for private testing, but personal tokens are the recommended setup before sharing the extension with other users.


