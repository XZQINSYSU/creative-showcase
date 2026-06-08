# Creative Showcase 🎨

> All-in-one personal brand platform for creators, designers, and developers

A dynamic portfolio with Notion-style editor, blog system, booking scheduler, and analytics dashboard.

## Features

- **3 Theme Templates** — Minimal / Creative / Professional, switch instantly
- **Notion-style Editor** — Rich text project details with slash commands
- **AI Writing Assistant** — Polish descriptions and generate blog drafts
- **Blog System** — Markdown writing, auto-sync from GitHub/dev.to
- **Online Booking** — Let visitors book 1v1 consultations
- **Contact Form** — Email + Telegram notifications
- **Analytics Dashboard** — View counts, visitor sources, dwell time per project
- **Dark Mode** — System-aware + manual toggle
- **Global Search** — Search projects, blogs, and tags
- **SEO Optimized** — JSON-LD, Open Graph, auto sitemap

## Tech Stack

- **Framework:** Next.js 16 + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Editor:** Tiptap (rich text) + OpenAI API
- **Database:** Prisma + PostgreSQL
- **Auth:** NextAuth.js
- **Charts:** Recharts (analytics)
- **Animations:** Framer Motion
- **Notifications:** Nodemailer + Telegram Bot API

## Getting Started

```bash
# Clone the repo
git clone https://github.com/XZQINSYSU/creative-showcase.git
cd creative-showcase

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API keys

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page (3 theme variants)
│   ├── portfolio/            # Portfolio showcase
│   ├── blog/                 # Blog system
│   ├── booking/              # Online scheduling
│   └── dashboard/            # Creator dashboard
├── components/
│   ├── themes/               # Theme templates
│   ├── editor/               # Tiptap editor
│   ├── portfolio/            # Project cards & galleries
│   ├── booking/              # Calendar & time slots
│   ├── analytics/            # Stats & charts
│   └── ui/                   # shadcn/ui components
└── lib/
    ├── ai/                   # OpenAI integration
    ├── db/                   # Prisma client
    └── notifications/        # Email & Telegram
```

## License

MIT
