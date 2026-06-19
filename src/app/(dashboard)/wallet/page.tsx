"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { IndianRupee, TrendingUp, Gift, Crown, Calendar } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ListItemCard } from "@/components/ui/ListItemCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn, formatCurrency } from "@/lib/utils";

async function fetchWallet() {
  const res = await fetch("/api/wallet");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default function WalletPage() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<"disbursements" | "earnings">("disbursements");

  const { data, isLoading } = useQuery({ queryKey: ["wallet"], queryFn: fetchWallet });
  const disbursements = data?.disbursements || [];
  const earnings = data?.earnings || {};

  return (
    <div className="p-4 space-y-4">
      <SectionHeader title={t("wallet")} />

      <div className="flex rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] p-1">
        {(["disbursements", "earnings"] as const).map((tKey) => (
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
            {t(tKey)}
          </button>
        ))}
      </div>

      {tab === "earnings" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-[#E6F4E9] dark:bg-[#145C29]/30">
              <div className="flex items-center gap-2 mb-1">
                <IndianRupee size={14} className="text-[#1F7A38]" />
                <span className="text-xs font-medium text-[#145C29] dark:text-[#E6F4E9]">{t("cropCommission")}</span>
              </div>
              <p className="text-xl font-bold text-[#1A1F1C] dark:text-[#F0F2EF]">{formatCurrency(earnings.cropCommission || 0)}</p>
              <p className="text-[10px] text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">{t("commissionPerKg")}: ₹0.10</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FDE8DD] dark:bg-[#F2641A]/20">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp size={14} className="text-[#F2641A]" />
                <span className="text-xs font-medium text-[#F2641A]">{t("socialIncome")}</span>
              </div>
              <p className="text-xl font-bold text-[#1A1F1C] dark:text-[#F0F2EF]">{formatCurrency(earnings.socialIncome || 0)}</p>
              <p className="text-[10px] text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">{t("socialIncomePercent")}: 5%</p>
            </div>
            <div className="col-span-2 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800">
              <div className="flex items-center gap-2 mb-1">
                <Crown size={14} className="text-[#C99A52]" />
                <span className="text-xs font-medium text-[#C99A52]">{t("aceRankBonus")}</span>
              </div>
              <p className="text-xl font-bold text-[#1A1F1C] dark:text-[#F0F2EF]">{formatCurrency(earnings.aceBonus || 0)}</p>
              <p className="text-[10px] text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">{t("companyShare")}: 10%</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324]">
            <Calendar size={16} className="text-[#1F7A38]" />
            <span className="text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF]">{t("nextPayout")}</span>
            <span className="ml-auto text-sm font-semibold text-[#1F7A38]">5 {t("daysUntilPayout")}</span>
          </div>
        </div>
      )}

      {tab === "disbursements" && (
        isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-xl bg-gray-100 dark:bg-[#1B2318] animate-pulse" />
            ))}
          </div>
        ) : disbursements.length === 0 ? (
          <EmptyState message={t("noData")} />
        ) : (
          <div className="space-y-2">
            {disbursements.map((d: any) => (
              <ListItemCard
                key={d.id}
                icon={<IndianRupee size={16} />}
                title={d.farmerName || "Farmer"}
                subtitle={`${d.method} • ${new Date(d.createdAt).toLocaleDateString("en-IN")}`}
                trailing={
                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#1A1F1C] dark:text-[#F0F2EF]">{formatCurrency(d.amount)}</p>
                    <StatusChip status={d.status} />
                  </div>
                }
              />
            ))}
          </div>
        )
      )}
    </div>
  );
}
