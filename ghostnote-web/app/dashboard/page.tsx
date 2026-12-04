"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FiCopy, FiPlus, FiLogOut, FiClock, FiMessageSquare, FiLink, FiEye, FiCheck, FiWifiOff, FiRotateCw, FiInbox } from "react-icons/fi";
import { FaGhost } from "react-icons/fa";
import { useAuth } from "@/lib/AuthContext";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Navbar";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card, IconTile } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Alert";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";

interface Submission {
  id: string;
  message: string;
  createdAt: number;
}

interface DashboardLink {
  id: string;
  slug: string;
  createdAt: number;
  isUsed: boolean;
  visitCount: number;
  submission: Submission | null;
}

type Filter = "all" | "waiting" | "answered";

const formatTime = (timestamp: number) => {
  const date = new Date(timestamp);
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  const hours = Math.floor(diffMs / 3600000);
  const days = Math.floor(diffMs / 86400000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
};

const formatFullTime = (timestamp: number) =>
  new Date(timestamp).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

function StatusChip({ answered }: { answered: boolean }) {
  return answered ? (
    <span className="inline-flex items-center gap-1.5 h-7 px-2.5 sq-xs bg-[var(--color-success-soft)] text-[var(--color-success)] text-xs font-extrabold">
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      Answered
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 h-7 px-2.5 sq-xs bg-[var(--color-field)] text-stone-500 text-xs font-extrabold">
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
      Waiting
    </span>
  );
}

function CopyButton({ onClick, label = "Copy link" }: { onClick: (e: React.MouseEvent) => void; label?: string }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="shrink-0 w-10 h-10 sq-xs inline-flex items-center justify-center bg-white border border-[var(--color-border)] text-stone-500 hover:text-[var(--color-foreground)] hover:border-stone-300 shadow-[0_1px_2px_rgba(74,70,65,0.06)] transition-colors active:scale-95 cursor-pointer"
    >
      <FiCopy className="w-4 h-4" />
    </button>
  );
}

