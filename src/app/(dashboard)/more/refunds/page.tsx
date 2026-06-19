"use client";

import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { RotateCcw, Plus } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ListItemCard } from "@/components/ui/ListItemCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency } from "@/lib/utils";

async function fetchRefunds() {
  const res = await fetch("/api/refunds");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default function RefundsPage() {
  const { t } = useTranslation();
  const { data, isLoading } = useQuery({ queryKey: ["refunds"], queryFn: fetchRefunds });
  const refunds = data?.refunds || [];

  return (
    <div className="p-4 space-y-4">
      <SectionHeader title={t("refunds")} />

      <button className="w-full py-3 rounded-xl bg-[#1F7A38] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#145C29] transition-colors">
        <Plus size={16} /> {t("newRefund")}
      </button>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-gray-100 dark:bg-[#1B2318] animate-pulse" />
          ))}
        </div>
      ) : refunds.length === 0 ? (
        <EmptyState message={t("noData")} action={{ label: t("newRefund"), onClick: () => {} }} />
      ) : (
        <div className="space-y-2">
          {refunds.map((r: any) => (
            <ListItemCard
              key={r.id}
              icon={<RotateCcw size={16} />}
              title={t("refund") + " #" + r.id}
              subtitle={r.reason}
              trailing={
                <div className="text-right">
                  <p className="text-sm font-semibold text-[#1A1F1C] dark:text-[#F0F2EF]">{formatCurrency(r.amount)}</p>
                  <StatusChip status={r.status} />
                </div>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
