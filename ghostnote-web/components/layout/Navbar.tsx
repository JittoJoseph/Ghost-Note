import Link from "next/link";
import { FaGhost, FaGithub } from "react-icons/fa";
import { Container } from "./Container";
import { buttonClasses } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="GhostNote home">
      <span
        className={`inline-flex items-center justify-center bg-[var(--color-primary)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] ${
          size === "sm" ? "w-8 h-8 sq-xs" : "w-9 h-9 sq-xs"
        }`}
      >
        <FaGhost className={size === "sm" ? "w-4 h-4" : "w-[18px] h-[18px]"} />
      </span>
      <span className="font-extrabold text-lg sm:text-xl text-[var(--color-foreground)] tracking-tight">GhostNote</span>
    </Link>
  );
}

export function Navbar({ wide = false }: { wide?: boolean }) {
  return (
    <div className="sticky top-0 z-40 pt-3 sm:pt-4">
      <Container wide={wide}>
        <nav className="surface sq-lg bg-white/85 backdrop-blur-md flex items-center justify-between gap-2 h-14 sm:h-16 pl-3 pr-2 sm:pl-4">
          <Logo />
          <div className="flex items-center gap-1">
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GhostNote on GitHub"
              className={buttonClasses("ghost", "sm", "!px-2.5 sm:!px-3")}
            >
              <FaGithub className="w-[18px] h-[18px]" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <span className="hidden sm:contents">
              <Link href="/auth/login" className={buttonClasses("ghost", "sm")}>
                Sign in
              </Link>
            </span>
            <Link href="/auth/register" className={buttonClasses("primary", "sm", "sm:h-10 sm:px-4")}>
              Sign up
            </Link>
          </div>
        </nav>
      </Container>
    </div>
  );
}
