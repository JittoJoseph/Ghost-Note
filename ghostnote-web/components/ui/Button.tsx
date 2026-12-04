import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-bold whitespace-nowrap select-none transition-[background-color,box-shadow,color,transform] duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_1px_2px_rgba(160,70,45,0.25),0_6px_16px_-8px_rgba(224,122,95,0.7)]",
  secondary:
    "bg-white text-[var(--color-foreground)] border border-[var(--color-border)] hover:border-stone-300 hover:bg-stone-50 shadow-[0_1px_2px_rgba(74,70,65,0.06)]",
  ghost: "text-stone-600 hover:text-[var(--color-foreground)] hover:bg-[var(--color-field)]",
  danger: "bg-[var(--color-danger-soft)] text-[var(--color-danger)] hover:bg-[#F6DCD5]",
  light: "bg-white text-[var(--color-ink)] hover:bg-stone-100",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm sq-xs",
  md: "h-11 px-5 text-[15px] sq-sm",
  lg: "h-13 px-7 text-base sq-md",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  isLoading,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonClasses(variant, size, className)} disabled={isLoading || disabled} {...props}>
      {isLoading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : null}
      {children}
    </button>
  );
}
