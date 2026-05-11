# TWAKSAAR — Ayurvedic Skincare Brand Website

> "The essence of pure skin." — Rooted in Ayurveda. Made in India.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite |
| Routing | React Router DOM v6 |
| Styling | Tailwind CSS v3 |
| Fonts | Playfair Display + Nunito Sans (Google Fonts) |
| Icons | Material Symbols Outlined |

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/products` | Products Collection |
| `/products/:slug` | Product Detail |
| `/our-story` | Brand Story |
| `/ingredients` | The 12 Sacred Herbs |

## Project Structure

```
src/
├── components/
│   ├── layout/     # Header, Footer
│   ├── ui/         # Shared UI components (StarRating, Badge, Button, Icon)
│   ├── home/       # HomePage sections
│   └── products/   # ProductCard
├── pages/          # Route pages
├── lib/            # Supabase client + data helpers
└── index.css       # Global styles + CSS variables
```

## Brand Color System

All colors are defined as Tailwind utilities and CSS variables in `src/index.css`.

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | #645e4f | Main CTA, logo, headings |
| `secondary` | #6b5c45 | Hover states, accents |
| `tertiary` | #755b00 | Highlights, dosha tags |
| `surface` | #fff8f5 | Page background |
| `on-surface` | #2b1706 | Body text |

## Database

The `database/schema.sql` file contains the complete Supabase PostgreSQL schema with:
- Users with Dosha profile
- Products with Ayurvedic metadata
- 12 Sacred Ingredients table
- Orders, Reviews, Wishlists
- Dosha Quiz results
- Newsletter subscribers
- Row Level Security policies
- Auto-updating triggers

### To set up Supabase:
1. Create a project at [supabase.com](https://supabase.com)
2. Go to SQL Editor → run `database/schema.sql`
3. Copy your Project URL and Anon Key
4. Create `.env.local`:
   ```
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```
5. Install Supabase client: `npm install @supabase/supabase-js`

## Build for Production

```bash
npm run build
npm run preview
```
