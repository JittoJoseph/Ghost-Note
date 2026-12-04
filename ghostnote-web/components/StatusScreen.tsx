import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { IconTile } from "@/components/ui/Card";

// Centered full-page message used by the 404 and error screens.
export function StatusScreen({
  icon,
  tone = "primary",
  code,
  title,
  body,
  children,
}: {
  icon: ReactNode;
  tone?: "primary" | "neutral" | "danger";
  code?: string;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-5 py-12 sm:py-16">
        <div className="w-full max-w-[440px] surface sq-xl p-7 sm:p-10 text-center animate-fade-up">
          <IconTile size="lg" tone={tone} className="mb-6">
            {icon}
          </IconTile>
          {code && (
            <div className="mb-2 text-sm font-extrabold tabular-nums text-[var(--color-primary)]">{code}</div>
          )}
          <h1 className="text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-[var(--color-foreground)]">{title}</h1>
          <p className="mt-2 text-[15px] font-semibold leading-relaxed text-[var(--color-muted)]">{body}</p>
          {children && <div className="mt-8 flex flex-col sm:flex-row gap-2 sm:justify-center">{children}</div>}
        </div>
      </main>
    </div>
  );
}
