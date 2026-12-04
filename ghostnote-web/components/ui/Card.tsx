import { HTMLAttributes } from "react";

export function Card({ children, className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`surface sq-xl p-6 sm:p-8 ${className}`} {...props}>
      {children}
    </div>
  );
}

const tileTones = {
  primary: "bg-[var(--color-primary-soft)] text-[var(--color-primary)]",
  neutral: "bg-[var(--color-field)] text-stone-500",
  success: "bg-[var(--color-success-soft)] text-[var(--color-success)]",
  danger: "bg-[var(--color-danger-soft)] text-[var(--color-danger)]",
  dark: "bg-white/10 text-white",
};

const tileSizes = {
  sm: "w-9 h-9 sq-xs text-base",
  md: "w-11 h-11 sq-sm text-lg",
  lg: "w-14 h-14 sq-md text-2xl",
};

export function IconTile({
  children,
  tone = "primary",
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  tone?: keyof typeof tileTones;
  size?: keyof typeof tileSizes;
  className?: string;
}) {
  return (
    <div className={`shrink-0 inline-flex items-center justify-center ${tileTones[tone]} ${tileSizes[size]} ${className}`}>
      {children}
    </div>
  );
}
