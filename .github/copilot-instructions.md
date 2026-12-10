# GrowSnap - Next.js Digital Business Card Platform

## Project Overview

GrowSnap is a Next.js 14 application for creating and managing NFC-enabled digital business cards. It uses Google OAuth for authentication and connects to a backend API for data persistence.

## Development Commands

```bash
# Start development server (runs on port 3001)
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Run linter
npm lint
```

## Architecture

### API Integration Pattern

The app uses a dual-API architecture:

1. **Backend API** (`https://nfcapi.smartenrolls.com/api`) - Main data source defined in `src/config/api.js`
2. **Next.js API Routes** (`app/api/`) - Handle OAuth and server-side operations

### Data Fetching

- **SWR** is used for all data fetching with custom hooks in `src/api/`
- **Authentication**: Uses `fetcher` (requires auth token) or `publicFetcher` (no auth)
- **API endpoints**: Centralized in `src/api/endpoints.js`
- **Hook pattern**:
  ```javascript
  // Import from lib/api.js (re-exports from src/api/)
  import { useGetProfileData, useUpdateProfile } from '@/lib/api';
  
  // Returns: { profileData, error, isLoading, mutate }
  const { profileData, isLoading } = useGetProfileData();
  ```

### Authentication Flow

1. **Google OAuth Flow**:
   - Client calls `startGoogleLogin()` from `src/api/auth.js`
   - Redirects to backend: `GET https://nfcapi.smartenrolls.com/api/auth/google/redirect`
   - User authenticates with Google
   - Google redirects to: `app/api/auth/google/callback` → redirects to `app/auth/google/callback`
   - Backend endpoint exchanges Google token: `POST https://nfcapi.smartenrolls.com/api/auth/google/exchange`
   - Returns `access_token` which is stored in cookies and localStorage

2. **Middleware** (`middleware.js`):
   - Checks `access_token` cookie for protected routes
   - Redirects `/p/*` to `/profile/*` (legacy URL canonicalization)
   - Blocks `/dashboard` without token
   - Redirects authenticated users away from `/signin`

3. **Token Management**:
   - Stored in cookies via `app/components/Tokensync.js`
   - Also stored in localStorage for client-side access
   - Available via `ThemeContext.js` context
   - Authorization header: `Bearer <token>`

### Profile Design System

Profile pages use theme-based styling defined in `lib/profileDesigns.js`:

- **Design IDs**: `sophia-wave`, `lucy-diamond`, `kevin-mono`, etc.
- Each design exports: colors, backgrounds, borders, rounding, accent colors
- Theme is applied dynamically based on user's aesthetic configuration
- Access via: `PROFILE_DESIGN_STYLES[designId]`

### Component Organization

```
app/
├── api/auth/          # OAuth endpoints
├── components/        # Shared modals (ecosystem nodes)
├── context/           # ThemeContext for auth state
├── dashboard/         # Protected dashboard area
│   └── components/    # Dashboard-specific components
├── profile/[id]/      # Public profile pages
├── sections/          # Landing page sections
└── Front/             # Legacy/alternate routes
```

## Key Conventions

### Import Aliases

- `@/lib/*` - Utility functions, constants, API hooks
- `@/src/api/*` - SWR hooks for API calls
- `@/src/config/*` - Configuration (API base URL)
- `@/app/components/*` - Shared UI components

### API Hook Naming

- `useGet*` - Read operations (e.g., `useGetProfileData`)
- `useUpdate*` - Update operations (e.g., `useUpdateProfile`)
- `useCreate*` - Create operations
- `useDelete*` - Delete operations

### Error Handling

API errors are normalized via `parseApiError` in `src/api/auth.js`:
- Field-level errors returned as `{ fieldName: 'error message' }`
- Generic errors as `{ form: 'error message' }`

### Environment Variables

Required:
- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `APP_URL` - Application URL (default: http://localhost:3001)
- `GEMINI_API_KEY` - For AI features (optional)

### Next.js Configuration

- **Port**: Always runs on 3001 (dev and prod)
- **Images**: Allows all HTTPS domains via `remotePatterns`
- **Strict Mode**: Enabled

### Profile Routes

- **Legacy**: `/p/[id]` → redirects to `/profile/[id]` via middleware
- **Current**: `/profile/[id]` - Public profile view
- **Data source**: Uses `useGetProfileDataById(id)` or `useGetProfileDataBySlug(slug)`

## Testing

No test suite currently configured.

## Deployment

Configured for Vercel deployment via `vercel.json`. The app uses Next.js build command and automatic framework detection.
