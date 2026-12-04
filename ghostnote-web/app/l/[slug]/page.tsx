"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { FiSend, FiAlertCircle, FiCheckCircle, FiLock } from "react-icons/fi";
import { Card, IconTile } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Alert";
import { FaGhost } from "react-icons/fa";

export default function AnonymousLinkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  const [isValidating, setIsValidating] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const validateLink = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/links/${slug}`
        );
        setIsValid(res.ok);
      } catch {
        setIsValid(false);
      } finally {
        setIsValidating(false);
      }
    };
    validateLink();
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/links/${slug}/submit`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password, message }),
        }
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to submit");
      setIsSuccess(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Failed to submit message"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 flex items-center justify-center px-4 py-10 sm:py-16">
        <div className="w-full max-w-[460px]">
          {isValidating ? (
            <div className="surface sq-xl p-6 sm:p-8" aria-busy="true" aria-label="Loading">
              <div className="flex items-center gap-4 mb-7">
                <div className="w-14 h-14 sq-md bg-[var(--color-field)] animate-pulse" />
                <div className="flex-1 flex flex-col gap-2.5">
                  <div className="h-5 w-40 rounded-full bg-[var(--color-field)] animate-pulse" />
                  <div className="h-3.5 w-48 max-w-full rounded-full bg-[var(--color-field)] animate-pulse" />
                </div>
              </div>
              <div className="h-3.5 w-24 rounded-full bg-[var(--color-field)] animate-pulse mb-2.5" />
              <div className="h-12 sq-sm bg-[var(--color-field)] animate-pulse mb-5" />
              <div className="h-3.5 w-28 rounded-full bg-[var(--color-field)] animate-pulse mb-2.5" />
              <div className="h-[180px] sq-md bg-[var(--color-field)] animate-pulse mb-5" />
              <div className="h-13 sq-md bg-[var(--color-primary-soft)] animate-pulse" />
            </div>
          ) : !isValid ? (
            <Card className="text-center animate-fade-up">
              <IconTile size="lg" tone="danger" className="mb-5">
                <FiAlertCircle />
              </IconTile>
              <h1 className="text-2xl font-extrabold text-[var(--color-foreground)] tracking-tight mb-1.5">This link is closed</h1>
              <p className="text-[15px] text-[var(--color-muted)] font-semibold">
                It has already received its message, or it never existed.
              </p>
            </Card>
          ) : isSuccess ? (
            <Card className="text-center animate-fade-up">
              <IconTile size="lg" tone="success" className="mb-5">
                <FiCheckCircle />
              </IconTile>
              <h1 className="text-2xl font-extrabold text-[var(--color-foreground)] tracking-tight mb-1.5">Message sent</h1>
              <p className="text-[15px] text-[var(--color-muted)] font-semibold">
                It was delivered anonymously. This link is now closed.
              </p>
            </Card>
          ) : (
            <Card className="animate-fade-up">
              <div className="flex items-center gap-3.5 sm:gap-4 mb-7">
                <IconTile size="lg">
                  <FaGhost />
                </IconTile>
                <div>
                  <h1 className="text-xl min-[400px]:text-2xl font-extrabold text-[var(--color-foreground)] tracking-tight">Send a message</h1>
                  <p className="text-[15px] text-[var(--color-muted)] font-semibold">Your identity stays anonymous.</p>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {error && <Alert type="error" message={error} />}
                <Input
                  label="Link password"
                  type="password"
                  autoComplete="off"
                  placeholder="Enter the password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div>
                  <Textarea
                    label="Your message"
                    placeholder="Say what you really think..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    maxLength={2000}
                    className="min-h-[180px]"
                  />
                  <div className="flex justify-between items-center gap-3 mt-2 px-1">
                    <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--color-muted)] font-bold whitespace-nowrap">
                      <FiLock className="w-3.5 h-3.5" />
                      <span>
                        Encrypted<span className="hidden min-[360px]:inline">, one message only</span>
                      </span>
                    </span>
                    <span
                      className={`text-[13px] font-extrabold tabular-nums whitespace-nowrap ${
                        message.length > 1800 ? "text-[var(--color-danger)]" : message.length > 1500 ? "text-[var(--color-primary)]" : "text-stone-400"
                      }`}
                    >
                      {message.length} / 2000
                    </span>
                  </div>
                </div>
                <Button type="submit" size="lg" isLoading={isSubmitting} className="w-full mt-1">
                  {!isSubmitting && <FiSend className="w-[18px] h-[18px]" />}
                  Send anonymously
                </Button>
              </form>
            </Card>
          )}
        </div>
      </main>

      <footer className="pb-8 flex justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 h-9 pl-1.5 pr-3.5 sq-xs bg-white border border-[var(--color-border)] text-[13px] font-bold text-stone-500 hover:text-[var(--color-foreground)] transition-colors"
        >
          <span className="w-6 h-6 sq-xs bg-[var(--color-primary)] text-white inline-flex items-center justify-center">
            <FaGhost className="w-3 h-3" />
          </span>
          Get your own GhostNote link
        </Link>
      </footer>
    </div>
  );
}
