# Supabase Setup

This project is configured with Supabase for authentication, database, and storage.

## Environment Variables

Make sure you have the following environment variables in your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Files Structure

- `src/lib/supabase.ts` - Client-side Supabase client with role utilities
- `src/lib/supabase-server.ts` - Server-side Supabase client for API routes and server components
- `src/middleware.ts` - Authentication middleware
- `src/hooks/useUserRole.ts` - React hook for checking user roles
- `src/components/AdminOnly.tsx` - Admin-only wrapper component

## User Roles System

The project includes a comprehensive role-based access control system:

### Roles Available:
- **`admin`** - Full access to all features
- **`user`** - Standard user access

### Admin User Credentials:
- **Email:** `admin@admin.com`
- **Password:** `admin123`

### Database Tables:
- `auth.users` - Built-in Supabase auth with role column
- `public.user_roles` - Custom roles table for extended role management

## Usage

### Client-side (React Components)

```typescript
import { supabase } from '@/lib/supabase'

// Sign in
const { error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password'
})

// Check user role
import { getCurrentUserRole } from '@/lib/supabase'
const role = await getCurrentUserRole()
```

### Using the Role Hook

```typescript
import { useUserRole } from '@/hooks/useUserRole'

function MyComponent() {
  const { role, isAdmin, isUser, loading } = useUserRole()
  
  if (loading) return <div>Loading...</div>
  
  return (
    <div>
      {isAdmin && <AdminPanel />}
      {isUser && <UserDashboard />}
    </div>
  )
}
```

### Admin-Only Components

```typescript
import AdminOnly from '@/components/AdminOnly'

function AdminPage() {
  return (
    <AdminOnly>
      <div>This content is only visible to admins</div>
    </AdminOnly>
  )
}
```

### Server-side (API Routes, Server Components)

```typescript
import { createClient } from '@/lib/supabase-server'

export async function GET() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('your_table')
    .select('*')
  
  return Response.json({ data, error })
}
```

## Authentication

The middleware automatically redirects unauthenticated users to `/auth/sign-in`. Protected routes are:

- `/dashboard`
- `/profile`
- `/settings`
- And any other routes except `/auth/*` and `/api/*`

## Role-Based Access Control

### Checking Roles in Components:
```typescript
// Using the hook
const { isAdmin, role } = useUserRole()

// Direct function call
import { isAdmin } from '@/lib/supabase'
const adminStatus = await isAdmin(userId)
```

### Admin Features:
- Access to all user data
- Manage user roles
- System administration
- Full CRUD operations on all tables

### User Features:
- Basic CRUD operations on their own data
- Limited access to system features

## Database

Make sure to set up your database tables in the Supabase dashboard. Common tables include:

- `profiles` - User profile information
- `auth.users` - Managed by Supabase Auth (includes role column)
- `user_roles` - Custom role management
- `karya` - Your existing artwork table

## Storage

The project is configured to use Supabase Storage for file uploads. Buckets include:

- `profile-photos` - User profile pictures

## Getting Started

1. Create a Supabase project at https://supabase.com
2. Copy your project URL and anon key to `.env.local`
3. Set up your database tables
4. Configure authentication providers (Google, etc.)
5. Set up storage buckets if needed
6. Use the admin credentials to test the system

## Useful Commands

```bash
# Install Supabase CLI (optional)
npm install -g supabase

# Link your project
supabase link --project-ref your-project-ref

# Generate types
supabase gen types typescript --project-id your-project-id > types/supabase.ts
``` 