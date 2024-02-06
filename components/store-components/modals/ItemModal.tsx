import Card from '@/components/ui/Card';

interface ItemModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: any;
}

const ItemModal: React.FC<ItemModalProps> = ({ product, isOpen, onClose }) => {
    const handleClose = () => {
        onClose();
    };

    return (
        <div
            className={`fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 bg-black bg-opacity-50 ${
                isOpen ? 'block' : 'hidden'
            }`}
        >
            <div className='bg-white p-8 rounded-lg shadow-lg w-96'>
                <div className='flex justify-end'>
                    <button
                        className='text-gray-500 hover:text-gray-700'
                        onClick={handleClose}
                    >
                        <span className='text-2xl'>&times;</span>
                    </button>
                </div>
                <Card
                    itemName={product.itemName}
                    imageUrl={product}
                    price={product.price}
                    id={0}
                />
            </div>
        </div>
    );
};
export default ItemModal;
