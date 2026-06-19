"use client";

import { Inbox } from "lucide-react";

interface EmptyStateProps {
  message?: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ message, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="w-14 h-14 rounded-full bg-[#E6F4E9] dark:bg-[#145C29]/30 flex items-center justify-center text-[#1F7A38] mb-3">
        <Inbox size={24} />
      </div>
      <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">{message || "No data available"}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-3 px-4 py-2 text-xs font-medium text-white bg-[#1F7A38] rounded-lg hover:bg-[#145C29] transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
