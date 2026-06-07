# ESU Automation — Portfolio Website

Premium dark-mode portfolio for an **Automation Specialist**, built with Next.js App Router, Tailwind CSS, Framer Motion, and Lucide React.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/              # Layout, globals, home page
├── components/       # UI sections & reusable widgets
│   ├── Hero.tsx
│   ├── CoreEcosystems.tsx
│   ├── Services.tsx / ServiceTab.tsx
│   ├── Portfolio.tsx / ProjectCard.tsx
│   ├── RoiCalculator.tsx
│   ├── Contact.tsx / Footer.tsx / Navbar.tsx
│   └── DashboardPlaceholder.tsx
└── lib/data.ts       # Services, portfolio, ecosystems content
public/images/        # Drop your JPG mockups here (see README in folder)
```

## Portfolio Images

Add these files to `public/images/`:

- `crm-dashboard.jpg`
- `workflow-architecture.jpg`
- `construction-dashboard.jpg`
- `voice-ai-interface.jpg`
- `email-automation.jpg`

See `public/images/README.md` for art direction per asset.

## Customize

- **Brand / email / Calendly**: Edit `Contact.tsx`, `Footer.tsx`, `Navbar.tsx`
- **Copy & projects**: Edit `src/lib/data.ts`
- **Colors**: `tailwind.config.ts` and `globals.css`

## Build

```bash
npm run build
npm start
```
