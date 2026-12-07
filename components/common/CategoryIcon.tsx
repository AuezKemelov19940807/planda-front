"use client";

import { CATEGORY_ICONS } from "../dashboard/category/category-icon-picker";

interface CategoryIconProps {
  name?: string;
  size?: number;
  className?: string;
  color?: string;
}

export default function CategoryIcon({
  name,
  size = 20,
  className,
  color,
}: CategoryIconProps) {
  const icon = CATEGORY_ICONS.find((item) => item.name === name);

  const Icon = icon?.Icon;

  if (!Icon) return null;

  return <Icon size={size} className={className} color={color} />;
}
