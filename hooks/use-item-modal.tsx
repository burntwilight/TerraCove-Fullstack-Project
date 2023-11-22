import { create } from 'zustand'

interface useItemModalInterface {
    isOpen: boolean
    onOpen: () => void
    onClose: () => void
}

export const useItemModal = create<useItemModalInterface> ((set) => ({
    isOpen: false,
    onOpen: () => set({ isOpen: true }),
    onClose: () => set({ isOpen: false })
}))