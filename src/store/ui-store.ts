import { create } from "zustand";

interface UiState {
  /** Whether the mobile navigation sheet is open. */
  isMobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  toggleMobileNav: () => void;
}

/**
 * App-shell UI state that doesn't belong to any single component.
 * Intentionally minimal at this stage — algorithm/visualization state
 * will get its own store(s) once that work begins.
 */
export const useUiStore = create<UiState>((set) => ({
  isMobileNavOpen: false,
  setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),
  toggleMobileNav: () =>
    set((state) => ({ isMobileNavOpen: !state.isMobileNavOpen })),
}));
