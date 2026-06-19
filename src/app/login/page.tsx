"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useAppStore } from "@/lib/store/appStore";
import { Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const setAuthenticated = useAppStore((s) => s.setAuthenticated);
  const setPartner = useAppStore((s) => s.setPartner);
  const setLanguage = useAppStore((s) => s.setLanguage);

  const [step, setStep] = useState<"phone" | "otp" | "profile">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");

  const handleSendOTP = () => {
    if (phone.length >= 10) setStep("otp");
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      // Just simulate demo login and go straight to dashboard
      setPartner({
        id: 1,
        name: "Ramesh Patel",
        district: "Ahmedabad",
        taluka: "Daskroi",
        tier: "Core Leader — Ace Rank",
      });
      setAuthenticated(true);
      router.replace("/");
    }
  };

  const toggleLang = () => {
    const next = i18n.language === "hi" ? "en" : "hi";
    i18n.changeLanguage(next);
    setLanguage(next as "en" | "hi");
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] dark:bg-[#12180F] flex flex-col">
      <div className="flex justify-end p-4">
        <button
          onClick={toggleLang}
          className="px-3 py-1.5 rounded-full bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] text-xs font-medium text-[#1A1F1C] dark:text-[#F0F2EF]"
        >
          {i18n.language === "hi" ? "English" : "हिंदी"}
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-[#E7E9E4] dark:border-transparent mb-8 flex items-center justify-center transition-all duration-300 hover:shadow-md hover:scale-[1.03] active:scale-[0.98]">
          <img
            src="/logo.jpg"
            alt="Gramology Logo"
            className="h-12 w-auto object-contain"
          />
        </div>
        <h1 className="text-2xl font-bold text-[#1A1F1C] dark:text-[#F0F2EF] text-center">{t("welcome")}</h1>
        <p className="mt-2 text-sm text-[#6B7280] dark:text-[#9CA3AF] text-center">{t("partnerAppDesc")}</p>

        <div className="w-full max-w-sm mt-8 space-y-4">
          {step === "phone" && (
            <>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t("enterPhone")}
                  className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20"
                />
              </div>
              <button
                onClick={handleSendOTP}
                className="w-full py-3 rounded-xl bg-[#1F7A38] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#145C29] transition-colors"
              >
                {t("sendOTP")} <ArrowRight size={16} />
              </button>
            </>
          )}

          {step === "otp" && (
            <>
              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder={t("enterOTP")}
                maxLength={6}
                className="w-full px-4 py-3 text-sm rounded-xl border border-[#E7E9E4] dark:border-[#2A3324] bg-white dark:bg-[#1B2318] text-[#1A1F1C] dark:text-[#F0F2EF] outline-none focus:ring-2 focus:ring-[#1F7A38]/20 text-center tracking-[0.5em]"
              />
              <button
                onClick={handleVerifyOTP}
                className="w-full py-3 rounded-xl bg-[#1F7A38] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#145C29] transition-colors"
              >
                {t("verify")} <CheckCircle2 size={16} />
              </button>
              <button className="w-full text-xs text-[#1F7A38] font-medium">{t("resendOTP")}</button>
            </>
          )}


        </div>
      </div>
    </div>
  );
}
