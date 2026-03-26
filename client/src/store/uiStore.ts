import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface UiState {
  // ── AI Panel ──────────────────────────────
  isAiPanelOpen: boolean
  toggleAiPanel: () => void
  openAiPanel: () => void
  closeAiPanel: () => void

  // ── Mobile Nav ────────────────────────────
  isMobileMenuOpen: boolean
  toggleMobileMenu: () => void

  // ── Settings modal ────────────────────────
  isSettingsOpen: boolean
  toggleSettings: () => void
}

export const useUiStore = create<UiState>()(
  devtools(
    (set) => ({
      isAiPanelOpen:    false,
      isMobileMenuOpen: false,
      isSettingsOpen:   false,

      toggleAiPanel:    () => set((s) => ({ isAiPanelOpen: !s.isAiPanelOpen })),
      openAiPanel:      () => set({ isAiPanelOpen: true }),
      closeAiPanel:     () => set({ isAiPanelOpen: false }),

      toggleMobileMenu: () => set((s) => ({ isMobileMenuOpen: !s.isMobileMenuOpen })),

      toggleSettings:   () => set((s) => ({ isSettingsOpen: !s.isSettingsOpen })),
    }),
    { name: 'UiStore' }
  )
)
