import Link from "next/link";
import type { ReactNode } from "react";
import { FaGithub, FaTelegramPlane, FaGhost } from "react-icons/fa";
import { FiArrowRight, FiLock, FiKey, FiLink, FiUserX, FiCode, FiSend } from "react-icons/fi";
import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/layout/Navbar";
import { site } from "@/lib/site";

const steps = [
  {
    title: "Create a link",
    body: "Generate a link from the dashboard or with /link in Telegram, and set a password for it.",
  },
  {
    title: "Share it",
    body: "Send the link and password to the person you want to hear from. They don't need an account.",
  },
  {
    title: "Read the reply",
    body: "One message comes through, then the link stops working. It shows up in your dashboard or Telegram.",
  },
];

const features: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: <FiLink />,
    title: "Single-use links",
    body: "Each link accepts exactly one message. After that it is permanently invalid.",
  },
  {
    icon: <FiKey />,
    title: "Password-gated",
    body: "Senders need the link password. Passwords are stored as bcrypt hashes.",
  },
  {
    icon: <FiLock />,
    title: "Encrypted at rest",
    body: "Messages are encrypted with AES-GCM before they reach the database.",
  },
  {
    icon: <FiUserX />,
    title: "No sender accounts",
    body: "Senders never sign up, and submissions store no IP address or identifier.",
  },
  {
    icon: <FaTelegramPlane />,
    title: "Telegram bot",
    body: "Create links and get notified when a link is opened or answered, without the web app.",
  },
  {
    icon: <FiCode />,
    title: "Open source",
    body: "Three small Cloudflare Workers you can read in an afternoon and self-host.",
  },
];

