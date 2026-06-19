"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { Search, Plus, Filter, User } from "lucide-react";
import { ListItemCard } from "@/components/ui/ListItemCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

async function fetchFarmers() {
  const res = await fetch("/api/farmers");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default function FarmersPage() {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "Verified" | "Pending" | "Rejected">("all");

  const { data, isLoading } = useQuery({ queryKey: ["farmers"], queryFn: fetchFarmers });
  const farmers = (data?.farmers || []).filter((f: any) => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.village.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || f.kycStatus === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-4 space-y-4">
      <SectionHeader title={t("farmers")} />

      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("search")}
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
          />
        </div>
        <button className="w-10 h-10 rounded-xl bg-[#1F7A38] text-white flex items-center justify-center">
          <Plus size={18} />
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {(["all", "Verified", "Pending", "Rejected"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors",
              filter === f
                ? "bg-[#1F7A38] text-white"
                : "bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] text-[#6B7280] dark:text-[#9CA3AF]"
            )}
          >
            {f === "all" ? t("filter") : t(f.toLowerCase())}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-gray-100 dark:bg-[#1B2318] animate-pulse" />
          ))}
        </div>
      ) : farmers.length === 0 ? (
        <EmptyState message={t("noData")} action={{ label: t("addFarmer"), onClick: () => {} }} />
      ) : (
        <div className="space-y-2">
          {farmers.map((farmer: any) => (
            <ListItemCard
              key={farmer.id}
              icon={<User size={18} />}
              title={farmer.name}
              subtitle={`${farmer.village} • ${farmer.landSizeAcres || 0} acres`}
              trailing={<StatusChip status={farmer.kycStatus} />}
            />
          ))}
        </div>
      )}
    </div>
  );
}
