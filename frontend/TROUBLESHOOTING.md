# Frontend Troubleshooting Guide

## Common Issues and Solutions

### 1. Tailwind CSS Not Working

**Problem**: Styles not applying or build errors with Tailwind
**Solution**:
```bash
# Install Tailwind CSS and dependencies
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 2. TypeScript Errors

**Problem**: Cannot find module declarations
**Solution**:
```bash
# Install missing type definitions
npm install --save-dev @types/node
npm install --save-dev @types/react @types/react-dom
```

### 3. Vite Environment Variables

**Problem**: `import.meta.env` not working
**Solution**: Create `vite-env.d.ts`:
```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_DEV_MODE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

### 4. React Query Issues

**Problem**: Old react-query version conflicts
**Solution**:
```bash
# Uninstall old react-query
npm uninstall react-query

# Install new TanStack Query
npm install @tanstack/react-query
```

### 5. Node Modules Issues

**Problem**: Dependency conflicts or corrupted modules
**Solution**:
```bash
# Clean install
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### 6. Port Already in Use

**Problem**: Port 3000 is already in use
**Solution**:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

### 7. ESLint Configuration

**Problem**: ESLint errors preventing build
**Solution**: Update `.eslintrc.json`:
```json
{
  "extends": [
    "eslint:recommended",
    "@typescript-eslint/recommended"
  ],
  "rules": {
    "@typescript-eslint/no-unused-vars": "warn",
    "@typescript-eslint/no-explicit-any": "off"
  }
}
```

### 8. PostCSS Configuration

**Problem**: Tailwind not processing correctly
**Solution**: Ensure `postcss.config.js` exists:
```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

## Quick Fixes

### Reset Everything
```bash
# Delete everything and start fresh
rm -rf node_modules package-lock.json .next dist
npm cache clean --force
npm install
npm run dev
```

### Update All Dependencies
```bash
npx npm-check-updates -u
npm install
```

### Check Node Version
```bash
node --version  # Should be 16+
npm --version   # Should be 8+
```

## Step-by-Step Recovery

1. **Stop all running processes**
   ```bash
   # Kill any running dev servers
   pkill -f "vite\|node\|npm"
   ```

2. **Clean installation**
   ```bash
   rm -rf node_modules package-lock.json
   npm cache clean --force
   ```

3. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

4. **Check configuration files**
   - Ensure `.env` exists
   - Verify `vite.config.ts`
   - Check `tailwind.config.js`
   - Validate `tsconfig.json`

5. **Start development server**
   ```bash
   npm run dev
   ```

## If Nothing Works

Try the alternative setup:
```bash
# Use yarn instead of npm
npm install -g yarn
rm -rf node_modules package-lock.json
yarn install
yarn dev
```

Or use the simplified starter:
```bash
# Create new Vite project
npm create vite@latest school-payment-frontend -- --template react-ts
cd school-payment-frontend
npm install
npm run dev
```
