'use client'

import { IoBagOutline } from "react-icons/io5";
import { useState } from 'react'
import CartModal from "../modals/CartModal";


const CartButton = () => {

    const [cartIsOpen, setCartIsOpen] = useState(false)

    const handleClick = () => {
        setCartIsOpen(!cartIsOpen)
    }

    const [itemCount, setItemCount] = useState(10)

    return (
        <>
            <button 
                className="text-black h-5 w-5 flex justify-center items-center relative"
                onClick={handleClick}
            >
                <IoBagOutline size={22} />
                {itemCount && <span className="text-sm font-bold absolute bottom-[-35%] right-[-30%]">{itemCount}</span>}
            </button>
            <CartModal 
                isOpen={cartIsOpen}
                onClose={handleClick}
            />
        </>
    );
}
 
export default CartButton;