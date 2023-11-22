import { create } from 'zustand'

interface useItemModalInterface {
    isOpen: boolean
    onOpen: () => {}
    onClose: () => {}
}

export const useItemModal = create<useItemModalInterface> ((set) => ({
    isOpen: false,
    onOpen: () => set({ isOpen: true }),
    onClose: () => set({ isOpen: false })
}))