'use client'

import axios from 'axios'
import Image from 'next/image';
import { useState } from 'react'

const CartModal = () => {
    const [isOpen, setIsOpen] = useState(false)


    const handleClose = () => {
        setIsOpen(!isOpen)
    }


    const handleCheckout = async (e: any) => {
        e.preventDefault()
        const { data } = await axios.post('/api/payment', 
        {
            priceId: 'price_1ODyopHy9nDt08d7pP3hID1g'
        },
        {
            headers: {
                'Content-Type': 'application/json'
            },
        }
        )
        window.location.assign(data)
    }


    return (
        <div className={`fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 bg-black bg-opacity-50 ${isOpen ? 'block' : 'hidden'}`}>
            <div className="bg-white p-8 rounded-lg shadow-lg w-96">
                <div className="flex justify-end">
                    <button 
                        className="text-gray-500 hover:text-gray-700" 
                        onClick={handleClose}
                    >
                        <span className="text-2xl">&times;</span>
                    </button>
                </div>
                <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
                {/* Replace the following with your actual list of items */}
                <ul>
                    <li className="flex items-center justify-between mb-4">
                        {/* ... */}
                        <Image 
                            src='/images/nature/2.jpg'
                            className='rounded'
                            height={48}
                            width={48}
                            alt='Product image'
                        />
                    </li>
                    {/* Repeat the above structure for each item */}
                </ul>
                <div className="mt-8 flex justify-between items-center">
                    <p className="text-lg font-bold">Total: $199.98</p>
                    <button 
                        className="bg-indigo-500 text-white px-4 py-2 rounded-md"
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