import {
  Braces,
  Brain,
  BookOpen,
  Code,
  Cloud,
  Database,
  Palette,
  Rocket,
  Shield,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IconName, IconProps } from "../../types";

const icons = {
  braces: Braces,
  brain: Brain,
  database: Database,
  shield: Shield,
  palette: Palette,
  cloud: Cloud,
  users: Users,
  code: Code,
  rocket: Rocket,
  trophy: Trophy,
  "book-open": BookOpen,
  wrench: Wrench,
} satisfies Record<IconName, LucideIcon>;

export function Icon({
  name,
  size = 32,
  strokeWidth = 1.75,
  className = "",
}: IconProps) {
  const IconComponent = icons[name];

  return (
    <IconComponent
      aria-hidden="true"
      focusable={false}
      size={size}
      strokeWidth={strokeWidth}
      className={className}
    />
  );
}
