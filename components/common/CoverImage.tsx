import { gradientFor } from "@/lib/placeholder";
import { cn } from "@/lib/utils";

interface CoverImageProps {
  seed: string;
  emoji?: string;
  showEmoji?: boolean;
  className?: string;
}

export function CoverImage({ seed, emoji = "🏬", showEmoji = true, className }: CoverImageProps) {
  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{ backgroundImage: gradientFor(seed) }}
    >
      {showEmoji && (
        <span className="text-5xl opacity-90 drop-shadow-lg" aria-hidden>
          {emoji}
        </span>
      )}
      <div className="absolute inset-0 bg-black/10" />
    </div>
  );
}
