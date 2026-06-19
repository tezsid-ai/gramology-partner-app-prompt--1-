"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  action?: { label: string; href: string };
}

export function SectionHeader({ title, action }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-base font-semibold text-[#1A1F1C] dark:text-[#F0F2EF]">{title}</h2>
      {action && (
        <Link
          href={action.href}
          className="flex items-center text-xs font-medium text-[#1F7A38] hover:underline"
        >
          {action.label}
          <ChevronRight size={14} />
        </Link>
      )}
    </div>
  );
}
