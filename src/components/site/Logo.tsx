export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src="/nva-tech-logo.png"
      alt="NVA Tech"
      width={440}
      height={152}
      className={`h-9 w-auto ${className}`}
    />
  );
}
