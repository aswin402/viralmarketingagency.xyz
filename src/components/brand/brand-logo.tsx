import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  surface?: "light" | "dark";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const MARK_SIZE = {
  sm: "size-6",
  md: "size-7",
  lg: "size-9",
} as const;

export function BrandMark({
  surface = "light",
  className,
}: {
  surface?: "light" | "dark";
  className?: string;
}) {
  const isDarkSurface = surface === "dark";
  const tileFill = isDarkSurface ? "#F7F5EE" : "#141413";
  const dotFill = isDarkSurface ? "#B84A27" : "#E0724E";
  const wavePrimary = isDarkSurface ? "#141413" : "#F7F5EE";
  const waveSecondary = isDarkSurface ? "#54514B" : "#B6B1A6";

  return (
    <svg
      viewBox="0 0 512 512"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect x="16" y="16" width="480" height="480" rx="108" fill={tileFill} />
      <circle cx="132" cy="256" r="42" fill={dotFill} />
      <path
        d="M 204.7 163.0 C 233.3 185.4 250.0 219.7 250.0 256.0 C 250.0 292.3 233.3 326.6 204.7 349.0"
        fill="none"
        stroke={wavePrimary}
        strokeWidth="34"
        strokeLinecap="round"
      />
      <path
        d="M 267.2 105.9 C 309.7 144.2 334.0 198.8 334.0 256.0 C 334.0 313.2 309.7 367.8 267.2 406.1"
        fill="none"
        stroke={wavePrimary}
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M 357.4 79.9 C 396.7 130.2 418.0 192.2 418.0 256.0 C 418.0 319.8 396.7 381.8 357.4 432.1"
        fill="none"
        stroke={waveSecondary}
        strokeWidth="26"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({
  surface = "light",
  showWordmark = true,
  size = "md",
  className,
}: BrandLogoProps) {
  const [root, tld] = siteConfig.domain.split(".");
  const isDarkSurface = surface === "dark";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark
        surface={surface}
        className={cn(
          MARK_SIZE[size],
          "transition-transform duration-300 group-hover:scale-105"
        )}
      />
      {showWordmark ? (
        <span
          className={cn(
            "font-sans font-semibold tracking-tight",
            size === "lg" ? "text-lg" : "text-[15px]",
            isDarkSurface ? "text-obsidian-foreground" : "text-foreground"
          )}
        >
          {root}
          {tld ? (
            <span
              className={
                isDarkSurface ? "text-terracotta-dark" : "text-terracotta"
              }
            >
              .{tld}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
