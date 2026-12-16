
# Baby J Studios

**Where your software is crafted, not generated.**

Baby J Studios is an independent software development studio specializing in custom websites, web applications, and tailored software solutions.

Built around human craftsmanship, technical understanding, and maintainable software, Baby J Studios provides personalized development services to small businesses and independent professionals.

**No Black Box. No Shortcuts. No BS.**

[Visit Baby J Studios](https://babyjstudios.com)

---

## Overview

This repository contains the official Baby J Studios website, including its project portfolio, service offerings, business information, and client inquiry system.

The application uses the Next.js App Router and combines reusable UI components, custom scroll-driven animations, responsive layouts, and server-side email functionality.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Next.js 16 | Full-stack application framework |
| React 19 | User interface development |
| TypeScript 5 | Static typing |
| Tailwind CSS 4 | Styling and responsive design |
| shadcn/ui | Reusable UI components |
| Base UI | Headless UI primitives |
| Motion | Animations and interactive experiences |
| Lucide React | Iconography |
| Next Themes | Light and dark mode |
| Resend | Transactional email delivery |
| Shiki | Syntax highlighting |
| ESLint 9 | Code quality and linting |
| pnpm | Package management |
| Netlify | Hosting and deployment |

## Features

- Responsive website design
- Light and dark mode support
- Scroll-driven animations
- Interactive service presentations
- Animated skills marquee
- Project portfolio
- Client inquiry form
- Automated client email confirmations
- Internal inquiry notifications
- Reusable UI component library
- Server-side email integration

## Getting Started

### Prerequisites

- Node.js 22 or later (recommended)
- pnpm
- Git
- Resend API credentials for email functionality

### Installation

Clone the repository and navigate to the project directory.

```bash
git clone <repository-url>
cd baby-j-studios
```

Install dependencies:

```bash
pnpm install
```

### Environment Configuration

Create a `.env.local` file in the project root.

Add the variables from `.env.example` to `.env.local`, preserving any existing values. The test administrator uses the local-only password `test123` (Supabase Auth requires at least 6 characters). After starting Supabase, replace the publishable-key placeholder with the local `PUBLISHABLE_KEY` shown by `pnpm db:status`.

Never commit environment files containing credentials or other sensitive information to version control.

### Local Database (Supabase)

The database foundation uses the Supabase CLI and Docker. Docker Desktop must be running before starting the local stack. The CLI version is pinned in the project dependencies and installed with `pnpm install`.

Start PostgreSQL, Supabase Auth, the local API and Studio, then create the development administrator:

```bash
pnpm db:start
```

The local test administrator uses the email `admin@babyjstudios.test` and password `test123`. The seed script only accepts the local Supabase API at `127.0.0.1:54321`, `localhost:54321`, or `[::1]:54321`; this account and password are for local development only.

Local services:

| Service | Address |
| --- | --- |
| Supabase API and Auth | `http://127.0.0.1:54321` |
| Supabase Studio | `http://127.0.0.1:54323` |
| PostgreSQL | `postgresql://postgres:postgres@127.0.0.1:54322/postgres` |

Use the local publishable key in `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. `pnpm db:status` also displays local secret key material; keep it private and never put it (or any hosted secret key) in a browser-visible variable.

Migrations in `supabase/migrations/` define the schema. `public.profiles` references `auth.users`, enables RLS, allows an authenticated user to read only their own profile, and grants no client write access to profile roles. New public tables are not auto-exposed by the local API. Auth signup and anonymous sign-in are disabled.

Available database commands:

| Command | Description |
| --- | --- |
| `pnpm db:start` | Start the local stack and idempotently seed the test administrator |
| `pnpm db:stop` | Stop the local stack |
| `pnpm db:reset` | **Destructively** reset the local database, rerun migrations, and reseed the administrator |
| `pnpm db:seed` | Create or update the local test administrator and profile |
| `pnpm db:status` | Show local service URLs and keys |
| `pnpm db:types` | Generate `lib/database.types.ts` from the local public schema |

`pnpm db:reset` explicitly targets the local database and skips automatic SQL seeding; the administrator seed script independently verifies the local API address before using the local secret key. These development records are not included in migrations or remote database pushes.

### Local Development

Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Generate a production build |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint |
| `pnpm db:start` | Start local Supabase and seed the test administrator |
| `pnpm db:stop` | Stop local Supabase |
| `pnpm db:reset` | Reset local database, migrations, and seed data |
| `pnpm db:seed` | Seed the local test administrator |
| `pnpm db:status` | Show local Supabase status |
| `pnpm db:types` | Generate local TypeScript database types |

## Project Structure

```text
baby-j-studios/
├── app/
│   ├── _data/
│   │   └── projects.json
│   ├── about/
│   │   └── page.tsx
│   ├── api/
│   │   └── contact/
│   ├── contact/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── contactUs/
│   │   └── form.tsx
│   ├── projects/
│   │   ├── pill.tsx
│   │   └── projectsCard.tsx
│   ├── ui/
│   ├── utils/
│   │   ├── BabyJCredits.tsx
│   │   ├── ScrollScene.tsx
│   │   ├── SkillsMarquee.css
│   │   ├── SkillsMarquee.tsx
│   │   └── serviceStack.tsx
│   ├── site-header.tsx
│   └── theme-toggle.tsx
├── hooks/
│   ├── use-highlighted-code.ts
│   └── use-mobile.ts
├── lib/
│   ├── highlighter.tsx
│   ├── resend.ts
│   └── utils.ts
├── public/
│   └── images/
├── AGENTS.md
├── components.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── tsconfig.json
```

### Directory Responsibilities

| Directory | Responsibility |
| --- | --- |
| `app/` | Application routes, layouts, global styling, and API endpoints |
| `app/_data/` | Static project portfolio data |
| `app/api/` | Server-side API functionality |
| `components/contactUs/` | Client inquiry form components |
| `components/projects/` | Portfolio cards and technology pills |
| `components/ui/` | Shared UI component library |
| `components/utils/` | Custom animations and presentation components |
| `hooks/` | Reusable React hooks |
| `lib/` | Service integrations and shared utilities |
| `public/images/` | Branding, photography, and visual assets |

## Application Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage and introduction to Baby J Studios |
| `/about` | Studio information, services, and development philosophy |
| `/projects` | Project portfolio |
| `/contact` | Client inquiry page |
| `/api/contact` | Server-side contact form processing |

## Custom Components

### ScrollScene

Reusable component for scroll-driven visual transitions and content presentation.

### SkillsMarquee

Animated presentation of technical skills and technologies, with dedicated component styling.

### ServiceStack

Interactive presentation of the studio's service offerings.

### BabyJCredits

A custom credits-style presentation introducing Baby J Studios and its honorary CEO.

### Project Components

Reusable portfolio cards and technology pills used to present projects and their associated technologies.

## Project Portfolio

Portfolio data is maintained in:

```text
app/_data/projects.json
```

Project presentation is handled by components within:

```text
components/projects/
```

This separation allows portfolio content to be maintained independently of its presentation.

## Styling and Branding

The application uses Tailwind CSS 4, shared UI components, and custom global styles.

Global styling is maintained in:

```text
app/globals.css
```

Branding and visual assets are stored in:

```text
public/images/
```

The website supports both light and dark themes through Next Themes.

Original branding assets include:

- Baby J Studios logo
- Custom studio typography
- Light and dark welcome graphics
- Photography of Jimin, the honorary CEO

## Email Integration

Baby J Studios uses Resend for transactional email delivery.

The contact system consists of:

- Client inquiry form
- Server-side contact API
- Resend service integration
- Automated client confirmation emails
- Internal inquiry notifications

The relevant application directories and files are:

```text
components/contactUs/form.tsx
app/api/contact/
lib/resend.ts
```

Email credentials must remain server-side and must not be exposed to the client.

## Development Philosophy

Baby J Studios believes that quality software begins with understanding the code being written.

Our engineering principles include:

- Human-led software development
- Thoughtful and maintainable architecture
- Reusable and modular components
- Clear technical documentation
- Accessibility-conscious development
- Responsive and intuitive user experiences
- Responsible use of AI-assisted development tools
- Human review and accountability for production code

AI is a development tool, not a substitute for engineering knowledge, critical thinking, or craftsmanship.

Developers should understand the code they introduce and be able to explain its purpose, behavior, and architectural decisions.

## Code Quality

Before submitting changes:

- Run ESLint.
- Verify that the production build succeeds.
- Test affected functionality.
- Verify responsive layouts.
- Verify light and dark mode compatibility.
- Consider accessibility and reduced-motion preferences.
- Review changes for unnecessary complexity.
- Ensure credentials and sensitive information are not exposed.

```bash
pnpm lint
pnpm build
```

## Deployment

The official Baby J Studios website is hosted on Netlify.

Production environment variables should be configured securely through the hosting platform.

Production builds can be verified locally using:

```bash
pnpm build
pnpm start
```

## Professional Collaborations

Baby J Studios welcomes opportunities for:

- Project-based collaborations
- Reciprocal referrals
- White-label software development
- Independent development partnerships
- UI/UX design partnerships
- Business development partnerships

The studio focuses on building relationships with US-based independent professionals who share its commitment to thoughtful, human-led work.

For business inquiries:

- Website: https://babyjstudios.com
- Email: alex@babyjstudios.com

## Meet the Team

### Alex — Founder & Software Developer

Responsible for software engineering, application architecture, development, and business operations.

### Jimin — Honorary CEO

Responsible for:

- Executive supervision
- Employee morale
- Quality assurance naps
- Unauthorized keyboard inspections
- Enforcing mandatory petting breaks

Compensation is provided in kibble and affection.

---

**Baby J Studios**

Custom software. Built by humans, for humans.
