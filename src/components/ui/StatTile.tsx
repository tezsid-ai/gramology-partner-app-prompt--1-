"use client";

import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatTileProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend?: { value: number; positive: boolean };
  size?: "1x1" | "2x1" | "2x2";
  accent?: "green" | "orange" | "blue" | "gold";
  onClick?: () => void;
}

export function StatTile({
  icon,
  label,
  value,
  trend,
  size = "1x1",
  accent = "green",
  onClick,
}: StatTileProps) {
  const accentMap = {
    green: "bg-[#E6F4E9] text-[#1F7A38]",
    orange: "bg-[#FDE8DD] text-[#F2641A]",
    blue: "bg-[#E3EDF7] text-[#1C5FA8]",
    gold: "bg-amber-50 text-[#C99A52]",
  };

  const sizeClasses = {
    "1x1": "col-span-1 row-span-1",
    "2x1": "col-span-2 row-span-1",
    "2x2": "col-span-2 row-span-2",
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "relative rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] p-4 text-left transition-transform active:scale-[0.98]",
        sizeClasses[size]
      )}
    >
      <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center mb-2", accentMap[accent])}>
        {icon}
      </div>
      <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] font-medium">{label}</p>
      <p className={cn("font-semibold text-[#1A1F1C] dark:text-[#F0F2EF] mt-0.5", size === "2x2" ? "text-3xl" : "text-lg")}>
        {value}
      </p>
      {trend && (
        <div className={cn("flex items-center gap-1 mt-1 text-xs font-medium", trend.positive ? "text-[#2E7D32]" : "text-[#D64545]")}>
          {trend.positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>{trend.value}%</span>
        </div>
      )}
    </button>
  );
}
