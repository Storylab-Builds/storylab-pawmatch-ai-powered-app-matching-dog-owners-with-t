# PawMatch - AI-Powered Pet Sitter Matching

PawMatch uses AI-driven compatibility scoring to connect dog owners with sitters who truly understand their dog's breed, temperament, and unique needs.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Routing**: React Router DOM 6
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion 11
- **Icons**: Lucide React
- **Testing**: Vitest + Testing Library

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm test
```

## Project Structure

```
src/
├── components/         # Shared UI components (SitterCard, FilterPanel, etc.)
│   ├── ui/             # Base UI primitives (Button, Card, Badge, Input, etc.)
│   └── __tests__/      # Component tests
├── context/            # React context providers (AppContext)
├── data/               # Mock data and breed lists
├── hooks/              # Custom hooks (useSearch, useLocalStorage, useMatchScore)
│   └── __tests__/      # Hook tests
├── layouts/            # Page layout wrappers (MainLayout)
├── lib/                # Core business logic
│   ├── matchingEngine.ts   # AI matching algorithm (breed, temperament, location, home)
│   ├── utils.ts            # Utility functions (distance, formatting, etc.)
│   └── __tests__/          # Library tests
├── pages/              # Route-level page components
│   └── __tests__/      # Page tests
├── test/               # Test setup and configuration
├── types/              # TypeScript type definitions
├── App.tsx             # Root application component
└── router.tsx          # Route definitions with code splitting
```

## Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `primary` | `#14B8A6` (Teal) | Buttons, links, active states |
| `primary-50` | `#E6FAF7` | Light teal backgrounds |
| `primary-600` | `#109385` | Hover states |
| `accent` | `#FB7185` (Coral) | Badges, highlights, alerts |
| `accent-50` | `#FFF1F2` | Light coral backgrounds |
| `background` | `#FFFDFB` (Warm white) | Page background |
| `surface` | `#FFF8F3` (Cream) | Card surfaces |
| `text` | `#1E293B` (Slate 800) | Primary text |
| `text-muted` | `#64748B` (Slate 500) | Secondary text |
| `text-light` | `#94A3B8` (Slate 400) | Tertiary / placeholder text |
| `border` | `#E2E8F0` (Slate 200) | Borders and dividers |

### Typography

- **Heading font**: Fredoka (rounded, friendly)
- **Body font**: Inter (clean, readable)

### Border Radii

- Cards and modals: `rounded-3xl` (30px)
- Buttons and inputs: `rounded-2xl` (24px)
- Tags and badges: `rounded-xl` (20px)

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run all tests via Vitest |
| `npm run test:ui` | Run tests with Vitest UI dashboard |
