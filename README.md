# Hasher Amin - Creative Developer Portfolio

[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#license)

<div align="center">

**Software Engineer · Computer Vision Researcher · Visual Designer · Executive**


*Building software that can see and designing the way it looks.*

</div>

## About the Portfolio

A cinematic, responsive portfolio for **Hasher Amin**. The site combines bold editorial typography, immersive full-screen imagery, smooth scrolling, and interactive project navigation.

## Features

- Animated hero carousel
- Smooth Lenis scrolling and anchor navigation
- Responsive desktop and mobile layouts
- Gallery transitions with reduced-motion support
- Live GitHub repository integration
- Full-screen project and contact menu
- Keyboard-accessible navigation and controls
- Custom animated gift/confetti artwork

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 18 | Component-based user interface |
| TypeScript | Typed application code |
| Vite | Fast development and production builds |
| Tailwind CSS 4 | Utility-first styling |
| Lenis | Smooth scrolling |
| GitHub API | Live project repository data |

## Project Structure

```text
├── public/
│   ├── eye.png
│   ├── gift-animation.gif
│   └── gallery/
│       ├── hood.png
│       ├── mii.png
│       └── profile.png
├── src/
│   ├── App.tsx
│   ├── data.ts
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

## Personalize the Site

Edit [src/data.ts](src/data.ts) to update:

- Name and email
- Location
- Professional roles
- GitHub username
- Pinned or featured repositories
- LinkedIn, X, and Substack links

Set `PINNED` to an array of exact repository names to feature selected projects. When it is empty, the portfolio uses the latest repositories returned by GitHub.

## Connect

- [GitHub](https://github.com/hasheramin5-cyber)
- [LinkedIn](https://www.linkedin.com/in/de-hasheramin/)
- [X](https://x.com/hasheramin_code)
- [Substack](https://substack.com/@hasheramin)
- [hasheramin.5@gmail.com](mailto:hasheramin.5@gmail.com)

## Contributing

Contributions, feature ideas, and bug reports are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |

## License

MIT License.