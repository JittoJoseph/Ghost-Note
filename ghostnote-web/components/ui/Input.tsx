"use client";

import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef, useId, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const field =
  "w-full bg-[var(--color-field)] border border-transparent text-[15px] font-semibold text-[var(--color-foreground)] placeholder:text-stone-400 placeholder:font-medium transition-[background-color,border-color,box-shadow] duration-150 hover:bg-[#F0ECE5] focus:outline-none focus:bg-white focus:border-[var(--color-primary)] focus:shadow-[0_0_0_4px_var(--color-primary-soft)]";

const errorField = "!border-[var(--color-danger)] focus:!shadow-[0_0_0_4px_var(--color-danger-soft)]";

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-bold text-[var(--color-foreground)]">
      {children}
    </label>
  );
}

function Hint({ error, hint }: { error?: string; hint?: string }) {
  if (error) return <span className="text-[13px] font-semibold text-[var(--color-danger)]">{error}</span>;
  if (hint) return <span className="text-[13px] font-medium text-[var(--color-muted)]">{hint}</span>;
  return null;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", label, error, hint, type = "text", id, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const [show, setShow] = useState(false);
    const isPassword = type === "password";

    return (
      <div className="flex flex-col gap-2 w-full">
        {label && <Label htmlFor={inputId}>{label}</Label>}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={isPassword && show ? "text" : type}
            className={`${field} h-12 px-4 sq-sm ${isPassword ? "pr-12" : ""} ${error ? errorField : ""} ${className}`}
            aria-invalid={!!error}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 sq-xs flex items-center justify-center text-stone-400 hover:text-[var(--color-foreground)] hover:bg-black/[0.04] transition-colors cursor-pointer"
            >
              {show ? <FiEyeOff className="w-[18px] h-[18px]" /> : <FiEye className="w-[18px] h-[18px]" />}
            </button>
          )}
        </div>
        <Hint error={error} hint={hint} />
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", label, error, hint, id, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    return (
      <div className="flex flex-col gap-2 w-full">
        {label && <Label htmlFor={inputId}>{label}</Label>}
        <textarea
          ref={ref}
          id={inputId}
          className={`${field} px-4 py-3.5 sq-md leading-relaxed min-h-[120px] resize-none ${error ? errorField : ""} ${className}`}
          aria-invalid={!!error}
          {...props}
        />
        <Hint error={error} hint={hint} />
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