function TopBar({ onLogout }: { onLogout?: () => void }) {
  return (
    <div className="sticky top-0 z-40 pt-3 sm:pt-4">
      <Container>
        <nav className="surface sq-lg bg-white/85 backdrop-blur-md flex items-center justify-between h-14 sm:h-16 pl-3 pr-2 sm:pl-4">
          <Logo />
          {onLogout && (
            <Button variant="ghost" size="sm" onClick={onLogout}>
              <FiLogOut className="w-4 h-4" />
              Log out
            </Button>
          )}
        </nav>
      </Container>
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="surface sq-xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
          <div className="w-11 h-11 sq-sm bg-[var(--color-field)] animate-pulse" />
          <div className="flex-1 flex flex-col gap-2">
            <div className="h-4 w-32 rounded-full bg-[var(--color-field)] animate-pulse" />
            <div className="h-3 w-20 rounded-full bg-[var(--color-field)] animate-pulse" />
          </div>
          <div className="w-10 h-10 sq-xs bg-[var(--color-field)] animate-pulse" />
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { token, logout, isLoading: isAuthLoading } = useAuth();
  const router = useRouter();
  const toast = useToast();

  const [links, setLinks] = useState<DashboardLink[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [linkPassword, setLinkPassword] = useState("");
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);
  const [isCreatingLink, setIsCreatingLink] = useState(false);
  const [createError, setCreateError] = useState("");
  const [selectedLink, setSelectedLink] = useState<DashboardLink | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    if (!isAuthLoading && !token) router.push("/auth/login");
  }, [isAuthLoading, token, router]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const handleUnauthorized = useCallback(() => {
    logout();
    router.push("/auth/login");
  }, [logout, router]);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/dashboard/links`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (cancelled) return;
        if (res.status === 401) return handleUnauthorized();
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { links: DashboardLink[] };
        if (!cancelled) {
          setLinks(data.links);
          setLoadError(false);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch links", error);
        if (!cancelled) setLoadError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token, reloadKey, handleUnauthorized]);

  const reload = () => setReloadKey((k) => k + 1);

  const retry = () => {
    setIsLoading(true);
    setLoadError(false);
    reload();
  };

  const handleCreateLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError("");
    setCreatedSlug(null);
    setIsCreatingLink(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/links`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ password: linkPassword }),
      });
      const data = (await res.json()) as { error?: string; url?: string; slug?: string };
      if (!res.ok) throw new Error(data.error || "Failed to create link");
      setCreatedSlug(data.slug || "");
      setLinkPassword("");
      reload();
    } catch (err: unknown) {
      setCreateError(err instanceof Error ? err.message : "Failed to create link");
    } finally {
      setIsCreatingLink(false);
    }
  };

  const getLinkUrl = (slug: string) => `${window.location.origin}/l/${slug}`;

  const copy = (url: string) => {
    navigator.clipboard.writeText(url).then(() => toast.show("Link copied"));
  };

  const totalLinks = links.length;
  const totalVisits = links.reduce((sum, l) => sum + l.visitCount, 0);
  const totalResponses = links.filter((l) => l.submission).length;

  const visible = useMemo(
    () =>
      links.filter((l) => (filter === "all" ? true : filter === "answered" ? !!l.submission : !l.submission)),
    [links, filter],
  );

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: totalLinks },
    { id: "waiting", label: "Waiting", count: totalLinks - totalResponses },
    { id: "answered", label: "Answered", count: totalResponses },
  ];

  const stats = [
    { label: "Links", value: totalLinks, icon: <FiLink /> },
    { label: "Visits", value: totalVisits, icon: <FiEye /> },
    { label: "Messages", value: totalResponses, icon: <FiMessageSquare /> },
  ];

  if (isAuthLoading || !token) {
    return (
      <div className="flex-1 flex flex-col min-h-screen">
        <TopBar />
        <main className="flex-1 py-8 sm:py-12">
          <Container>
            <ListSkeleton />
          </Container>
        </main>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <TopBar onLogout={handleLogout} />

      <main className="flex-1 py-8 sm:py-12">
        <Container className="flex flex-col gap-6">
          <div className="animate-fade-up">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--color-foreground)]">Your links</h1>
            <p className="mt-1.5 text-[var(--color-muted)] font-semibold">Each link takes one anonymous message, then closes.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 animate-fade-up" style={{ animationDelay: "50ms" }}>
            {stats.map((s) => (
              <div key={s.label} className="surface sq-lg px-3.5 py-4 min-[400px]:p-4 sm:p-5">
                <div className="hidden sm:flex mb-4">
                  <IconTile size="sm" tone="neutral">
                    {s.icon}
                  </IconTile>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--color-foreground)] tabular-nums">
                  {isLoading ? (
                    <span className="inline-block align-middle h-6 sm:h-7 w-8 sq-xs bg-[var(--color-field)] animate-pulse" />
                  ) : loadError ? (
                    <span className="text-stone-300">–</span>
                  ) : (
                    s.value
                  )}
                </div>
                <div className="text-[13px] sm:text-sm font-bold text-[var(--color-muted)] mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Create link */}
          <Card className="animate-fade-up !p-5 sm:!p-6" style={{ animationDelay: "100ms" }}>
            <form onSubmit={handleCreateLink} className="flex flex-col sm:flex-row sm:items-start gap-3">
              <div className="flex-1">
                <Input
                  label="New link"
                  type="text"
                  autoComplete="off"
                  placeholder="Set a password for this link"
                  hint="Send this password along with the link."
                  value={linkPassword}
                  onChange={(e) => setLinkPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" size="lg" isLoading={isCreatingLink} className="sm:mt-7 !h-12">
                {!isCreatingLink && <FiPlus className="w-[18px] h-[18px]" />}
                Create link
              </Button>
            </form>

            {createError && <Alert type="error" message={createError} className="mt-4" />}

            {createdSlug && (
              <div className="mt-4 p-2 sq-md bg-[var(--color-success-soft)] animate-fade-up">
                <div className="flex items-center gap-2 px-2 pt-1 pb-2.5 text-[13px] font-extrabold text-[var(--color-success)]">
                  <span className="w-5 h-5 rounded-full bg-[var(--color-success)] text-white inline-flex items-center justify-center">
                    <FiCheck className="w-3 h-3" strokeWidth={3} />
                  </span>
                  Link ready to share
                </div>
                <div className="flex items-center gap-2 bg-white sq-sm p-1.5 pl-3.5 shadow-[0_1px_2px_rgba(63,143,107,0.12)]">
                  <span className="min-w-0 flex-1 truncate text-sm font-bold text-[var(--color-foreground)]">
                    {getLinkUrl(createdSlug).replace(/^https?:\/\//, "")}
                  </span>
                  <Button size="sm" onClick={() => copy(getLinkUrl(createdSlug))}>
                    <FiCopy className="w-4 h-4" />
                    Copy
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {/* Filters */}
          {!isLoading && !loadError && links.length > 0 && (
            <div className="flex items-center gap-1 p-1 sq-sm bg-[var(--color-field)] w-fit animate-fade-up" role="tablist" style={{ animationDelay: "150ms" }}>
              {filters.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`h-9 px-3.5 sq-xs text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    filter === f.id ? "bg-white text-[var(--color-foreground)] shadow-[0_1px_3px_rgba(74,70,65,0.12)]" : "text-stone-500 hover:text-[var(--color-foreground)]"
                  }`}
                >
                  {f.label}
                  <span className={`text-xs tabular-nums ${filter === f.id ? "text-[var(--color-primary)]" : "text-stone-400"}`}>{f.count}</span>
                </button>
              ))}
            </div>
          )}

          {/* List */}
          {isLoading ? (
            <ListSkeleton />
          ) : loadError ? (
            <div className="surface sq-xl py-12 px-6 flex flex-col items-center text-center animate-fade-up">
              <IconTile size="lg" tone="danger" className="mb-5">
                <FiWifiOff />
              </IconTile>
              <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-1.5">Couldn&apos;t load your links</h2>
              <p className="text-[15px] text-[var(--color-muted)] font-semibold max-w-xs mb-6">
                Check your connection and try again. Your links and messages are safe.
              </p>
              <Button variant="secondary" onClick={retry}>
                <FiRotateCw className="w-4 h-4" />
                Try again
              </Button>
            </div>
          ) : links.length === 0 ? (
            <div className="sq-xl border-2 border-dashed border-[var(--color-border)] py-16 px-6 flex flex-col items-center text-center animate-fade-up">
              <IconTile size="lg" tone="neutral" className="mb-5">
                <FaGhost />
              </IconTile>
              <h2 className="text-lg font-extrabold text-[var(--color-foreground)] mb-1.5">No links yet</h2>
              <p className="text-[15px] text-[var(--color-muted)] font-semibold max-w-xs">
                Create a link above and share it to receive your first anonymous message.
              </p>
            </div>
          ) : visible.length === 0 ? (
            <div className="sq-xl bg-[var(--color-field)]/60 py-12 px-6 flex flex-col items-center text-center animate-fade-up">
              <IconTile tone="neutral" className="mb-4 !bg-white">
                <FiInbox />
              </IconTile>
              <p className="font-extrabold text-[var(--color-foreground)]">
                {filter === "answered" ? "No answers yet" : "Nothing waiting"}
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--color-muted)]">
                {filter === "answered" ? "Messages show up here once someone replies." : "Every link you made has been answered."}
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {visible.map((link, i) => {
                const answered = !!link.submission;
                return (
                  <li
                    key={link.id}
                    onClick={() => setSelectedLink(link)}
                    className="group surface sq-xl p-4 sm:p-5 cursor-pointer transition-[border-color,box-shadow] hover:border-stone-300 hover:shadow-[0_1px_2px_rgba(74,70,65,0.05),0_16px_32px_-16px_rgba(74,70,65,0.22)] animate-fade-up"
                    style={{ animationDelay: `${150 + Math.min(i, 6) * 40}ms` }}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <IconTile tone={answered ? "success" : "neutral"}>{answered ? <FiMessageSquare /> : <FiClock />}</IconTile>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-base sm:text-lg font-extrabold tracking-tight text-[var(--color-foreground)]">{link.slug}</span>
                          <span className="hidden min-[400px]:contents">
                            <StatusChip answered={answered} />
                          </span>
                        </div>
                        <div className="text-[13px] font-bold text-[var(--color-muted)] mt-0.5">
                          <span className={`min-[400px]:hidden ${answered ? "text-[var(--color-success)]" : ""}`}>
                            {answered ? "Answered" : "Waiting"} ·{" "}
                          </span>
                          {formatTime(link.createdAt)} · {link.visitCount} {link.visitCount === 1 ? "visit" : "visits"}
                        </div>
                      </div>
                      <CopyButton
                        onClick={(e) => {
                          e.stopPropagation();
                          copy(getLinkUrl(link.slug));
                        }}
                      />
                    </div>
                    {answered && (
                      <div className="mt-3.5 sq-md bg-[var(--color-field)] px-4 py-3">
                        <p className="text-[15px] font-semibold text-stone-600 line-clamp-2 break-words">{link.submission!.message}</p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Container>
      </main>

      <Modal isOpen={!!selectedLink} onClose={() => setSelectedLink(null)} label="Link details">
        {selectedLink && (
          <div className="flex flex-col">
            <div className="flex items-center gap-4 pr-10 mb-6">
              <IconTile size="lg" tone={selectedLink.submission ? "success" : "neutral"}>
                {selectedLink.submission ? <FiMessageSquare /> : <FiClock />}
              </IconTile>
              <div className="min-w-0">
                <h3 className="text-2xl font-extrabold text-[var(--color-foreground)] tracking-tight truncate">{selectedLink.slug}</h3>
                <p className="text-sm text-[var(--color-muted)] font-semibold">
                  {selectedLink.submission
                    ? `Received ${formatFullTime(selectedLink.submission.createdAt)}`
                    : `Created ${formatFullTime(selectedLink.createdAt)}`}
                </p>
              </div>
            </div>

            {selectedLink.submission ? (
              <div className="sq-lg bg-[var(--color-field)] p-5 sm:p-6 max-h-[50vh] overflow-y-auto">
                <p className="text-[var(--color-foreground)] whitespace-pre-wrap text-base sm:text-lg font-semibold leading-relaxed break-words">
                  {selectedLink.submission.message}
                </p>
              </div>
            ) : (
              <div className="sq-lg border-2 border-dashed border-[var(--color-border)] py-12 px-6 text-center">
                <p className="text-base font-extrabold text-[var(--color-foreground)]">Still waiting</p>
                <p className="text-sm font-semibold text-[var(--color-muted)] mt-1">No one has sent a message on this link yet.</p>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-[var(--color-muted)]">
                {selectedLink.visitCount} {selectedLink.visitCount === 1 ? "visit" : "visits"}
              </span>
              <Button variant="secondary" onClick={() => copy(getLinkUrl(selectedLink.slug))}>
                <FiCopy className="w-4 h-4" />
                Copy link
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {toast.node}
    </div>
  );
}
