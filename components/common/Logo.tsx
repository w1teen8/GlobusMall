import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "mark" | "full";
  className?: string;
}

function GlobeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden>
      <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="20" cy="20" rx="7.5" ry="18" stroke="currentColor" strokeWidth="1.4" />
      <line x1="2" y1="20" x2="38" y2="20" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M4.5 12.5C9.5 15 14.8 16.3 20 16.3C25.2 16.3 30.5 15 35.5 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M4.5 27.5C9.5 25 14.8 23.7 20 23.7C25.2 23.7 30.5 25 35.5 27.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function Logo({ variant = "full", className }: LogoProps) {
  if (variant === "mark") {
    return <GlobeMark className={cn("h-8 w-8 text-accent", className)} />;
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <GlobeMark className="h-8 w-8 text-accent" />
      <span className="font-display text-lg font-bold leading-none tracking-tight">
        Globus<span className="gold-text">Mall</span>
      </span>
    </div>
  );
}
