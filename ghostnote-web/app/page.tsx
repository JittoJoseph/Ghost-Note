import Link from "next/link";
import type { ReactNode } from "react";
import { FaGithub, FaTelegramPlane } from "react-icons/fa";
import { FiArrowRight, FiLock, FiKey, FiLink, FiUserX, FiCode, FiArrowUpRight } from "react-icons/fi";
import { Container } from "@/components/layout/Container";
import { Navbar, Logo } from "@/components/layout/Navbar";
import { buttonClasses } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/Card";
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
  { icon: <FiLink />, title: "Single-use links", body: "Each link accepts exactly one message. After that it is permanently invalid." },
  { icon: <FiKey />, title: "Password-gated", body: "Senders need the link password. Passwords are stored as bcrypt hashes." },
  { icon: <FiLock />, title: "Encrypted at rest", body: "Messages are encrypted with AES-GCM before they reach the database." },
  { icon: <FiUserX />, title: "No sender accounts", body: "Senders never sign up, and submissions store no IP address or identifier." },
  { icon: <FaTelegramPlane />, title: "Telegram bot", body: "Create links and get notified when a link is opened or answered, without the web app." },
  { icon: <FiCode />, title: "Open source", body: "Three small Cloudflare Workers you can read in an afternoon and self-host." },
];

const stack = ["Cloudflare Workers", "Next.js", "Hono", "D1", "Drizzle", "KV", "Tailwind"];

function SectionHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="text-center mb-10 sm:mb-12">
      <h2 className="text-3xl sm:text-[2.5rem] leading-tight font-extrabold tracking-tight text-[var(--color-foreground)]">{title}</h2>
      {sub && <p className="mt-3 text-[var(--color-muted)] font-semibold max-w-xl mx-auto">{sub}</p>}
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar wide />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-16 sm:pt-24 pb-12 sm:pb-20">
          <Container wide className="flex flex-col items-center text-center">
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-fade-up group mb-8 inline-flex items-center gap-2 h-9 pl-1.5 pr-3.5 sq-xs bg-white border border-[var(--color-border)] text-sm font-bold text-stone-600 hover:border-stone-300 hover:text-[var(--color-foreground)] transition-colors shadow-[0_1px_2px_rgba(74,70,65,0.05)]"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 sq-xs bg-[var(--color-ink)] text-white">
                <FaGithub className="w-3.5 h-3.5" />
              </span>
              <span>
                Open source<span className="hidden sm:inline">, built on Cloudflare Workers</span>
              </span>
              <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>

            <h1 className="animate-fade-up animate-delay-100 text-[2.75rem] leading-[1.04] sm:text-6xl md:text-7xl md:leading-[1.02] font-extrabold tracking-[-0.03em] text-[var(--color-foreground)] mb-6">
              Speak freely.
              <br />
              <span className="text-[var(--color-primary)]">Listen safely.</span>
            </h1>
            <p className="animate-fade-up animate-delay-100 text-lg md:text-xl font-semibold text-[var(--color-muted)] mb-10 max-w-[36rem] leading-relaxed">
              Create single-use, password-protected links to receive anonymous messages. Senders don&apos;t need an
              account, and every message is encrypted at rest.
            </p>

            {/* CTA tray */}
            <div className="animate-fade-up animate-delay-200 w-full sm:w-auto p-1.5 sq-lg bg-[var(--color-field)] border border-[var(--color-border)] flex flex-col sm:flex-row gap-1.5">
              <Link href="/auth/register" className={buttonClasses("primary", "lg", "group w-full sm:w-auto")}>
                Start for free
                <FiArrowRight className="w-[18px] h-[18px] transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a href={site.telegramUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "lg", "w-full sm:w-auto")}>
                <FaTelegramPlane className="w-[18px] h-[18px] text-[#2AABEE]" />
                Use on Telegram
              </a>
            </div>
            <p className="animate-fade-up animate-delay-300 mt-5 text-sm font-semibold text-stone-400">
              Free to use. Senders stay anonymous.
            </p>
          </Container>
        </section>

        {/* How it works */}
        <section className="py-12 sm:py-16">
          <Container wide>
            <SectionHeading title="How it works" sub="Three steps, one message, no account for the sender." />
            <ol className="grid gap-4 lg:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="surface sq-xl p-6 sm:p-7 flex flex-col min-[400px]:flex-row lg:flex-col gap-4 min-[400px]:gap-5">
                  <span className="shrink-0 inline-flex w-12 h-12 items-center justify-center sq-sm bg-[var(--color-primary-soft)] text-[var(--color-primary)] text-lg font-extrabold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-[var(--color-foreground)] mb-1.5">{s.title}</h3>
                    <p className="text-[var(--color-muted)] font-semibold leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Features */}
        <section className="py-12 sm:py-16">
          <Container wide>
            <SectionHeading title="Private by design" sub="GhostNote keeps as little as it can, and protects what it has to keep." />
            <div className="surface sq-2xl p-2 sm:p-3">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                {features.map((f) => (
                  <div key={f.title} className="sq-xl bg-[#FBFAF6] border border-[var(--color-border)]/70 p-5 sm:p-6 block min-[400px]:flex sm:block gap-4">
                    <IconTile>{f.icon}</IconTile>
                    <div className="mt-4 min-[400px]:mt-0 sm:mt-5">
                      <h3 className="font-extrabold text-[var(--color-foreground)] mb-1">{f.title}</h3>
                      <p className="text-[var(--color-muted)] font-semibold leading-relaxed text-[15px]">{f.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Open source */}
        <section className="py-12 sm:py-16">
          <Container wide>
            <div className="sq-2xl bg-[var(--color-ink)] text-stone-200 p-7 sm:p-12 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
              <div className="flex-1">
                <IconTile tone="dark" size="lg">
                  <FiCode />
                </IconTile>
                <h2 className="mt-6 text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">Read the code. Run your own.</h2>
                <p className="text-stone-400 font-semibold leading-relaxed mb-6 max-w-xl">
                  GhostNote is three independent Cloudflare Workers: a Hono API on D1, a Next.js web app, and a stateless
                  Telegram bot. They talk over Service Bindings, so the bot never touches the database.
                </p>
                <ul className="flex flex-wrap gap-2">
                  {stack.map((t) => (
                    <li key={t} className="sq-xs h-8 inline-flex items-center px-3 bg-white/[0.06] border border-white/10 text-sm font-bold text-stone-300">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-1.5 sq-lg bg-white/[0.06] border border-white/10 flex flex-col sm:flex-row lg:flex-col gap-1.5 lg:w-60">
                <a href={site.githubUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("light", "lg", "w-full")}>
                  <FaGithub className="w-[18px] h-[18px]" />
                  Star on GitHub
                </a>
                <a
                  href={`${site.githubUrl}/blob/main/api/API.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("ghost", "lg", "w-full !text-stone-200 hover:!bg-white/[0.08]")}
                >
                  API docs
                  <FiArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <footer className="pb-8 pt-4">
        <Container wide>
          <div className="surface sq-lg px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-bold text-stone-500">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Logo size="sm" />
              <span className="text-stone-300 hidden sm:inline">·</span>
              <span>
                Built by{" "}
                <a
                  href={site.author.url}
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--color-foreground)] underline decoration-stone-300 decoration-2 underline-offset-4 hover:decoration-[var(--color-primary)]"
                >
                  {site.author.name}
                </a>
              </span>
            </div>
            <nav className="flex items-center gap-1">
              <a href={site.githubUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("ghost", "sm")}>
                GitHub
              </a>
              <a href={site.telegramUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("ghost", "sm")}>
                Telegram
              </a>
              <a href={`${site.githubUrl}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer" className={buttonClasses("ghost", "sm")}>
                MIT License
              </a>
            </nav>
          </div>
        </Container>
      </footer>
    </div>
  );
}
