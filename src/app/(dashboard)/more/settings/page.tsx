"use client";

import { useTranslation } from "react-i18next";
import { useTheme } from "next-themes";
import { useAppStore } from "@/lib/store/appStore";
import { Bell, Contrast, Globe, Info, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, setSyncStatus, syncStatus } = useAppStore();

  const toggleLang = () => {
    const next = language === "hi" ? "en" : "hi";
    i18n.changeLanguage(next);
    setLanguage(next);
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-lg font-semibold text-[#1A1F1C] dark:text-[#F0F2EF]">{t("settings")}</h1>

      <div className="space-y-2">
        <button onClick={toggleLang} className="w-full flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] text-left active:scale-[0.98] transition-transform">
          <Globe size={18} className="text-[#1F7A38]" />
          <div className="flex-1">
            <p className="text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF]">{t("language")}</p>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{language === "hi" ? "हिंदी" : "English"}</p>
          </div>
        </button>

        <div className="p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324]">
          <p className="text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF] mb-2">{t("theme")}</p>
          <div className="flex gap-2">
            {(["light", "dark", "system"] as const).map((tKey) => (
              <button
                key={tKey}
                onClick={() => setTheme(tKey)}
                className={cn(
                  "flex-1 py-2 text-xs font-medium rounded-lg border transition-colors",
                  theme === tKey
                    ? "bg-[#1F7A38] text-white border-[#1F7A38]"
                    : "bg-transparent text-[#6B7280] dark:text-[#9CA3AF] border-[#E7E9E4] dark:border-[#2A3324]"
                )}
              >
                {t(tKey)}
              </button>
            ))}
          </div>
        </div>

        <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] text-left active:scale-[0.98] transition-transform">
          <Bell size={18} className="text-[#1C5FA8]" />
          <span className="text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF]">{t("notificationPreferences")}</span>
        </button>

        <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] text-left active:scale-[0.98] transition-transform">
          <Contrast size={18} className="text-[#C99A52]" />
          <span className="text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF]">{t("highContrast")}</span>
        </button>

        <button
          onClick={() => setSyncStatus(syncStatus === "syncing" ? "synced" : "syncing")}
          className="w-full flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] text-left active:scale-[0.98] transition-transform"
        >
          <Info size={18} className="text-[#6B7280]" />
          <div className="flex-1">
            <p className="text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF]">{t("syncStatus")}</p>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{t(syncStatus)}</p>
          </div>
        </button>

        <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] text-left active:scale-[0.98] transition-transform">
          <HelpCircle size={18} className="text-[#6B7280]" />
          <span className="text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF]">{t("contactSupport")}</span>
        </button>

        <div className="p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324]">
          <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{t("appVersion")}: 1.0.0</p>
        </div>
      </div>
    </div>
  );
}
