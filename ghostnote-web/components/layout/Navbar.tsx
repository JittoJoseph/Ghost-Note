import Link from "next/link";
import { Container } from "./Container";
import { FaGhost, FaGithub } from "react-icons/fa";
import { site } from "@/lib/site";

export function Navbar({ wide = false }: { wide?: boolean }) {
  return (
    <nav className="w-full py-4 sm:py-5 bg-[var(--color-background)]/90 backdrop-blur sticky top-0 z-40">
      <Container wide={wide} className="flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="bg-[var(--color-primary-soft)] p-2 rounded-xl text-[var(--color-primary)]">
            <FaGhost className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="font-extrabold text-xl sm:text-2xl text-[var(--color-foreground)] tracking-tight">
            GhostNote
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GhostNote on GitHub"
            className="inline-flex items-center gap-2 text-sm font-bold text-stone-600 hover:text-[var(--color-foreground)] hover:bg-stone-100 px-3 py-2 rounded-full transition-colors"
          >
            <FaGithub className="w-5 h-5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <Link
            href="/auth/login"
            className="hidden sm:inline-flex text-sm font-bold text-stone-600 hover:text-[var(--color-foreground)] hover:bg-stone-100 px-3 py-2 rounded-full transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/auth/register"
            className="text-sm sm:text-base font-bold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-4 sm:px-5 py-2 rounded-full transition-colors shadow-sm"
          >
            Sign up
          </Link>
        </div>
      </Container>
    </nav>
  );
}
