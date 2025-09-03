import { create } from "zustand"

interface ModalState {
  loginModalOpen: boolean
  openLogin: () => void
  closeLogin: () => void
}

export const useModalStore = create<ModalState>((set) => ({
  loginModalOpen: false,
  openLogin: () => set({ loginModalOpen: true }),
  closeLogin: () => set({ loginModalOpen: false }),
}))
