# Development Guide 🛠️

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Installation
```bash
# Clone the repository
git clone https://github.com/HackWidMaddy/legacymoodlesystem.git
cd legacymoodlesystem

# Install dependencies
npm install

# Start development server
npm run dev
```

## Project Structure

```
src/
├── app/                    # Application modules
│   ├── auth.tsx           # Authentication system
│   ├── api-client.tsx     # HTTP client
│   ├── error-handler.tsx  # Error management
│   ├── performance-optimizer.tsx # Performance utilities
│   ├── session-manager.tsx # Session handling
│   ├── logging.tsx        # Logging system
│   └── data-fixtures.tsx  # Sample data
├── components/            # React components
│   └── LegacyAdminLogin.tsx
├── styles/               # Global styles
│   └── globals.css
└── pages/               # Next.js pages
    ├── _app.tsx
    ├── _document.tsx
    └── index.tsx
```

## Development Workflow

### Code Style
- Use TypeScript for type safety
- Follow ESLint rules
- Use meaningful variable names
- Add JSDoc comments for functions

### Testing
```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint

# Type checking
npm run type-check
```

### Building
```bash
# Build for production
npm run build

# Start production server
npm run start
```

## Architecture Decisions

### State Management
- Uses React hooks for local state
- Context API for global state
- No external state management library

### Styling
- Tailwind CSS for utility-first styling
- CSS modules for component-specific styles
- Responsive design principles

### Performance
- Lazy loading for non-critical components
- Caching strategies for API calls
- Bundle optimization with Next.js

## Contributing

### Branch Naming
- `feature/description` - New features
- `bugfix/description` - Bug fixes
- `hotfix/description` - Critical fixes

### Commit Messages
- Use conventional commits format
- Be descriptive and concise
- Reference issue numbers when applicable

### Pull Requests
- Include description of changes
- Add screenshots for UI changes
- Ensure all tests pass
- Request review from team members

## Environment Variables

Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_NAME=Legacy Moodle System
NODE_ENV=development
```

## Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill process on port 3000
npx kill-port 3000
```

**Module not found:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors:**
```bash
# Check TypeScript configuration
npx tsc --noEmit
```

## Performance Tips

- Use React.memo for expensive components
- Implement proper loading states
- Optimize images with Next.js Image component
- Use dynamic imports for code splitting

## Security Considerations

- Validate all user inputs
- Use HTTPS in production
- Implement proper authentication
- Sanitize data before display

---

*This guide is maintained by the development team.*
