"use client";

import { cn } from "@/lib/utils";

interface StatusChipProps {
  status: string;
  className?: string;
}

const statusStyles: Record<string, string> = {
  Verified: "bg-[#E6F4E9] text-[#145C29]",
  Pending: "bg-amber-50 text-amber-700",
  Rejected: "bg-red-50 text-[#D64545]",
  Logged: "bg-slate-100 text-slate-700",
  Paid: "bg-[#E6F4E9] text-[#145C29]",
  Open: "bg-red-50 text-[#D64545]",
  InProgress: "bg-amber-50 text-amber-700",
  Resolved: "bg-[#E6F4E9] text-[#145C29]",
  Completed: "bg-[#E6F4E9] text-[#145C29]",
  Failed: "bg-red-50 text-[#D64545]",
  Scheduled: "bg-[#E3EDF7] text-[#1C5FA8]",
  InTransit: "bg-amber-50 text-amber-700",
  Delivered: "bg-[#E6F4E9] text-[#145C29]",
  Delayed: "bg-red-50 text-[#D64545]",
  Requested: "bg-amber-50 text-amber-700",
  Approved: "bg-[#E3EDF7] text-[#1C5FA8]",
  Processed: "bg-[#E6F4E9] text-[#145C29]",
};

export function StatusChip({ status, className }: StatusChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        statusStyles[status] || "bg-slate-100 text-slate-700",
        className
      )}
    >
      {status}
    </span>
  );
}
