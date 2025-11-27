"use client";

import { SidebarProvider } from "@/components/Layouts/sidebar/sidebar-context";
import { ThemeProvider } from "next-themes";
import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { testSupabaseConnection, testProfileAccess, testBasicConnection, testSimpleConnection } from "@/lib/test-supabase";
import { fixRLSIssues } from "@/lib/fix-rls";

export const AuthContext = createContext<any>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
        if (user) {
          console.log('User authenticated:', user.email);
          
          // Try to fix RLS issues first
          await fixRLSIssues();
          
          // Test simple Supabase connection first
          const simpleConnectionOk = await testSimpleConnection();
          console.log('Simple Supabase connection test:', simpleConnectionOk);
          
          if (simpleConnectionOk) {
            // Test profile access
            const profileTest = await testProfileAccess(user.id);
            console.log('Profile access test:', profileTest);
            
            if (profileTest.success) {
              setProfile(profileTest.data);
            } else {
              // Use default profile if access fails
              const defaultProfile = {
                id: user.id,
                email: user.email,
                full_name: user.email || 'User',
                avatar_url: null,
                photo_url: null,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
              };
              console.log('Using default profile due to access failure');
              setProfile(defaultProfile);
            }
          } else {
            // Use default profile if connection fails
            const defaultProfile = {
              id: user.id,
              email: user.email,
              full_name: user.email || 'User',
              avatar_url: null,
              photo_url: null,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            };
            console.log('Using default profile due to connection failure');
            setProfile(defaultProfile);
          }
        } else {
          setProfile(null);
        }
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };
    getUser();
    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      getUser();
    });
    return () => {
      listener?.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider 
      defaultTheme="light" 
      attribute="class" 
      enableSystem={false}
      disableTransitionOnChange
      storageKey="theme"
    >
      <SidebarProvider>
        <AuthProvider>{children}</AuthProvider>
      </SidebarProvider>
    </ThemeProvider>
  );
}
