"use client";

import { cn } from "@/lib/utils";

interface ListItemCardProps {
  icon?: React.ReactNode;
  avatarUrl?: string;
  title: string;
  subtitle: string;
  trailing?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function ListItemCard({
  icon,
  avatarUrl,
  title,
  subtitle,
  trailing,
  onClick,
  className,
}: ListItemCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] text-left transition-transform active:scale-[0.98]",
        className
      )}
    >
      {avatarUrl ? (
        <img src={avatarUrl} alt={title} className="w-10 h-10 rounded-full object-cover" />
      ) : icon ? (
        <div className="w-10 h-10 rounded-full bg-[#E6F4E9] dark:bg-[#145C29]/30 flex items-center justify-center text-[#1F7A38]">
          {icon}
        </div>
      ) : null}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF] truncate">{title}</p>
        <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] truncate">{subtitle}</p>
      </div>
      {trailing && <div className="shrink-0">{trailing}</div>}
    </button>
  );
}
