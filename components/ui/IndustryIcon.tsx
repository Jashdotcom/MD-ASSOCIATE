import React from "react";
import {
  Store,
  ShoppingCart,
  Clapperboard,
  Shirt,
  Fuel,
  Wrench,
  Zap,
  Cog,
  Briefcase,
  Tag,
  Pill,
  Factory,
} from "lucide-react";
import type { IndustryIconName } from "@/data/industries";

const iconMap = {
  Store,
  ShoppingCart,
  Clapperboard,
  Shirt,
  Fuel,
  Wrench,
  Zap,
  Cog,
  Briefcase,
  Tag,
  Pill,
  Factory,
};

export default function IndustryIcon({
  name,
  className = "w-5 h-5",
}: {
  name: IndustryIconName;
  className?: string;
}) {
  const Icon = iconMap[name] || Briefcase;
  return <Icon className={className} aria-hidden="true" />;
}
