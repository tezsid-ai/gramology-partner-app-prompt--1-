"use client";

import { useTranslation } from "react-i18next";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Download, FileText } from "lucide-react";

const purchaseData = [
  { month: "Jan", volume: 1200 },
  { month: "Feb", volume: 1900 },
  { month: "Mar", volume: 1500 },
  { month: "Apr", volume: 2200 },
  { month: "May", volume: 2800 },
  { month: "Jun", volume: 2400 },
];

const farmerGrowth = [
  { month: "Jan", count: 45 },
  { month: "Feb", count: 62 },
  { month: "Mar", count: 78 },
  { month: "Apr", count: 95 },
  { month: "May", count: 120 },
  { month: "Jun", count: 145 },
];

export default function ReportsPage() {
  const { t } = useTranslation();

  return (
    <div className="p-4 space-y-6">
      <SectionHeader title={t("reports")} />

      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center gap-2 p-3 rounded-xl bg-[#1F7A38] text-white text-sm font-medium hover:bg-[#145C29] transition-colors">
          <FileText size={16} /> {t("downloadPDF")}
        </button>
        <button className="flex items-center gap-2 p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF] hover:bg-gray-50 dark:hover:bg-[#2A3324] transition-colors">
          <Download size={16} /> {t("downloadCSV")}
        </button>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-[#1A1F1C] dark:text-[#F0F2EF] mb-3">{t("purchaseVolume")}</h3>
        <div className="h-48 bg-white dark:bg-[#1B2318] rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] p-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={purchaseData}>
              <XAxis dataKey="month" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="volume" fill="#1F7A38" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-[#1A1F1C] dark:text-[#F0F2EF] mb-3">{t("farmerGrowth")}</h3>
        <div className="h-48 bg-white dark:bg-[#1B2318] rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] p-3">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={farmerGrowth}>
              <XAxis dataKey="month" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#F2641A" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
