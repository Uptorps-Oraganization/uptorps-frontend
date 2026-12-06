import type { SettingsStoreType } from "@/typesnschemas/types/StoreTypes";
import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";

const settingsStore = create<SettingsStoreType>((set) => ({
  showTwoFactorAuthSetupDialog: false,
  setShowTwoFactorAuthSetupDialog: () => set((state) => ({ showTwoFactorAuthSetupDialog: !state.showTwoFactorAuthSetupDialog })),

  resetSettingsStoreState: () =>
    set({
      showTwoFactorAuthSetupDialog: false,
    }),
}));

export const useSettingsStore = () =>
  settingsStore(
    useShallow((state) => ({
      showTwoFactorAuthSetupDialog: state.showTwoFactorAuthSetupDialog,
      setShowTwoFactorAuthSetupDialog: state.setShowTwoFactorAuthSetupDialog,

      resetSettingsStoreState: state.resetSettingsStoreState,
    })),
  );
