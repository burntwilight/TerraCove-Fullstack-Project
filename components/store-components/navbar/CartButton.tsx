'use client';

import { IoBagOutline } from 'react-icons/io5';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import useCart from '@/hooks/use-cart';
import CartModal from '../modals/CartModal';

const CartButton = () => {
    // const [cartIsOpen, setCartIsOpen] = useState(false)

    // const handleClick = () => {
    //     setCartIsOpen(!cartIsOpen)
    // }

    const router = useRouter();

    const cart = useCart();

    const handleClick = () => {
        router.push('/cart');
    };

    return (
        <>
            <button
                className='text-foreground h-5 w-5 flex justify-center items-center relative '
                onClick={handleClick}
            >
                <IoBagOutline size={22} className='text-foreground hover:text-muted-foreground transition-colors' />
                {cart.items.length > 0 && (
                    <span className='w-5 h-5 rounded-full text-[10px] bg-foreground text-background font-bold flex items-center justify-center absolute bottom-[-40%] right-[-40%] overflow-hidden whitespace-nowrap'>
                        {cart.items.length < 100 ? cart.items.length : '99+'}
                    </span>
                )}
            </button>

            {/* <CartModal 
                isOpen={cartIsOpen}
                onClose={handleClick}
            /> */}
        </>
    );
};

export default CartButton;
