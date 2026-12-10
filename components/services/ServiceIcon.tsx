import React from "react";
import {
  BookOpenCheck,
  Users,
  FileCheck2,
  GitCompareArrows,
  UserCheck,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const iconMap = {
  BookOpenCheck,
  Users,
  FileCheck2,
  GitCompareArrows,
  UserCheck,
};

export default function ServiceIcon({
  name,
  className = "w-5 h-5",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = iconMap[name] || BookOpenCheck;
  return <Icon className={className} aria-hidden="true" />;
}
