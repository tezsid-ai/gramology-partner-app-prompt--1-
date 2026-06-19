"use client";

import { useTranslation } from "react-i18next";
import { useAppStore } from "@/lib/store/appStore";
import { MapPin, Award, Shield, Phone } from "lucide-react";

export default function ProfilePage() {
  const { t } = useTranslation();
  const partner = useAppStore((s) => s.partner);

  return (
    <div className="p-4 space-y-4">
      <div className="flex flex-col items-center py-6">
        <div className="w-20 h-20 rounded-full bg-[#E6F4E9] flex items-center justify-center text-[#1F7A38] text-2xl font-bold">
          {partner?.name?.charAt(0) || "P"}
        </div>
        <h1 className="mt-3 text-lg font-semibold text-[#1A1F1C] dark:text-[#F0F2EF]">{partner?.name || "Partner"}</h1>
        <div className="flex items-center gap-1 mt-1 text-sm text-[#6B7280] dark:text-[#9CA3AF]">
          <MapPin size={14} />
          <span>{partner?.district || "District"}{partner?.taluka ? `, ${partner.taluka}` : ""}</span>
        </div>
        <span className="mt-2 px-3 py-1 rounded-full bg-[#FDE8DD] text-[#F2641A] text-xs font-medium flex items-center gap-1">
          <Award size={12} /> {partner?.tier || "Partner"}
        </span>
      </div>

      <div className="space-y-2">
        {[
          { icon: Shield, label: t("kyc"), value: t("verified") },
          { icon: MapPin, label: t("district"), value: partner?.district || "—" },
          { icon: MapPin, label: t("taluka"), value: partner?.taluka || "—" },
          { icon: Phone, label: t("phone"), value: "+91 98765 43210" },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324]">
            <div className="w-9 h-9 rounded-lg bg-[#E6F4E9] text-[#1F7A38] flex items-center justify-center">
              <item.icon size={16} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{item.label}</p>
              <p className="text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF]">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
