export function Container({
  children,
  className = "",
  wide = false,
}: {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div className={`${wide ? "max-w-5xl" : "max-w-3xl"} mx-auto w-full px-5 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}
