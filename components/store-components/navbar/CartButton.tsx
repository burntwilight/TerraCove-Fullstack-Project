'use client'

import { IoBagOutline } from "react-icons/io5";
import { useState } from 'react'
import CartModal from "../modals/CartModal";

const CartButton = () => {

    const [cartIsOpen, setCartIsOpen] = useState(false)

    const handleClick = () => {
        setCartIsOpen(!cartIsOpen)
        console.log(cartIsOpen)
    }

    return (
        <>
            <button 
                className="text-black h-5 w-5 flex justify-center items-center"
                onClick={handleClick}
            >
                <IoBagOutline size={22} />
            </button>
            <CartModal 
                isOpen={cartIsOpen}
                onClose={handleClick}
            />
        </>
    );
}
 
export default CartButton;