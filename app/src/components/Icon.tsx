import {
  Activity,
  Award,
  BedDouble,
  BookOpen,
  Building2,
  Coffee,
  Compass,
  Flag,
  FlaskConical,
  GraduationCap,
  Landmark,
  Leaf,
  Map as MapIcon,
  Moon,
  Palette,
  Sparkles,
  Star,
  TrainFront,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "../lib/types";

export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  faculty: Building2,
  library: BookOpen,
  food: Coffee,
  green: Leaf,
  art: Palette,
  sport: Activity,
  health: Award,
  admin: Landmark,
  myo: GraduationCap,
  institute: FlaskConical,
  dorm: BedDouble,
  gate: TrainFront,
};

export const ACHIEVEMENT_ICONS: Record<string, LucideIcon> = {
  compass: Compass,
  map: MapIcon,
  flag: Flag,
  trophy: Trophy,
  star: Star,
  moon: Moon,
  building: Building2,
  coffee: Coffee,
  leaf: Leaf,
  activity: Activity,
  book: BookOpen,
  sparkles: Sparkles,
};

export function CategoryIcon({ category, size = 18 }: { category: Category; size?: number }) {
  const Cmp = CATEGORY_ICONS[category] ?? Compass;
  return <Cmp size={size} strokeWidth={2} />;
}

export function AchievementIcon({ icon, size = 18 }: { icon: string; size?: number }) {
  const Cmp = ACHIEVEMENT_ICONS[icon] ?? Award;
  return <Cmp size={size} strokeWidth={2} />;
}
