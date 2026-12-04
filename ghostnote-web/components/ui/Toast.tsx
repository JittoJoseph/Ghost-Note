"use client";

import { useCallback, useRef, useState } from "react";
import { FiCheck } from "react-icons/fi";

export function useToast() {
  const [message, setMessage] = useState<string | null>(null);
  const [key, setKey] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((text: string) => {
    if (timer.current) clearTimeout(timer.current);
    setMessage(text);
    setKey((k) => k + 1);
    timer.current = setTimeout(() => setMessage(null), 2200);
  }, []);

  const node = message ? (
    <div
      key={key}
      role="status"
      className="fixed bottom-[max(1.5rem,calc(env(safe-area-inset-bottom)+0.75rem))] inset-x-0 mx-auto w-fit z-[60] flex items-center gap-2.5 bg-[var(--color-ink)] text-white text-sm font-bold pl-3 pr-4 h-11 sq-sm shadow-[0_12px_32px_-12px_rgba(47,44,41,0.6)] animate-toast-in"
    >
      <span className="w-6 h-6 sq-xs bg-white/15 inline-flex items-center justify-center">
        <FiCheck className="w-3.5 h-3.5" />
      </span>
      {message}
    </div>
  ) : null;

  return { show, node };
}
