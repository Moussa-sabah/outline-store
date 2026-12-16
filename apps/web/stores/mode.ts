import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface ModeState {
  mode: "light" | "dark";
  toggleMode: () => void;
}

export const useModeStore = create<ModeState>()(
  persist(
    (set, get) => ({
      mode: "light",
      toggleMode: () => {
        if (get().mode === "light") {
          set({ mode: "dark" });
        } else {
          set({ mode: "light" });
        }
      },
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
