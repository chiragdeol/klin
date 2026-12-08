import { cn } from "cn";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-lg font-extrabold tracking-tight", className)}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <path d="M3.5 17.5h15L16 11H6L3.5 17.5Z" fill="currentColor" />
        <path
          d="M7.2 10.5 9.1 4.5h3.8l1.9 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M11 6.2c.9 1 .9 2 0 3.1-.9-1.1-.9-2.1 0-3.1Z" className="fill-primary" />
      </svg>
      Kiln
    </span>
  );
}
