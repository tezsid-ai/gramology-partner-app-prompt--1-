"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Home,
  Users,
  Wallet,
  Ticket,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/store/appStore";

const navItems = [
  { href: "/", labelKey: "dashboard", icon: Home },
  { href: "/farmers", labelKey: "farmers", icon: Users },
  { href: "/wallet", labelKey: "wallet", icon: Wallet },
  { href: "/tickets", labelKey: "tickets", icon: Ticket },
  { href: "/more", labelKey: "more", icon: MoreHorizontal },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useTranslation();
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-[#FAFAF7] dark:bg-[#12180F] text-[#1A1F1C] dark:text-[#F0F2EF]">
      {/* Sticky Header */}
      <header className="sticky top-0 bg-white/80 dark:bg-[#1B2318]/80 backdrop-blur-md border-b border-[#E7E9E4] dark:border-[#2A3324] z-40 transition-colors">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="group flex items-center transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="bg-white px-3 py-1.5 rounded-xl shadow-sm border border-[#E7E9E4] dark:border-transparent flex items-center justify-center">
              <img
                src="/logo.jpg"
                alt="Gramology Logo"
                className="h-6 w-auto object-contain"
              />
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#1F7A38] dark:bg-[#52C471] animate-pulse" />
            <span className="text-[11px] font-semibold tracking-wider uppercase text-[#1D6F33] dark:text-[#52C471]">
              Partner Portal
            </span>
          </div>
        </div>
      </header>

      <main className="pb-24 max-w-3xl mx-auto">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-[#1B2318] border-t border-[#E7E9E4] dark:border-[#2A3324] z-50">
        <div className="max-w-3xl mx-auto flex justify-around items-center h-16">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 w-16 h-14 rounded-xl transition-colors",
                  isActive
                    ? "text-[#1F7A38]"
                    : "text-[#6B7280] dark:text-[#9CA3AF]"
                )}
              >
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 2}
                  className={cn(isActive && "fill-[#E6F4E9]")}
                />
                <span className="text-[10px] font-medium">{t(item.labelKey)}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
