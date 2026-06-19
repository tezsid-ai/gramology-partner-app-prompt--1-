"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import {
  Truck,
  RotateCcw,
  BarChart3,
  User,
  Settings,
  ChevronRight,
  LogOut,
  Languages,
  Moon,
} from "lucide-react";
import { useAppStore } from "@/lib/store/appStore";
import { useTheme } from "next-themes";

const menuItems = [
  { href: "/more/logistics", labelKey: "logisticsMappin", icon: Truck, color: "text-[#1C5FA8] bg-[#E3EDF7]" },
  { href: "/more/refunds", labelKey: "refunds", icon: RotateCcw, color: "text-[#F2641A] bg-[#FDE8DD]" },
  { href: "/more/reports", labelKey: "reports", icon: BarChart3, color: "text-[#1F7A38] bg-[#E6F4E9]" },
  { href: "/more/profile", labelKey: "profile", icon: User, color: "text-[#1F7A38] bg-[#E6F4E9]" },
  { href: "/more/settings", labelKey: "settings", icon: Settings, color: "text-[#6B7280] bg-gray-100" },
];

export default function MorePage() {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const setLanguage = useAppStore((s) => s.setLanguage);
  const setAuthenticated = useAppStore((s) => s.setAuthenticated);

  const toggleLang = () => {
    const next = i18n.language === "hi" ? "en" : "hi";
    i18n.changeLanguage(next);
    setLanguage(next as "en" | "hi");
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-lg font-semibold text-[#1A1F1C] dark:text-[#F0F2EF]">{t("more")}</h1>

      <div className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] transition-transform active:scale-[0.98]"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.color}`}>
                <Icon size={18} />
              </div>
              <span className="flex-1 text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF]">{t(item.labelKey)}</span>
              <ChevronRight size={16} className="text-[#6B7280]" />
            </Link>
          );
        })}
      </div>

      <div className="p-3 rounded-xl bg-white dark:bg-[#1B2318] border border-[#E7E9E4] dark:border-[#2A3324] space-y-2">
        <button
          onClick={toggleLang}
          className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-[#2A3324] transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-[#E6F4E9] text-[#1F7A38] flex items-center justify-center">
            <Languages size={18} />
          </div>
          <span className="flex-1 text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF]">{t("language")}</span>
          <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{i18n.language === "hi" ? "हिंदी" : "English"}</span>
        </button>
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-[#2A3324] transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#2A3324] text-[#6B7280] dark:text-[#9CA3AF] flex items-center justify-center">
            <Moon size={18} />
          </div>
          <span className="flex-1 text-sm font-medium text-[#1A1F1C] dark:text-[#F0F2EF]">{t("theme")}</span>
          <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{theme === "dark" ? t("dark") : t("light")}</span>
        </button>
      </div>

      <button
        onClick={() => setAuthenticated(false)}
        className="w-full flex items-center gap-3 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-[#D64545] transition-transform active:scale-[0.98]"
      >
        <LogOut size={18} />
        <span className="text-sm font-medium">{t("logout")}</span>
      </button>
    </div>
  );
}
