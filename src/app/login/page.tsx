"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (isSignUp) {
        // Sign up
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/dashboard`,
          },
        });

        if (signUpError) throw signUpError;

        if (data.user) {
          setMessage(
            "Check your email to confirm your account before signing in."
          );
          setEmail("");
          setPassword("");
        }
      } else {
        // Sign in
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) throw signInError;

        if (data.user) {
          // 1. Sync the session cookie with the server first
          router.refresh();
          
          // 2. Tiny delay to ensure Middleware sees the cookie
          setTimeout(() => {
            router.push("/dashboard");
          }, 100);
        }
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      {/* Top navigation */}
      <header className="absolute top-0 left-0 right-0 border-b border-white/10 bg-slate-950/60 backdrop-blur z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-rose-500 to-orange-400 text-xs font-semibold tracking-tight">
              PB
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight">
                Personal Brand Studio
              </span>
              <span className="text-xs text-slate-400">
                Coaching with Om Prabhu
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="/" className="transition hover:text-white">
              Home
            </a>
            <a href="/login" className="font-medium text-white">
              Login
            </a>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex min-h-screen w-full items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.9)] backdrop-blur">
            {/* Header */}
            <div className="mb-8 text-center">
              <h1 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                {isSignUp ? "Create your account" : "Welcome back"}
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                {isSignUp
                  ? "Sign up to access your coaching dashboard"
                  : "Sign in to continue to your dashboard"}
              </p>
            </div>

            {/* Error/Success messages */}
            {error && (
              <div className="mb-6 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200">
                {error}
              </div>
            )}

            {message && (
              <div className="mb-6 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200">
                {message}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium uppercase tracking-[0.2em] text-slate-400 mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  className="w-full rounded-lg border border-white/15 bg-slate-900/70 px-4 py-3 text-sm text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-rose-400/70 focus:bg-slate-900 focus:ring-2 focus:ring-rose-500/40"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-medium uppercase tracking-[0.2em] text-slate-400 mb-2"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  minLength={6}
                  className="w-full rounded-lg border border-white/15 bg-slate-900/70 px-4 py-3 text-sm text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-rose-400/70 focus:bg-slate-900 focus:ring-2 focus:ring-rose-500/40"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold tracking-tight text-slate-950 shadow-lg shadow-rose-500/20 transition hover:-translate-y-0.5 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {loading
                  ? "Please wait..."
                  : isSignUp
                    ? "Create account"
                    : "Sign in"}
              </button>
            </form>

            {/* Toggle sign up/sign in */}
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError(null);
                  setMessage(null);
                }}
                className="text-xs text-slate-400 transition hover:text-slate-300"
              >
                {isSignUp
                  ? "Already have an account? Sign in"
                  : "Don't have an account? Sign up"}
              </button>
            </div>

            {/* Back to home */}
            <div className="mt-6 border-t border-white/10 pt-6 text-center">
              <a
                href="/"
                className="text-xs text-slate-400 transition hover:text-slate-300"
              >
                ← Back to home
              </a>
            </div>
          </div>

          {/* Footer note */}
          <p className="mt-6 text-center text-xs text-slate-500">
            Secure authentication powered by Supabase
          </p>
        </div>
      </main>
    </div>
  );
}
