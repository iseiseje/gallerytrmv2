"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        
        if (error) {
          setError("Authentication error. Please try again.");
          setLoading(false);
          return;
        }

        if (data.session) {
          // User is authenticated, redirect to dashboard
          router.push("/dashboard");
        } else {
          // No session, redirect to sign in
          router.push("/auth/sign-in");
        }
      } catch (err) {
        setError("An unexpected error occurred.");
        setLoading(false);
      }
    };

    handleAuthCallback();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4">
            <Image
              src={"/images/logo/logo.svg"}
              alt="Logo"
              width={120}
              height={24}
              className="mx-auto"
            />
          </div>
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Processing authentication...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4">
            <Image
              src={"/images/logo/logo.svg"}
              alt="Logo"
              width={120}
              height={24}
              className="mx-auto"
            />
          </div>
          <div className="text-red-600 mb-4">{error}</div>
          <button
            onClick={() => router.push("/auth/sign-in")}
            className="rounded bg-primary px-4 py-2 text-white hover:bg-opacity-90"
          >
            Back to Sign In
          </button>
        </div>
      </div>
    );
  }

  return null;
} 