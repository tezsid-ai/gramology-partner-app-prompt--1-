"use client";

import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import {
  Users,
  Wheat,
  Clock,
  Ticket,
  RotateCcw,
  IndianRupee,
  Truck,
  FlaskConical,
  Milk,
  Bell,
  CloudOff,
  CheckCircle2,
} from "lucide-react";
import { StatTile } from "@/components/ui/StatTile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ListItemCard } from "@/components/ui/ListItemCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusChip } from "@/components/ui/StatusChip";
import { useAppStore } from "@/lib/store/appStore";
import { formatCurrency, formatRelativeTime } from "@/lib/utils";

async function fetchDashboard() {
  const res = await fetch("/api/dashboard");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default function HomePage() {
  const { t } = useTranslation();
  const partner = useAppStore((s) => s.partner);
  const syncStatus = useAppStore((s) => s.syncStatus);

  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: fetchDashboard,
  });

  const stats = data?.stats || {};
  const activities = data?.activities || [];

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">
            {t("greeting")}, {partner?.name || "Partner"}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs px-2 py-0.5 rounded-full bg-[#E6F4E9] text-[#145C29] font-medium">
              {partner?.district || "District"}
            </span>
            {syncStatus === "offline" ? (
              <span className="flex items-center gap-1 text-xs text-[#6B7280]">
                <CloudOff size={12} /> {t("offline")}
              </span>
            ) : (
              <span className="flex items-center gap-1 text-xs text-[#2E7D32]">
                <CheckCircle2 size={12} /> {t("synced")}
              </span>
            )}
          </div>
        </div>
        <button className="relative w-10 h-10 rounded-full bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] flex items-center justify-center text-[#1A1F1C] dark:text-[#F0F2EF]">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#F2641A]" />
        </button>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatTile
          size="2x2"
          accent="orange"
          icon={<IndianRupee size={18} />}
          label={t("totalPaymentsDisbursed")}
          value={isLoading ? "—" : formatCurrency(stats.totalPayments || 0)}
          trend={{ value: 12.5, positive: true }}
        />
        <StatTile
          accent="green"
          icon={<Users size={16} />}
          label={t("farmersConnected")}
          value={isLoading ? "—" : String(stats.farmersCount || 0)}
          trend={{ value: 8, positive: true }}
        />
        <StatTile
          accent="gold"
          icon={<Wheat size={16} />}
          label={t("cropPurchases")}
          value={isLoading ? "—" : `${stats.cropKg || 0} ${t("kg")}`}
        />
        <StatTile
          accent="orange"
          icon={<Clock size={16} />}
          label={t("pendingPayments")}
          value={isLoading ? "—" : String(stats.pendingPayments || 0)}
        />
        <StatTile
          accent="green"
          icon={<IndianRupee size={16} />}
          label={t("commissionEarned")}
          value={isLoading ? "—" : formatCurrency(stats.commission || 0)}
        />
        <StatTile
          accent="blue"
          icon={<Truck size={16} />}
          label={t("shipmentsToday")}
          value={isLoading ? "—" : String(stats.shipments || 0)}
        />
        <StatTile
          accent="green"
          icon={<Ticket size={16} />}
          label={t("openTickets")}
          value={isLoading ? "—" : String(stats.openTickets || 0)}
        />
        <StatTile
          accent="orange"
          icon={<RotateCcw size={16} />}
          label={t("refundsInProgress")}
          value={isLoading ? "—" : String(stats.refunds || 0)}
        />
        <StatTile
          accent="green"
          icon={<FlaskConical size={16} />}
          label={t("soilTestsCompleted")}
          value={isLoading ? "—" : String(stats.soilTests || 0)}
        />
        <StatTile
          accent="blue"
          icon={<Milk size={16} />}
          label={t("milkCollected")}
          value={isLoading ? "—" : `${stats.milkLiters || 0} ${t("liters")}`}
        />
      </div>

      {/* Recent Activity */}
      <div>
        <SectionHeader title={t("recentActivity")} action={{ label: t("seeAll"), href: "/more/reports" }} />
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-xl bg-gray-100 dark:bg-[#1B2318] animate-pulse" />
            ))}
          </div>
        ) : activities.length === 0 ? (
          <EmptyState message={t("noData")} />
        ) : (
          <div className="space-y-2">
            {activities.map((activity: any) => (
              <ListItemCard
                key={activity.id}
                title={activity.title}
                subtitle={`${activity.description || ""} • ${formatRelativeTime(activity.createdAt)}`}
                trailing={activity.amount ? (
                  <span className="text-sm font-semibold text-[#1A1F1C] dark:text-[#F0F2EF]">
                    {formatCurrency(activity.amount)}
                  </span>
                ) : (
                  <StatusChip status={activity.status || "Completed"} />
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
