# reFound — Lost & Found Web Application

> A premium, hackathon-winning Lost & Found platform built with Next.js, Framer Motion, and Tailwind CSS.

## Live Demo

Deploy to Vercel in one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/refound)

---

## ✨ Features

- **Beautiful Hero Section** — Animated gradient background with floating orbs and compelling copy
- **Item Grid** — Glassmorphism cards with hover animations, category badges, and image previews
- **Report Item Form** — Full-featured modal with drag-and-drop image upload and input validation
- **Smart Filtering** — Filter by All | Lost | Found with animated tab indicators
- **Instant Search** — Real-time filtering across item name, description, and location
- **Animated Statistics** — Counters that animate on scroll showing live community data
- **QR Claim System** — Generate & download QR codes for item verification (hackathon standout feature!)
- **Dark/Light Mode** — Smooth theme toggle with CSS variable transitions
- **Skeleton Loading** — Premium shimmer loading states
- **Toast Notifications** — Animated success notifications on form submission
- **LocalStorage Persistence** — All data saved locally, no backend required
- **Fully Responsive** — Mobile-first design that looks great on all screens

---

## 🚀 Getting Started

### Install dependencies
```bash
npm install
```

### Run locally
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production
```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel

### Option 1: CLI
```bash
npm install -g vercel
vercel --prod
```

### Option 2: GitHub Integration
1. Push this project to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Click **Deploy** — no configuration needed!

---

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 14** | React framework, SSR, routing |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animations & transitions |
| **Lucide React** | Icon library |
| **QRCode.js** | QR code generation |
| **LocalStorage** | Client-side data persistence |

---

## 📁 Project Structure

```
/
├── components/
│   ├── Navbar.jsx         — Sticky nav with search, dark mode, mobile menu
│   ├── ItemCard.jsx        — Glass card with QR modal and animations
│   ├── ReportForm.jsx      — Floating modal form with image upload
│   ├── CategoryTabs.jsx    — Filter tabs + inline search bar
│   └── Stats.jsx           — Animated counter statistics section
├── pages/
│   ├── _app.jsx            — App wrapper
│   └── index.jsx           — Main page with all logic
├── styles/
│   └── globals.css         — Design tokens, glass effects, animations
├── next.config.js
├── tailwind.config.js
└── package.json
```

---

## 🎨 Design System

- **Font**: Playfair Display (headings) + DM Sans (body)
- **Colors**: Amber gold (#F59E0B), Teal (#14B8A6), Coral (#F43F5E)
- **Effects**: Glassmorphism, mesh gradients, noise texture overlay, floating orbs
- **Animations**: Spring physics, staggered reveals, counter animations, shimmer loaders

---

## 🏆 Hackathon-Winning Features

1. **QR Claim System** — Every item gets a unique QR code. Finders display it; owners scan to verify claim
2. **Animated Statistics** — Community impact dashboard with eased counter animations
3. **Drag & Drop Upload** — Image upload with preview, drag zone, and smooth transitions
4. **Glassmorphism UI** — Premium frosted glass aesthetic throughout
5. **Smart Search** — Instant multi-field filtering as you type

---

*Built for communities. Powered by kindness.*
