"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Ticket as TicketIcon, Plus, Clock, X, Loader2 } from "lucide-react";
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

async function fetchFarmers() {
  const res = await fetch("/api/farmers");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

const CATEGORIES = [
  { value: "SoilTesting", labelKey: "soilTesting" },
  { value: "LoanQuery", labelKey: "loanQuery" },
  { value: "MilkCollection", labelKey: "milkCollectionIssue" }, // Maps to MilkCollection in DB, milkCollectionIssue in translations
  { value: "Logistics", labelKey: "logistics" },
  { value: "PaymentIssue", labelKey: "paymentIssue" },
  { value: "Other", labelKey: "other" },
];

export default function TicketsPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<"Open" | "InProgress" | "Resolved">("Open");

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("SoilTesting");
  const [farmerId, setFarmerId] = useState<string>("");
  const [slaHours, setSlaHours] = useState("48");
  const [formError, setFormError] = useState("");

  const { data: ticketsData, isLoading } = useQuery({ queryKey: ["tickets"], queryFn: fetchTickets });
  const { data: farmersData } = useQuery({ queryKey: ["farmers"], queryFn: fetchFarmers });

  const tickets = (ticketsData?.tickets || []).filter((tk: any) => tk.status === tab);
  const farmersList = farmersData?.farmers || [];

  const handleOpenModal = () => {
    setTitle("");
    setDescription("");
    setCategory("SoilTesting");
    setFarmerId("");
    setSlaHours("48");
    setFormError("");
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError("Title is required");
      return;
    }

    setIsSubmitting(true);
    setFormError("");

    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description: description || null,
          category,
          farmerId: farmerId ? parseInt(farmerId) : null,
          slaHours: parseInt(slaHours) || 48,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to raise support ticket");
      }

      await queryClient.invalidateQueries({ queryKey: ["tickets"] });
      // Invalidate dashboard stats since open tickets count changes
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      setShowModal(false);
    } catch (err: any) {
      setFormError(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper to format subtitle translation dynamically
  const formatCategoryText = (cat: string) => {
    const found = CATEGORIES.find((c) => c.value === cat);
    return found ? t(found.labelKey) : cat;
  };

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

      <button 
        onClick={handleOpenModal}
        className="w-full py-3 rounded-xl bg-[#1F7A38] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#145C29] transition-colors"
      >
        <Plus size={16} /> {t("newTicket")}
      </button>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-gray-100 dark:bg-[#1B2318] animate-pulse" />
          ))}
        </div>
      ) : tickets.length === 0 ? (
        <EmptyState message={t("noData")} action={{ label: t("newTicket"), onClick: handleOpenModal }} />
      ) : (
        <div className="space-y-2">
          {tickets.map((tk: any) => (
            <ListItemCard
              key={tk.id}
              icon={<TicketIcon size={16} />}
              title={tk.title}
              subtitle={formatCategoryText(tk.category)}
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

      {/* Ticket Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-white dark:bg-[#151D12] rounded-2xl border border-[#E7E9E4] dark:border-[#222E1A] overflow-hidden shadow-2xl animate-scale-up">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E7E9E4] dark:border-[#222E1A] bg-[#F9FAF8] dark:bg-[#1B2517]">
              <h3 className="font-semibold text-base text-[#1A1F1C] dark:text-[#F0F2EF]">
                {t("newTicket")}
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

              {/* Title */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  {t("title")} *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Soil testing kit required"
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  {t("category")}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {t(cat.labelKey)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Farmer dropdown (dynamic list) */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  {t("farmers")} (Optional)
                </label>
                <select
                  value={farmerId}
                  onChange={(e) => setFarmerId(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                >
                  <option value="">-- General Ticket (No Farmer) --</option>
                  {farmersList.map((f: any) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.village})
                    </option>
                  ))}
                </select>
              </div>

              {/* SLA Hours */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  SLA Hours
                </label>
                <input
                  type="number"
                  min="1"
                  max="720"
                  value={slaHours}
                  onChange={(e) => setSlaHours(e.target.value)}
                  placeholder="48"
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  {t("description")}
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter details about this ticket..."
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                />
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
