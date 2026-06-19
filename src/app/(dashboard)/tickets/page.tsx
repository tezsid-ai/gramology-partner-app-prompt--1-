"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { Ticket, Plus, Clock } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ListItemCard } from "@/components/ui/ListItemCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils";

async function fetchTickets() {
  const res = await fetch("/api/tickets");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default function TicketsPage() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<"Open" | "InProgress" | "Resolved">("Open");

  const { data, isLoading } = useQuery({ queryKey: ["tickets"], queryFn: fetchTickets });
  const tickets = (data?.tickets || []).filter((tk: any) => tk.status === tab);

  return (
    <div className="p-4 space-y-4">
      <SectionHeader title={t("tickets")} />

      <div className="flex rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] p-1">
        {(["Open", "InProgress", "Resolved"] as const).map((tKey) => (
          <button
            key={tKey}
            onClick={() => setTab(tKey)}
            className={cn(
              "flex-1 py-2 text-xs font-medium rounded-lg transition-colors",
              tab === tKey
                ? "bg-[#1F7A38] text-white"
                : "text-[#6B7280] dark:text-[#9CA3AF]"
            )}
          >
            {t(tKey.toLowerCase())}
          </button>
        ))}
      </div>

      <button className="w-full py-3 rounded-xl bg-[#1F7A38] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#145C29] transition-colors">
        <Plus size={16} /> {t("newTicket")}
      </button>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-gray-100 dark:bg-[#1B2318] animate-pulse" />
          ))}
        </div>
      ) : tickets.length === 0 ? (
        <EmptyState message={t("noData")} action={{ label: t("newTicket"), onClick: () => {} }} />
      ) : (
        <div className="space-y-2">
          {tickets.map((tk: any) => (
            <ListItemCard
              key={tk.id}
              icon={<Ticket size={16} />}
              title={tk.title}
              subtitle={t(tk.category)}
              trailing={
                <div className="text-right">
                  <StatusChip status={tk.status} />
                  <div className="flex items-center gap-1 mt-1 text-[10px] text-[#6B7280] dark:text-[#9CA3AF]">
                    <Clock size={10} />
                    <span>{tk.slaHours}h SLA</span>
                  </div>
                </div>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
