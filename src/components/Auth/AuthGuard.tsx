'use client';
import { useAuth } from '@/app/providers';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    console.log('AuthGuard: user =', user, 'loading =', loading);
    if (!loading && !user) {
      console.log('AuthGuard: Redirecting to sign-in');
      router.push('/auth/sign-in');
    }
  }, [user, loading, router]);

  if (loading) {
    console.log('AuthGuard: Loading...');
    return <div className="p-6">Loading...</div>;
  }
  
  if (!user) {
    console.log('AuthGuard: No user, returning null');
    return null;
  }

  console.log('AuthGuard: Rendering children for user:', user.email);
  return <>{children}</>;
} 