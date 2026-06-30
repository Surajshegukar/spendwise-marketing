# 🪙 SpendWise Marketing Website

SpendWise is a premium, high-converting marketing landing page for a cutting-edge, AI-powered personal finance assistant. Built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**, it delivers a state-of-the-art visual experience featuring sleek animations, glassmorphism, responsive bento grids, and interactive simulations.

---

## ✨ Features

The landing page is composed of modular, highly polished sections designed to engage visitors and drive signups:

*   **Custom Navigation**: Responsive navigation bar with smooth scroll targets and glassmorphism.
*   **Hero Section**: Dynamic header with floating graphics, glowing radial gradients, and immediate calls-to-action.
*   **Trusted Partners Marquee**: Seamlessly moving marquee showcasing reputable brand integrations.
*   **Performance Stats**: Highlights the platform's user base growth, average savings rates, and volume of transactions analyzed.
*   **Features Bento Grid**: An interactive, responsive grid demonstrating analytics dashboard visual previews, automated budget sliders, and credit alerts.
*   **Interactive AI Advisor Simulator**: An active, typing-simulated chatbot allowing users to click preset questions and watch the AI generate rich responses.
*   **Dashboard Showcase**: High-fidelity UI mockups highlighting transaction lists, cash flow graphs, and account balances.
*   **Benefits & Value Props**: Grid of core benefits including bank-level security, instant syncing, and visual budget goals.
*   **Interactive Product Timeline**: Interactive step-by-step roadmap indicating how users integrate their accounts and build wealth.
*   **Comparison Matrix**: Clear comparison table illustrating features included in the Free vs. Pro tiers.
*   **Testimonials Grid**: Rich user reviews showing real ratings, client avatars, and savings success stories.
*   **Dynamic Pricing Panels**: Interactive Monthly/Yearly switch that updates price metrics and features for Free, Pro, and Family subscriptions.
*   **FAQ Accordion**: Custom interactive Accordion resolving common queries about security, bank linking, and AI insights.
*   **Final Call to Action**: Energetic conversion block prompting users to begin their wealth-building journey.

---

## 🛠️ Technology Stack

*   **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
*   **Library**: [React 19](https://react.dev/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with post-css configuration
*   **Animations**: [Framer Motion 12](https://www.framer.com/motion/) for fluid transitions, layout animations, and scroll-bound fades
*   **Scrolling**: [Lenis](https://lenis.darkroom.engineering/) for inertia-based smooth scrolling
*   **Icons**: [Lucide React](https://lucide.dev/) for crisp, scalable vectors
*   **Typography**: Manrope (Body) & Plus Jakarta Sans (Display) loaded via `next/font`

---

## 📁 Directory Structure

```text
spendwise-marketing/
├── public/                 # Static assets (logos, icons, and SVG shapes)
└── src/
    ├── app/                # Next.js App Router Page & Layout
    │   ├── favicon.ico
    │   ├── globals.css     # Global CSS, theme tokens, and keyframe animations
    │   ├── layout.tsx      # Font setup, Lenis provider integration, and noise overlays
    │   └── page.tsx        # Unified landing page layout composing all sections
    └── components/         # Reusable modular UI components
        ├── AIAdvisor.tsx          # Interactive conversational AI simulator
        ├── AIFeaturesList.tsx     # Specialized AI tools and algorithms list
        ├── Benefits.tsx           # Value proposition list
        ├── ComparisonTable.tsx    # Plan feature comparisons
        ├── DashboardShowcase.tsx  # High-fidelity dashboard showcase panels
        ├── FAQ.tsx                # Expandable query list
        ├── FeaturesBento.tsx      # Multi-dimensional grid with interactive savings calculator
        ├── FinalCTA.tsx           # Footer Call-To-Action component
        ├── Footer.tsx             # Marketing website footer
        ├── Hero.tsx               # Main hero section with interactive overlays
        ├── LenisProvider.tsx      # Lenis smooth scroll React wrapper
        ├── Navbar.tsx             # Fixed navigation header
        ├── Pricing.tsx            # Price cards & subscription billing toggles
        ├── Stats.tsx              # Key metrics layout
        ├── Testimonials.tsx       # User review layout
        ├── Timeline.tsx           # Step-by-step onboarding walkthrough
        └── TrustedLogos.tsx       # Infinite scrolling marquee of brand logo svgs
```

---

## 🎨 Design Tokens & Customizations

The application incorporates a custom design language defined in [src/app/globals.css](file:///d:/Personal%20Projects/spendwise-marketing/src/app/globals.css):

*   **Primary Color Palette**:
    *   `primary` (`#FFC928` / Gold) — Core highlights, primary buttons, and icons.
    *   `dark` (`#0F172A` / Slate 900) — Main background, typography headers, and dark theme panels.
    *   `secondary` (`#FFF8E6`) — Light background containers and accents.
    *   `gray-muted` (`#64748B`) — Body text and secondary indicators.
*   **Special Effects**:
    *   **Noise Overlay**: Subtle fixed grain layer giving depth to background gradients.
    *   **Glassmorphism**: Custom CSS `.glass-card` classes applying backdrop filters, transparent borders, and soft shadows.
    *   **Radial Gradients**: Dynamic blur filters creating colored floating background lights.
    *   **Marquee Animations**: Left/right infinite loops for partner integrations.

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18.x or later recommended) and **npm** (or yarn/pnpm) installed.

### Installation

1. Clone the repository and navigate into the folder:
   ```bash
   cd spendwise-marketing
   ```

2. Install all dependencies:
   ```bash
   npm install
   ```

### Running Locally

To launch the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Production Build

To compile a highly optimized production bundle:
```bash
npm run build
```

To run the production build locally:
```bash
npm run start
```

### Linting

To run ESLint and inspect potential code smells:
```bash
npm run lint
```
