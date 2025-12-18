# Changelog

## [1.2.0] - 2024-12-18

### Visuelle Verbesserungen & Interaktivität

Diese Version fuegt zahlreiche Animationen und interaktive Elemente hinzu.

### Hinzugefuegt

- **Floating Icons im Hero**: Animierte Brain, Sparkles, Rocket und Cpu Icons schweben im Hintergrund
- **Animierter Counter**: Die Zahl "2.500+ Absolventen" zaehlt beim Laden hoch
- **Pulsierende CTA-Buttons**: Glow-Effekt der sanft pulsiert (animate-pulse-glow)
- **Shine-Effekt auf Buttons**: Lichtstreifen wandert ueber die Buttons (btn-shine)
- **Card-Tilt-Effekt**: Benefit-Cards heben sich beim Hover an und skalieren leicht
- **Rotating Border**: Regenbogen-Rand-Animation auf Benefit-Cards beim Hover
- **Icon-Bounce**: Icons in den Benefit-Cards huepfen beim Card-Hover
- **Testimonial-Hover**: Cards heben sich an, Sterne animieren (star-pop)
- **Gradient-Avatare**: Testimonial-Avatare haben jetzt farbige Gradient-Hintergruende
- **ArrowRight Icons**: Alle CTA-Buttons haben jetzt Pfeil-Icons
- **Verbesserter Input-Focus**: Email-Feld hat erweiterte Focus-Animationen

### Geaendert

- **Navbar CTA**: Jetzt mit Gradient-Hintergrund statt transparent
- **Alle Hover-Effekte**: Sanftere Transitions (300ms statt instant)
- **Button Scale**: Hover-Scale auf 1.05 erhoeht fuer besseres Feedback
- **Text-Beschreibungen**: Werden bei Hover etwas heller (slate-400 -> slate-300)

### CSS-Animationen (index.html)

Neue Keyframe-Animationen hinzugefuegt:
- `float`, `float-delayed`, `float-slow` - Schwebende Elemente
- `pulse-glow` - Pulsierender Leuchteffekt
- `shine` - Wandernder Lichtstreifen
- `bounce` - Huepf-Animation fuer Icons
- `fadeInUp` - Einblend-Animation von unten
- `star-pop` - Sterne-Pop-Effekt
- `rotate-border` - Rotierender Regenbogen-Rand

---

## [1.1.0] - 2024-12-18

### Conversion-Optimierung

Diese Version fokussiert sich auf die Verbesserung der Newsletter-Conversion-Rate durch mehr Call-to-Actions und bessere Mobile-UX.

### Hinzugefuegt

- **CTA im Mobile Menu**: "Kostenlos abonnieren"-Button im mobilen Hamburger-Menu
- **CTA nach Benefits Section**: Secondary Call-to-Action mit "Jetzt Insider-Zugang sichern"
- **CTA nach Testimonials**: Finaler Conversion-Punkt vor dem Footer
- **Email-Validierung**: Regex-Pruefung fuer gueltiges Email-Format vor Absenden
- **Laengere Success-Message**: 5 Sekunden statt 3 Sekunden fuer bessere Sichtbarkeit

### Geaendert

- **Hero Text Mobile-Responsive**: `text-3xl sm:text-5xl md:text-7xl` fuer bessere Darstellung auf kleinen Bildschirmen
- **Success-Button-Text**: Von "Angemeldet!" zu "Check deine E-Mail!" fuer klarere Nutzeraufforderung

### Entfernt

- **ChatAssistant-Komponente**: AI-Chat-Feature entfernt (Gemini API nicht mehr benoetigt)
- **NewsPreview-Komponente**: Live-Newsletter-Generator entfernt (Gemini API nicht mehr benoetigt)
- **geminiService.ts**: Gemini API Service entfernt
- **.env.local**: API-Key-Konfiguration nicht mehr benoetigt
- **Navigation-Link "KI-Assistant"**: Aus Desktop- und Mobile-Navigation entfernt
- **services/ Ordner**: Komplett entfernt (war nur geminiService.ts)
- **Unbenutzte Types**: NewsItem und ChatMessage aus types.ts entfernt

### Begruendung

Die AI-Features (ChatAssistant, NewsPreview) wurden entfernt, um:
1. Die Abhaengigkeit von der Gemini API zu eliminieren
2. Rein statisches Hosting zu ermoeglichen
3. Schnellere Ladezeiten zu erreichen (kein Gemini SDK mehr)

Die Conversion-Optimierungen basieren auf Best Practices:
- Mehr CTAs (3 statt 1) erhoehen die Wahrscheinlichkeit einer Anmeldung
- Mobile CTA im Menu verbessert Mobile-Conversion
- Email-Validierung reduziert ungueltige Anmeldungen

### Erwarteter Impact

- +20-30% mehr sichtbare CTAs
- Verbesserte Mobile-Conversion
- Schnellere Ladezeit
- Weniger ungueltige Email-Adressen
