'use client'

import axios from 'axios'
import Image from 'next/image';
import Backdrop from '../navbar/mobile-navbar/Backdrop';
import useCart from "@/hooks/use-cart";
import { toast } from "react-hot-toast";

interface CartModalProps {
    isOpen: boolean,
    onClose: () => void
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
    const cart = useCart()
    const items = useCart((state) => state.items);
    const removeAll = useCart((state) => state.removeAll);

    const handleClose = () => {
        onClose()
    }


    const handleCheckout = async (e: any) => {
        e.preventDefault()
        const { data } = await axios.post('/api/payment', 
        {
            priceId: items.map((item) => item.id)
        },
        )
        window.location.assign(data)
    }


    return (
        <div 
            className={`fixed top-0 left-0 w-full h-full flex items-center justify-center z-0 ${isOpen ? 'block' : 'hidden'}`}
        >
            <Backdrop
                onClick={handleClose}
            />
            <div className="bg-white p-8 rounded-lg shadow-lg w-96 z-10">
                <div className="flex justify-end">
                    <button 
                        className="text-gray-500 hover:text-gray-700" 
                        onClick={handleClose}
                    >
                        <span className="text-2xl">&times;</span>
                    </button>
                </div>
                <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
                <ul>
                    {}
                    <li className="flex items-center justify-between mb-4">
                        <Image 
                            src='/images/nature/2.jpg'
                            className='rounded'
                            height={100}
                            width={100}
                            alt='Product image'
                        />
                    </li>
                </ul>
                <div className="mt-8 flex justify-between items-center">
                    <p className="text-lg font-bold">Total: $199.98</p>
                    <button 
                        className="bg-orange-900 text-white px-4 py-2 rounded-md"
                        onClick={handleCheckout}
                    >
                        Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartModal;