'use client'

import { useState } from 'react'
import axios from 'axios'
import { useItemModal } from '@/hooks/use-item-modal';

interface AddItemModalProps {
    isOpen: boolean,
    onClose: () => void,
    children?: React.ReactNode
} 

const AddItemModal: React.FC<AddItemModalProps> = ({
    isOpen,
    onClose,
    children
}) => {
    const itemModal = useItemModal()
    // console.log(itemModal)
    const onChange = (open: boolean) => {if (!open) {onClose()}}
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        try {
            setLoading(true)

            const response = await axios.post('/api/stores', )
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div 
            className={`fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 bg-black bg-opacity-50 ${isOpen? 'block' : 'hidden'}`}
        >
            <div className="bg-white p-8 rounded-lg shadow-lg w-96">
                <h2 className="text-2xl font-bold mb-4">Add Item for Sale</h2>
                <form>
                    <div className="mb-4">
                        <label htmlFor="itemName" className="block text-sm font-medium text-gray-600">Item Name</label>
                        <input type="text" id="itemName" name="name" className="mt-1 p-2 w-full border border-gray-300 rounded-md" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="itemPrice" className="block text-sm font-medium text-gray-600">Price</label>
                        <input type="text" id="itemPrice" name="price" className="mt-1 p-2 w-full border border-gray-300 rounded-md" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="itemDescription" className="block text-sm font-medium text-gray-600">Description</label>
                        <textarea id="itemDescription" name="description" rows={3} className="mt-1 p-2 w-full border border-gray-300 rounded-md"></textarea>
                    </div>
                    <div className="mt-8 flex justify-between items-center">
                        <button 
                            type="submit" 
                            className="
                            bg-amber-950 
                            text-white 
                            hover:text-black 
                            hover:bg-white border-2 
                            border-teal-100 
                            px-4 
                            py-2 
                            rounded-md 
                            transition-all 
                            duration-300
                            "
                            onClick={handleSubmit}
                        >
                            Add Item
                        </button>
                        <button 
                            type="button" 
                            className="
                            text-gray-500 
                            hover:text-gray-700 
                            transition-all 
                            duration-300
                            " 
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
};

export default AddItemModal;