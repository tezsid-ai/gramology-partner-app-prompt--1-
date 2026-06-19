"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Search, Plus, User, X, Loader2 } from "lucide-react";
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
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "Verified" | "Pending" | "Rejected">("all");
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [village, setVillage] = useState("");
  const [phone, setPhone] = useState("");
  const [landSize, setLandSize] = useState("");
  const [selectedCrops, setSelectedCrops] = useState<string[]>([]);
  const [formError, setFormError] = useState("");

  const { data, isLoading } = useQuery({ queryKey: ["farmers"], queryFn: fetchFarmers });
  
  const farmersList = data?.farmers || [];
  
  const filteredFarmers = farmersList.filter((f: any) => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.village.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || f.kycStatus === filter;
    return matchesSearch && matchesFilter;
  });

  const availableCrops = ["Wheat", "Rice", "Cotton", "Groundnut", "Bajra", "Sugarcane"];

  const toggleCrop = (crop: string) => {
    if (selectedCrops.includes(crop)) {
      setSelectedCrops(selectedCrops.filter((c) => c !== crop));
    } else {
      setSelectedCrops([...selectedCrops, crop]);
    }
  };

  const handleOpenModal = () => {
    setName("");
    setVillage("");
    setPhone("");
    setLandSize("");
    setSelectedCrops([]);
    setFormError("");
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError("Name is required");
      return;
    }
    if (!village.trim()) {
      setFormError("Village is required");
      return;
    }

    setIsSubmitting(true);
    setFormError("");

    try {
      const res = await fetch("/api/farmers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          village,
          phone: phone || null,
          landSizeAcres: landSize ? parseFloat(landSize).toString() : null,
          cropTypes: selectedCrops,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to register farmer");
      }

      await queryClient.invalidateQueries({ queryKey: ["farmers"] });
      // Also invalidate dashboard since total farmers count changes
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      setShowModal(false);
    } catch (err: any) {
      setFormError(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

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
        <button 
          onClick={handleOpenModal}
          className="w-10 h-10 rounded-xl bg-[#1F7A38] text-white flex items-center justify-center hover:bg-[#145C29] transition-colors"
          title={t("addFarmer")}
        >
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
      ) : filteredFarmers.length === 0 ? (
        <EmptyState message={t("noData")} action={{ label: t("addFarmer"), onClick: handleOpenModal }} />
      ) : (
        <div className="space-y-2">
          {filteredFarmers.map((farmer: any) => (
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

      {/* Modal overlay */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-white dark:bg-[#151D12] rounded-2xl border border-[#E7E9E4] dark:border-[#222E1A] overflow-hidden shadow-2xl animate-scale-up">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E7E9E4] dark:border-[#222E1A] bg-[#F9FAF8] dark:bg-[#1B2517]">
              <h3 className="font-semibold text-base text-[#1A1F1C] dark:text-[#F0F2EF]">
                {t("addFarmer")}
              </h3>
              <button 
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#E7E9E4] dark:hover:bg-[#2A3324] transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
              {formError && (
                <div className="p-3 text-xs text-red-600 bg-red-50 dark:bg-red-950/20 rounded-xl border border-red-200 dark:border-red-900/50">
                  {formError}
                </div>
              )}

              {/* Name */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  {t("name")} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Singh"
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                />
              </div>

              {/* Village */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  {t("village")} *
                </label>
                <input
                  type="text"
                  required
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder="e.g. Sanand"
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  {t("phone")}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 9988776655"
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                />
              </div>

              {/* Land Size */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  {t("landSize")}
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={landSize}
                  onChange={(e) => setLandSize(e.target.value)}
                  placeholder="e.g. 4.5"
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                />
              </div>

              {/* Crop Types */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-2">
                  {t("cropTypes")}
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableCrops.map((crop) => {
                    const isSelected = selectedCrops.includes(crop);
                    return (
                      <button
                        type="button"
                        key={crop}
                        onClick={() => toggleCrop(crop)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
                          isSelected
                            ? "bg-[#1F7A38]/10 border-[#1F7A38] text-[#1F7A38]"
                            : "bg-white dark:bg-[#1B2318] border-[#E7E9E4] dark:border-[#2A3324] text-[#6B7280] dark:text-[#9CA3AF]"
                        )}
                      >
                        {crop}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex gap-3 pt-3 border-t border-[#E7E9E4] dark:border-[#222E1A]">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 text-sm font-medium rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#F9FAF8] dark:hover:bg-[#1C2619] transition-colors"
                >
                  {t("cancel")}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 text-sm font-medium rounded-xl bg-[#1F7A38] text-white hover:bg-[#145C29] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
                >
                  {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                  {t("submit")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