const stack = ["Cloudflare Workers", "Next.js", "Hono", "D1", "Drizzle", "KV", "Tailwind"];

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar wide />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-12 sm:pt-20 pb-16 sm:pb-24">
          <Container wide className="flex flex-col items-center text-center">
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-fade-up mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-4 py-1.5 text-sm font-semibold text-stone-600 hover:border-stone-300 hover:text-[var(--color-foreground)] transition-colors"
            >
              <FaGithub className="w-4 h-4" />
              <span>Open source<span className="hidden sm:inline">, built on Cloudflare Workers</span></span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </a>

            <h1 className="animate-fade-up animate-delay-100 text-[2.6rem] leading-[1.08] sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[var(--color-foreground)] mb-6">
              Speak freely.
              <br />
              Listen safely.
            </h1>
            <p className="animate-fade-up animate-delay-100 text-lg md:text-xl font-medium text-stone-500 mb-10 max-w-2xl leading-relaxed">
              Create single-use, password-protected links to receive anonymous
              messages. Senders don&apos;t need an account, and every message is
              encrypted at rest.
            </p>

            <div className="animate-fade-up animate-delay-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                href="/auth/register"
                className="group inline-flex items-center justify-center gap-2.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-8 py-3.5 rounded-full font-bold text-lg shadow-sm transition-colors"
              >
                Start for free
                <FiArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={site.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white border border-[var(--color-border)] hover:border-[#2AABEE] text-stone-700 px-7 py-3.5 rounded-full font-bold text-lg transition-colors"
              >
                <FaTelegramPlane className="w-5 h-5 text-[#2AABEE]" />
                Use on Telegram
              </a>
            </div>

            {/* Product preview */}
            <div className="animate-fade-up animate-delay-300 mt-14 sm:mt-20 w-full max-w-md text-left">
              <div className="rounded-3xl border border-[var(--color-border)] bg-white shadow-[0_24px_60px_-30px_rgba(74,70,65,0.35)] overflow-hidden">
                <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-4 py-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-200" />
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-200" />
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-200" />
                  <span className="ml-2 truncate rounded-full bg-stone-50 px-3 py-1 text-xs font-semibold text-stone-400">
                    ghostnote.labwork.workers.dev/l/9f3a1c7e
                  </span>
                </div>
                <div className="p-6 sm:p-7" aria-hidden="true">
                  <p className="text-xl font-extrabold text-[var(--color-foreground)]">Send a Message</p>
                  <p className="text-sm text-stone-400 font-medium mb-5">Your identity stays anonymous.</p>
                  <div className="mb-3 rounded-xl border border-[var(--color-border)] bg-stone-50/60 px-4 py-3 text-sm font-semibold tracking-[0.3em] text-stone-400">
                    ••••••••
                  </div>
                  <div className="mb-4 min-h-[96px] rounded-xl border border-[var(--color-border)] bg-stone-50/60 px-4 py-3 text-sm font-medium leading-relaxed text-stone-500">
                    Honestly, the new onboarding flow is great, but the pricing page
                    confused me. I almost didn&apos;t sign up.
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-stone-400">117 / 2000</span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-2 text-sm font-bold text-white">
                      <FiSend className="w-3.5 h-3.5" /> Submit
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* How it works */}
        <section className="py-16 sm:py-20 border-t border-[var(--color-border)]">
          <Container wide>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--color-foreground)] mb-10 sm:mb-12 text-center">
              How it works
            </h2>
            <ol className="grid gap-5 lg:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-3xl bg-white border border-[var(--color-border)] p-6 sm:p-7">
                  <span className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] font-extrabold mb-4">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-extrabold text-[var(--color-foreground)] mb-2">{s.title}</h3>
                  <p className="text-stone-500 font-medium leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Features */}
        <section className="py-16 sm:py-20 border-t border-[var(--color-border)]">
          <Container wide>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--color-foreground)] mb-3 text-center">
              Private by design
            </h2>
            <p className="text-center text-stone-500 font-medium mb-10 sm:mb-12 max-w-xl mx-auto">
              GhostNote keeps as little as it can, and protects what it has to keep.
            </p>
            <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center text-lg">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[var(--color-foreground)] mb-1">{f.title}</h3>
                    <p className="text-stone-500 font-medium leading-relaxed text-[15px]">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Open source */}
        <section className="py-16 sm:py-20 border-t border-[var(--color-border)]">
          <Container wide>
            <div className="rounded-[2rem] bg-[#2F2C29] text-stone-200 px-6 py-10 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
              <div className="flex-1">
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
                  Read the code. Run your own.
                </h2>
                <p className="text-stone-400 font-medium leading-relaxed mb-6 max-w-xl">
                  GhostNote is three independent Cloudflare Workers: a Hono API on
                  D1, a Next.js web app, and a stateless Telegram bot. They talk over
                  Service Bindings, so the bot never touches the database.
                </p>
                <ul className="flex flex-wrap gap-2">
                  {stack.map((t) => (
                    <li key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-semibold text-stone-300">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:w-56">
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3 font-bold text-[#2F2C29] hover:bg-stone-100 transition-colors"
                >
                  <FaGithub className="w-5 h-5" />
                  Star on GitHub
                </a>
                <a
                  href={`${site.githubUrl}/blob/main/api/API.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 font-bold text-stone-200 hover:bg-white/5 transition-colors"
                >
                  API docs
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-[var(--color-border)] py-8">
        <Container wide className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-semibold text-stone-500">
          <div className="flex items-center gap-2">
            <FaGhost className="w-4 h-4 text-[var(--color-primary)]" />
            <span>
              Built by{" "}
              <a
                href={site.author.url}
                target="_blank"
                rel="noopener"
                className="text-[var(--color-foreground)] underline decoration-stone-300 underline-offset-4 hover:decoration-[var(--color-primary)]"
              >
                {site.author.name}
              </a>
            </span>
          </div>
          <nav className="flex items-center gap-5">
            <a href={site.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-foreground)]">
              GitHub
            </a>
            <a href={site.telegramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-foreground)]">
              Telegram
            </a>
            <a href={`${site.githubUrl}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-foreground)]">
              MIT License
            </a>
          </nav>
        </Container>
      </footer>
    </div>
  );
}
