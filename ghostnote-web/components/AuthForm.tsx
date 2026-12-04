"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaGhost, FaTelegramPlane } from "react-icons/fa";
import { useAuth } from "@/lib/AuthContext";
import { Navbar } from "@/components/layout/Navbar";
import { Card, IconTile } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { site } from "@/lib/site";

const copy = {
  login: {
    title: "Welcome back",
    sub: "Sign in to read your messages and create new links.",
    endpoint: "/auth/login",
    cta: "Sign in",
    switchText: "New to GhostNote?",
    switchLabel: "Create an account",
    switchHref: "/auth/register",
  },
  register: {
    title: "Create your account",
    sub: "Start receiving anonymous messages in under a minute.",
    endpoint: "/auth/register",
    cta: "Create account",
    switchText: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/auth/login",
  },
};

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const c = copy[mode];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { login, token, isLoading: isAuthLoading } = useAuth();

  useEffect(() => {
    if (!isAuthLoading && token) router.push("/dashboard");
  }, [isAuthLoading, token, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${c.endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok) throw new Error(data.error || (mode === "login" ? "Failed to sign in" : "Failed to register"));
      if (!data.token) throw new Error("No token received");
      login(data.token);
      router.push("/dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthLoading && token) return null;

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center py-10 sm:py-16 px-4">
        <div className="w-full max-w-[420px] animate-fade-up">
          <Card className="w-full">
            <div className="flex flex-col items-center text-center mb-7">
              <IconTile size="lg" className="mb-5">
                <FaGhost />
              </IconTile>
              <h1 className="text-2xl font-extrabold text-[var(--color-foreground)] tracking-tight">{c.title}</h1>
              <p className="text-[var(--color-muted)] text-[15px] font-semibold mt-1.5">{c.sub}</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && <Alert type="error" message={error} />}
              <Input
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label="Password"
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                placeholder={mode === "login" ? "Your password" : "Create a password"}
                hint={mode === "register" ? "At least 8 characters." : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={mode === "register" ? 8 : undefined}
              />
              <Button type="submit" size="lg" className="w-full mt-2" isLoading={isLoading}>
                {c.cta}
              </Button>
            </form>
          </Card>

          <p className="mt-6 text-center text-sm font-bold text-[var(--color-muted)]">
            {c.switchText}{" "}
            <Link href={c.switchHref} className="text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] underline decoration-[var(--color-primary)]/30 decoration-2 underline-offset-4">
              {c.switchLabel}
            </Link>
          </p>
          <a
            href={site.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 text-sm font-bold text-stone-400 hover:text-[var(--color-foreground)] transition-colors"
          >
            <FaTelegramPlane className="w-4 h-4 text-[#2AABEE]" />
            Or use GhostNote on Telegram
          </a>
        </div>
      </main>
    </div>
  );
}
