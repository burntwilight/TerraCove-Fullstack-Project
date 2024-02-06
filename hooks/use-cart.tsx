import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { toast } from 'react-hot-toast';

import { Items } from '@prisma/client';

interface CartStore {
    items: Items[];
    addItem: (data: Items) => void;
    removeItem: (id: string) => void;
    removeAll: () => void;
}

const useCart = create(
    persist<CartStore>(
        (set, get) => ({
            items: [],
            addItem: (data: Items) => {
                const currentItems = get().items;
                const existingItem = currentItems.find(
                    (item) => item.id === data.id
                );

                if (existingItem) {
                    return toast.error('Item already in cart.');
                }

                set({ items: [...get().items, data] });
                toast.success('Item added to cart.');
            },
            removeItem: (id: string) => {
                set({
                    // @ts-ignore
                    items: [...get().items.filter((item) => item.id !== id)],
                });
                toast.success('Item removed from cart.');
            },
            removeAll: () => set({ items: [] }),
        }),
        {
            name: 'cart-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);

export default useCart;
