# AgroSphere Technology — Landing Page

> _Cultivating Africa's Agricultural Future Through Technology_

A professional, responsive landing page for **AgroSphere Technology**, a Nigerian
agritech company. Built with **Next.js (App Router)**, **Tailwind CSS**, and
**Framer Motion**.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the app
# http://localhost:3000
```

Build for production:

```bash
npm run build && npm start
```

> **Note:** `npm install` and `npm run build` fetch packages from the npm
> registry, and `next/font/google` downloads the Plus Jakarta Sans + Inter fonts
> at build time. Make sure the machine has internet access on first run.

## Project Structure

```
agrosphere/
├── app/
│   ├── layout.jsx          # Fonts (Jakarta + Inter) + SEO metadata
│   ├── page.jsx            # Assembles all sections in order
│   ├── globals.css         # Tailwind + base styles, smooth scroll
│   └── components/
│       ├── Navbar.jsx          # Sticky, blur-on-scroll, mobile menu
│       ├── Hero.jsx            # Full-screen hero, animated headline
│       ├── StatsBar.jsx        # Animated counters on scroll
│       ├── Products.jsx        # SmartRUGA / AgroField / AgroChain
│       ├── WhyAgroSphere.jsx   # Split feature layout
│       ├── HowItWorks.jsx      # 3-step timeline
│       ├── LatestTrends.jsx    # Live Nigerian agri/livestock headlines
│       ├── Testimonials.jsx    # Auto-scrolling carousel
│       ├── CTABanner.jsx       # Green CTA with geometric pattern
│       └── Footer.jsx          # Links + socials + bottom bar
├── tailwind.config.js      # Brand palette + fonts + animations
├── next.config.js          # Allows images.unsplash.com
├── postcss.config.js
└── package.json
```

## Latest Trends Section

The **Latest Trends** section (`app/components/LatestTrends.jsx`) showcases real,
current headlines on Nigerian agriculture and livestock — federal livestock
policy, agritech adoption, youth funding, soil/sustainability, and export trade.

Each card is paraphrased and links out to the original source. The headlines live
in the `TRENDS` array at the top of the file — swap that array for a CMS or RSS
feed to make the section auto-update in production.

## Brand Palette

| Token        | Hex       | Use                |
| ------------ | --------- | ------------------ |
| `forest`     | `#2D6A4F` | Primary green      |
| `leaf`       | `#74C69D` | Accent green       |
| `sunset`     | `#F4A261` | Warm orange        |
| `navy`       | `#1B1B2F` | Dark sections      |
| `cream`      | `#FAFAF7` | Background         |
| `ink`        | `#1A1A2E` | Text               |

## Notes

- Images are pulled from Unsplash via `next/image`. Replace the URLs in
  `Hero.jsx`, `WhyAgroSphere.jsx`, and `layout.jsx` with your own licensed assets
  before going live.
- The "Get Started" buttons and `AgroField`/`AgroChain` links are placeholders
  (`#`). Wire them to your real routes/auth flow.
- `SmartRUGA` links to `/products/smartruga` — create that route when ready.

© 2026 AgroSphere Technology. Made with ❤️ in Nigeria.
