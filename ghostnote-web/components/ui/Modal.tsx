"use client";

import { useEffect } from "react";
import { FiX } from "react-icons/fi";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  label?: string;
}

// Bottom sheet on phones, centered dialog from sm up.
export function Modal({ isOpen, onClose, children, label = "Dialog" }: ModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6" role="dialog" aria-modal="true" aria-label={label}>
      <div className="absolute inset-0 bg-[#2F2C29]/35 backdrop-blur-[2px]" onClick={onClose} />
      <div
        className="relative w-full sm:max-w-2xl max-h-[88vh] overflow-y-auto bg-white sq-xl sheet p-6 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 shadow-[0_24px_80px_-20px_rgba(47,44,41,0.45)] animate-sheet-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden mx-auto mb-4 h-1.5 w-10 rounded-full bg-stone-200" />
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 sq-xs flex items-center justify-center text-stone-400 hover:text-[var(--color-foreground)] hover:bg-[var(--color-field)] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <FiX className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>
  );
}
