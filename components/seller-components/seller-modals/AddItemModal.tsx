'use client'

const AddItemModal = () => {
    const closeModalFunction = () => {
        return
    }

    return (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 bg-black bg-opacity-50">
            <div className="bg-white p-8 rounded-lg shadow-lg w-96">
                <h2 className="text-2xl font-bold mb-4">Add Item for Sale</h2>
                <form>
                    <div className="mb-4">
                        <label htmlFor="itemName" className="block text-sm font-medium text-gray-600">Item Name</label>
                        <input type="text" id="itemName" name="itemName" className="mt-1 p-2 w-full border border-gray-300 rounded-md" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="itemPrice" className="block text-sm font-medium text-gray-600">Price</label>
                        <input type="text" id="itemPrice" name="itemPrice" className="mt-1 p-2 w-full border border-gray-300 rounded-md" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="itemDescription" className="block text-sm font-medium text-gray-600">Description</label>
                        <textarea id="itemDescription" name="itemDescription" rows="3" className="mt-1 p-2 w-full border border-gray-300 rounded-md"></textarea>
                    </div>
                    <div className="mt-8 flex justify-between items-center">
                        <button type="submit" className="bg-indigo-500 text-white px-4 py-2 rounded-md">Add Item</button>
                        <button type="button" className="text-gray-500 hover:text-gray-700" onClick={() => closeModalFunction()}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddItemModal;