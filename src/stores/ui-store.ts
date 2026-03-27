import { create } from "zustand";

export type UserSection = "login" | "signup" | "mypage";

export type AdminSection =
  | "dashboard"
  | "products"
  | "refresh"
  | "logs"
  | "notifications";

type UiState = {
  userSection: UserSection;
  adminSection: AdminSection;
  setUserSection: (section: UserSection) => void;
  setAdminSection: (section: AdminSection) => void;
};

export const useUiStore = create<UiState>((set) => ({
  userSection: "login",
  adminSection: "dashboard",
  setUserSection: (userSection) => set({ userSection }),
  setAdminSection: (adminSection) => set({ adminSection }),
}));
