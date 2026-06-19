"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { RotateCcw, Plus, X, Loader2 } from "lucide-react";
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

const MOCK_PURCHASES = [
  { id: 1, label: "Purchase #1 (Wheat - Mohan Singh - ₹27,000)", maxAmount: 27000 },
  { id: 2, label: "Purchase #2 (Cotton - Lakhan Yadav - ₹49,600)", maxAmount: 49600 },
  { id: 3, label: "Purchase #3 (Groundnut - Suresh Patel - ₹30,000)", maxAmount: 30000 },
  { id: 4, label: "Purchase #4 (Rice - Prakash Meena - ₹31,500)", maxAmount: 31500 },
  { id: 5, label: "Purchase #5 (Rice - Mohan Singh - ₹18,000)", maxAmount: 18000 },
];

export default function RefundsPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [purchaseId, setPurchaseId] = useState("1");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [formError, setFormError] = useState("");

  const { data, isLoading } = useQuery({ queryKey: ["refunds"], queryFn: fetchRefunds });
  const refunds = data?.refunds || [];

  const handleOpenModal = () => {
    setPurchaseId("1");
    setAmount("");
    setReason("");
    setFormError("");
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      setFormError("Please enter a valid amount");
      return;
    }
    if (!reason.trim()) {
      setFormError("Reason is required");
      return;
    }

    const selected = MOCK_PURCHASES.find((p) => p.id === parseInt(purchaseId));
    if (selected && parseFloat(amount) > selected.maxAmount) {
      setFormError(`Amount cannot exceed the total purchase value (${formatCurrency(selected.maxAmount)})`);
      return;
    }

    setIsSubmitting(true);
    setFormError("");

    try {
      const res = await fetch("/api/refunds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          purchaseId: parseInt(purchaseId),
          amount: parseFloat(amount).toString(),
          reason,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to submit refund request");
      }

      await queryClient.invalidateQueries({ queryKey: ["refunds"] });
      // Invalidate dashboard stats since refunds count changes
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
      <SectionHeader title={t("refunds")} />

      <button 
        onClick={handleOpenModal}
        className="w-full py-3 rounded-xl bg-[#1F7A38] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#145C29] transition-colors"
      >
        <Plus size={16} /> {t("newRefund")}
      </button>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-gray-100 dark:bg-[#1B2318] animate-pulse" />
          ))}
        </div>
      ) : refunds.length === 0 ? (
        <EmptyState message={t("noData")} action={{ label: t("newRefund"), onClick: handleOpenModal }} />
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

      {/* Refund Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-white dark:bg-[#151D12] rounded-2xl border border-[#E7E9E4] dark:border-[#222E1A] overflow-hidden shadow-2xl animate-scale-up">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E7E9E4] dark:border-[#222E1A] bg-[#F9FAF8] dark:bg-[#1B2517]">
              <h3 className="font-semibold text-base text-[#1A1F1C] dark:text-[#F0F2EF]">
                {t("newRefund")}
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

              {/* Purchase Selection */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  Select Purchase *
                </label>
                <select
                  value={purchaseId}
                  onChange={(e) => setPurchaseId(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                >
                  {MOCK_PURCHASES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Refund Amount */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  {t("amount")} (₹) *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 5000"
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                />
              </div>

              {/* Reason */}
              <div>
                <label className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                  {t("reason")} *
                </label>
                <textarea
                  required
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g. Grade dispute - farmer claims Grade A instead of B"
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
