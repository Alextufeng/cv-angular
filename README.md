# 🎨 CV Angular - Personal Portfolio Website

A portfolio website built with Angular and an NX workspace.

## ✨ Key Features

- **📦 NX workspace** - The app and the `@cv/ui` library live in one repository
- **🧩 UI library** - Icon components are imported from `@cv/ui`
- **🎯 Modern stack** - Angular 21, TypeScript 5.9, SCSS
- **🎨 Icons** - Custom SVG sprite icons and a Lucide wrapper
- **🚀 Netlify** - Production build is published from `dist/cv/browser`

## 🏗️ Project Structure

```
cv-angular/
├── src/app/                 # Main application
│   ├── core/                # Header, footer, preloader
│   └── shared/              # Education, portfolio, skills, responsibilities
└── libs/                    # @cv/ui
    └── src/
        ├── index.ts         # Public API
        └── lib/
            ├── icon/        # SVG sprite icons
            └── lucide-icon/ # Lucide wrapper
```

`@cv/ui` is connected through the TypeScript path in `tsconfig.base.json`, which points to `libs/src/index.ts`.

## 🚀 Quick Start

```bash
npm install           # Install dependencies
npm start             # Start dev server
npm run build:prod    # Production build
```

The production build writes the site to `dist/cv/browser`.

## 📊 NX Performance

Measured with `nx build --configuration production`:

| Build  | Time    | Speed Up          |
| ------ | ------- | ----------------- |
| First  | ~5.1s   | Baseline          |
| Cached | ~0.045s | ~113x faster 🚀   |

## 🛠️ Tech Stack

Angular 21 • NX 23 • TypeScript 5.9 • SCSS • Lucide Icons • Netlify

---

**Built with ❤️ using Angular & NX**
