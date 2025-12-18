# Tech AI Manager Insider

Eine conversion-optimierte Landing Page für den "Tech AI Manager Insider" Newsletter - speziell für technische KI-Manager.

## Features

- **Conversion-Optimierung**: Mehrere strategisch platzierte CTAs (Hero, Mobile Menu, nach Benefits, nach Testimonials)
- **Interaktive Animationen**: Floating Icons, Card-Hover-Effekte, pulsierende Buttons, animierter Subscriber-Counter
- **Webhook-Integration**: E-Mail-Adressen werden automatisch an einen konfigurierbaren Webhook gesendet
- **Responsive Design**: Mobile-first Ansatz mit optimierter Navigation
- **Moderne UI**: Glassmorphism, Gradient-Effekte, smooth Transitions

## Tech Stack

- React 19 + TypeScript
- Vite (Dev Server & Build Tool)
- Tailwind CSS (via CDN)
- Lucide React (Icons)

## Installation

**Voraussetzungen:** Node.js

```bash
# Dependencies installieren
npm install

# Development Server starten
npm run dev

# Production Build erstellen
npm run build

# Production Build lokal testen
npm run preview
```

Der Development Server läuft auf http://localhost:3000

## Projektstruktur

```
├── App.tsx                 # Hauptkomponente mit Landing Page
├── index.tsx               # React Entry Point
├── index.html              # HTML Template mit CSS-Animationen
├── types.ts                # TypeScript Interfaces
├── components/
│   └── BenefitCard.tsx     # Wiederverwendbare Benefit-Card Komponente
├── vite.config.ts          # Vite Konfiguration
└── tsconfig.json           # TypeScript Konfiguration
```

## Webhook-Konfiguration

Die E-Mail-Adressen werden an einen Webhook gesendet. Um den Webhook anzupassen, ändere die URL in `App.tsx`:

```typescript
const webhookUrl = `https://dein-webhook.com/endpoint?email=${encodeURIComponent(email)}`;
```

## Lizenz

Alle Rechte vorbehalten.
