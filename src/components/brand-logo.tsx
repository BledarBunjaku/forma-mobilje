import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  compact?: boolean;
  inverse?: boolean;
};

export function BrandLogo({ className, compact = false, inverse = false }: BrandLogoProps) {
  return (
    <span
      className={cn("inline-flex items-center", compact ? "gap-0" : "gap-3", className)}
      aria-label="Forma Mobilje"
    >
      <svg
        viewBox="0 0 64 72"
        aria-hidden="true"
        className="h-full w-auto shrink-0"
      >
        <path
          d="M8 6H58L50 15H18V62L8 70V6Z"
          fill="currentColor"
          className="text-oak"
        />
        <path
          d="M27 23H48V46L40 54H34V63L27 67V43L34 36H40V31H27V23Z"
          fill="currentColor"
          className="text-oak"
        />
      </svg>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "text-[1.28em] font-semibold tracking-[0.2em]",
              inverse ? "text-background" : "text-foreground"
            )}
          >
            FORMA
          </span>
          <span className="mt-1 text-[0.46em] font-medium tracking-[0.42em] text-oak">
            MOBILJE
          </span>
        </span>
      ) : null}
    </span>
  );
}
