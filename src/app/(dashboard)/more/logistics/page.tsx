"use client";

import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { Truck, MapPin, Clock, Package } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ListItemCard } from "@/components/ui/ListItemCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { EmptyState } from "@/components/ui/EmptyState";

async function fetchShipments() {
  const res = await fetch("/api/shipments");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default function LogisticsPage() {
  const { t } = useTranslation();
  const { data, isLoading } = useQuery({ queryKey: ["shipments"], queryFn: fetchShipments });
  const shipments = data?.shipments || [];

  return (
    <div className="p-4 space-y-4">
      <SectionHeader title={t("logisticsMappin")} />

      <div className="p-4 rounded-xl bg-[#E3EDF7] dark:bg-[#1C5FA8]/20 border border-[#1C5FA8]/20">
        <div className="flex items-center gap-2 mb-2">
          <MapPin size={16} className="text-[#1C5FA8]" />
          <span className="text-sm font-medium text-[#1C5FA8]">{t("coverageChecker")}</span>
        </div>
        <div className="flex gap-2">
          <input
            placeholder={t("pincode")}
            className="flex-1 px-3 py-2 text-sm rounded-lg border border-[#1C5FA8]/30 bg-white dark:bg-[#1B2318] outline-none"
          />
          <button className="px-4 py-2 rounded-lg bg-[#1C5FA8] text-white text-sm font-medium">{t("check")}</button>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-gray-100 dark:bg-[#1B2318] animate-pulse" />
          ))}
        </div>
      ) : shipments.length === 0 ? (
        <EmptyState message={t("noData")} />
      ) : (
        <div className="space-y-2">
          {shipments.map((s: any) => (
            <ListItemCard
              key={s.id}
              icon={<Truck size={16} />}
              title={`${t("shipment")} #${s.id}`}
              subtitle={`${s.fromPincode} → ${s.toPincode}`}
              trailing={
                <div className="text-right">
                  <StatusChip status={s.status} />
                  <div className="flex items-center gap-1 mt-1 text-[10px] text-[#6B7280] dark:text-[#9CA3AF]">
                    <Clock size={10} />
                    <span>{s.eta ? new Date(s.eta).toLocaleDateString("en-IN") : "—"}</span>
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
