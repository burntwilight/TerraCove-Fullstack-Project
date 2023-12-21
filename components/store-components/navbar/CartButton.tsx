'use client'

import { IoBagOutline } from "react-icons/io5";
import { useState } from 'react'
import CartModal from "../modals/CartModal";
import { useRouter } from "next/navigation";


const CartButton = () => {
    const router = useRouter()

    // const [cartIsOpen, setCartIsOpen] = useState(false)

    // const handleClick = () => {
    //     setCartIsOpen(!cartIsOpen)
    // }

    const handleClick = () => {
        router.push('/cart')
    }

    const [itemCount, setItemCount] = useState(100)

    return (
        <>
            <button 
                className="text-black h-5 w-5 flex justify-center items-center relative"
                onClick={handleClick}
            >
                <IoBagOutline size={22} />
                {itemCount > 0 && (
                    <span className="w-5 h-5 rounded-full text-[10px] bg-black text-white font-bold flex items-center justify-center absolute bottom-[-40%] right-[-40%] overflow-hidden whitespace-nowrap">
                        {itemCount < 100 ? itemCount : '99+'}
                    </span>
                )}
            </button>

            {/* <CartModal 
                isOpen={cartIsOpen}
                onClose={handleClick}
            /> */}
        </>
    );
}
 
export default CartButton;