# Taller Rondinara SPA

Professional single-page application for Taller Rondinara automotive service.

## Quick Start

### Development Server

**Option 1: Using the wrapper script (recommended)**
```bash
./dev.sh
```

**Option 2: Using npm with correct Node version**
```bash
node node_modules/.bin/vite
```

The app will be available at: http://localhost:5173/

### Build for Production

```bash
node node_modules/.bin/vite build
```

### Preview Production Build

```bash
node node_modules/.bin/vite preview
```

## Node Version

This project requires **Node.js v22.17.0** or higher. The `.nvmrc` file specifies the correct version.

If using nvm, run:
```bash
nvm use
```

## Convención: sin cursor de texto

El sitio no muestra el cursor de texto ni permite seleccionar texto por accidente
(tarjetas, títulos, imágenes, botones). La regla global está en `src/index.css`
(comentario «REGLA GLOBAL») y aplica también a los elementos nuevos.

- Para que un dato se pueda copiar (dirección, teléfono, email), agregar la clase
  `selectable` al elemento: se selecciona, pero conserva la flecha.
- No usar `cursor: text`, `cursor: auto`, `user-select: text|auto` ni
  `contentEditable` fuera de `src/index.css`.
- `npm run lint` ejecuta `scripts/check-css-guard.mjs`, que rechaza esos casos.

## Tech Stack

- **React** 19.2.0
- **Vite** 7.2.4
- **ESLint** for code quality

## Project Structure

```
src/
├── components/
│   ├── layout/        # Header, Footer
│   ├── sections/      # Hero, Services, Process, About, Locations, Cta
│   └── ui/           # Button, Icon, WhatsAppFloat
├── data/site.js      # Teléfonos, WhatsApp, redes, sedes y servicios
├── hooks/            # Custom React hooks
├── App.jsx           # Main application component
└── index.css         # CSS variables and global styles
```

## CSS Architecture

Uses a comprehensive CSS variable system defined in `index.css`:
- **Colors**: Brand colors, grays
- **Typography**: Font sizes (rem-based)
- **Spacing**: Six-level spacing scale
- **Effects**: Transitions, shadows, borders
- **Layout**: Header height, responsive breakpoints

All units are in **rem** for responsive scaling.

## Brand Colors

- Primary Red: `#eb2326`
- Black: `#000000`
- White: `#ffffff`
