import type { PointerEvent } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type DesktopIconProps = {
  label: string;
  subtitle: string;
  stat: string;
  icon: LucideIcon;
  isActive: boolean;
  onOpen: () => void;
  variant?: "desktop" | "dock" | "home";
  x?: number;
  y?: number;
  onPointerDown?: (event: PointerEvent<HTMLButtonElement>) => void;
};

export function DesktopIcon({
  label,
  subtitle,
  stat,
  icon: Icon,
  isActive,
  onOpen,
  variant = "desktop",
  x,
  y,
  onPointerDown,
}: DesktopIconProps) {
  const isDock = variant === "dock";
  const isHome = variant === "home";
  const glyphSize = isHome ? 32 : 24;

  return (
    <button
      type="button"
      className={cn(
        "desktop-icon",
        isDock && "desktop-dock-item",
        isHome && "desktop-icon--home",
        isActive && "desktop-icon-active",
      )}
      style={!isDock && !isHome && typeof x === "number" && typeof y === "number" ? { left: `${x}px`, top: `${y}px` } : undefined}
      onPointerDown={isDock || isHome ? undefined : onPointerDown}
      onDoubleClick={isDock || isHome ? undefined : onOpen}
      onClick={onOpen}
      aria-label={`${label}: ${subtitle}`}
      aria-current={isActive ? "true" : undefined}
      title={`${label} · ${subtitle}`}
    >
      <span className="desktop-icon-glyph">
        <Icon size={glyphSize} strokeWidth={isHome ? 1.7 : 1.8} />
      </span>
      <span className="desktop-icon-copy">
        <strong>{label}</strong>
        {isDock || isHome ? null : <small>{subtitle}</small>}
      </span>
      {isDock || isHome ? null : <span className="desktop-icon-stat">{stat}</span>}
    </button>
  );
}
