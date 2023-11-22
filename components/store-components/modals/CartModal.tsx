
const CartModal = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 bg-black bg-opacity-50">
            <div className="bg-white p-8 rounded-lg shadow-lg w-96">
                <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
                {/* Replace the following with your actual list of items */}
                <ul>
                    <li className="flex items-center justify-between mb-4">
                        <div className="flex-shrink-0">
                            {/* Add your item image here */}
                            <img src="item-image.jpg" alt="Item" className="w-12 h-12 object-cover rounded-md" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium">Product Name</p>
                            <p className="text-gray-500">Quantity: 1</p>
                        </div>
                        <div className="text-sm font-medium">$99.99</div>
                    </li>
                    {/* Repeat the above structure for each item */}
                </ul>
                <div className="mt-8 flex justify-between items-center">
                    <p className="text-lg font-bold">Total: $199.98</p>
                    <button className="bg-indigo-500 text-white px-4 py-2 rounded-md">Checkout</button>
                </div>
            </div>
        </div>
    );
};

export default CartModal;
