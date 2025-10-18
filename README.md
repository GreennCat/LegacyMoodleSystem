# Legacy Moodle Admin Login System

A Next.js application that simulates a legacy Moodle admin login interface.

## Features

- Legacy Moodle-style admin login interface
- Responsive design with Tailwind CSS
- TypeScript support
- Simulated login functionality
- Hidden source references and comments

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── pages/                 # Next.js pages directory
│   ├── _app.tsx          # App component
│   ├── _document.tsx     # Document component
│   └── index.tsx         # Home page
├── src/
│   ├── components/       # React components
│   │   └── LegacyAdminLogin.tsx
│   └── styles/          # Global styles
│       └── globals.css
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- PostCSS
- Autoprefixer

## License

ISC
