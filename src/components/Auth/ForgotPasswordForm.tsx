"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    
    if (!email) {
      setError("Please enter your email address");
      return;
    }

    setLoading(true);
    
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`
      });
      
      if (error) {
        setError(error.message);
      } else {
        setSuccess("Password reset link sent! Please check your email.");
        setEmail("");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-red-600 text-sm mb-2">{error}</div>}
      {success && <div className="text-green-600 text-sm mb-2">{success}</div>}
      <input
        type="email"
        placeholder="Email"
        className="w-full rounded border px-4 py-2"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        disabled={loading}
      />
      <button
        type="submit"
        className="w-full rounded bg-primary py-2 text-white font-semibold hover:bg-opacity-90 transition disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Sending..." : "Reset Password"}
      </button>
      <div className="text-center">
        <Link href="/auth/sign-in" className="text-primary hover:underline">
          Back to Sign In
        </Link>
      </div>
    </form>
  );
} 