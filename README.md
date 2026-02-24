# 🚀 Modern Portfolio

A sleek, animated portfolio website built with Next.js, Framer Motion, and Tailwind CSS. Featuring a dark theme, smooth scroll animations, and a modern brutalist-inspired design.

---

## ✨ Features

- **Editorial Preloader** — Animated loading screen with progress bar
- **Page Transitions** — Brutalist wipe transitions between sections
- **Floating Navbar** — Glassmorphism bottom navigation bar
- **Scroll Animations** — Fade-in and slide-in effects on scroll (plays once)
- **Bento Grid Layout** — Modern project showcase cards
- **Stats Section** — Animated counters for projects, experience, clients
- **Skills Section** — Tech stack cards with animated progress bars
- **Experience Timeline** — Career history with hover effects
- **Contact Section** — Email CTA with social media links
- **Scroll to Top on Refresh** — Always starts from the top
- **Fully Responsive** — Mobile-first design

---

## 📋 Requirements

### System Requirements

| Requirement | Version   |
|-------------|-----------|
| Node.js     | >= 18.0.0 |
| npm         | >= 9.0.0  |

### Dependencies

| Package        | Version  | Description                    |
|----------------|----------|--------------------------------|
| Next.js        | 16.1.6   | React framework                |
| React          | 19.2.3   | UI library                     |
| React DOM      | 19.2.3   | React DOM renderer             |
| Framer Motion  | 12.34.3  | Animation library              |
| Lucide React   | 0.575.0  | Icon library                   |

### Dev Dependencies

| Package              | Version | Description               |
|----------------------|---------|---------------------------|
| TypeScript           | ^5      | Type checking             |
| Tailwind CSS         | ^4      | Utility-first CSS         |
| @tailwindcss/postcss | ^4      | PostCSS plugin            |
| ESLint               | ^9      | Code linting              |
| eslint-config-next   | 16.1.6  | Next.js ESLint config     |

---

## 🛠️ Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd modern-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

### 4. Open in browser

Visit [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
modern-portfolio/
├── app/
│   ├── globals.css      # Global styles & CSS variables
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main portfolio page
├── public/              # Static assets
├── next.config.ts       # Next.js configuration
├── tailwind.config.ts   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Project dependencies
└── README.md            # This file
```

---

## 🚀 Build & Deploy

### Build for production

```bash
npm run build
```

### Start production server

```bash
npm start
```

### Deploy on Vercel

The easiest way to deploy is via [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import the repo on Vercel
3. Deploy automatically

---

## 📝 Customization

| Item              | File              | What to change                       |
|-------------------|-------------------|--------------------------------------|
| Page title        | `app/layout.tsx`  | `metadata.title`                     |
| Hero text         | `app/page.tsx`    | Hero section heading & subtitle      |
| Projects          | `app/page.tsx`    | Bento grid cards in Work section     |
| Skills            | `app/page.tsx`    | `skills` array at top of file        |
| Experience        | `app/page.tsx`    | `experiences` array at top of file   |
| Stats             | `app/page.tsx`    | Stats grid in About section          |
| Contact info      | `app/page.tsx`    | Email, social links in Contact       |
| Colors            | `app/page.tsx`    | Accent color `#ff3333` throughout    |
| Global styles     | `app/globals.css` | CSS variables & body styles          |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
