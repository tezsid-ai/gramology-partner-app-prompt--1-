import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  language: "en" | "hi";
  setLanguage: (lang: "en" | "hi") => void;
  partner: {
    id: number;
    name: string;
    district: string;
    taluka?: string;
    tier: string;
    photoUrl?: string;
  } | null;
  setPartner: (partner: AppState["partner"]) => void;
  isAuthenticated: boolean;
  setAuthenticated: (val: boolean) => void;
  syncStatus: "synced" | "syncing" | "offline";
  setSyncStatus: (status: AppState["syncStatus"]) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: "en",
      setLanguage: (lang) => set({ language: lang }),
      partner: null,
      setPartner: (partner) => set({ partner }),
      isAuthenticated: false,
      setAuthenticated: (val) => set({ isAuthenticated: val }),
      syncStatus: "synced",
      setSyncStatus: (status) => set({ syncStatus: status }),
    }),
    { name: "gramology-app-store" }
  )
);
