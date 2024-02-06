'use client';

import Image from 'next/image';
import toast from 'react-hot-toast';
import { useSearchParams } from 'next/navigation';

import { Button } from '@/components/shadcn-ui/button';
import useCart from '@/hooks/use-cart';
import { Items } from '@prisma/client';

interface ProductInformationPageProps {
    data: Items;
}

const ProductInformationPage: React.FC<ProductInformationPageProps> = ({
    data,
}) => {
    const cart = useCart();

    const handleAddToCart = async (e: React.MouseEvent) => {
        e.stopPropagation();

        try {
            cart.addItem(data);
        } catch (error) {
            toast.error('Failed to add to cart.');
        }
    };
    // TODO: ADD SIZES
    return (
        <main className='w-full min-h-screen bg-background min-w-[300px] overflow-x-hidden'>
            <div className='md:w-5/6 mx-auto flex flex-col md:flex-row p-6 lg:p-12'>
                <Image
                    src={data.imageUrl}
                    width={450}
                    height={450}
                    alt={data.name}
                    className='rounded-md mb-6 md:mb-0 md:mr-6 md:flex-shrink-0'
                />
                <div className='flex flex-col justify-between flex-1 py-6 px-4 lg:px-8 xl:px-12'>
                    <div className='w-full mb-6'>
                        <h1 className='text-2xl md:text-3xl lg:text-4xl font-semibold'>
                            {data.name}
                        </h1>
                        <h2 className='text-2xl md:text-3xl lg:text-4xl font-semibold'>
                            ${data.price}
                        </h2>
                    </div>
                    <div className='w-full mb-6'>
                        <p className='text-base md:text-lg lg:text-xl'>
                            {data.description}
                        </p>
                        {/* {data.sizes && (
                            <div>
                                <p className='font-semibold mb-2'>
                                    In US sizes
                                </p>
                                <ul className='flex space-x-2'>
                                    {data.sizes.map((size, index) => (
                                        <li
                                            key={index}
                                            className='border border-foreground rounded-md px-2 py-1'
                                        >
                                            {size}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )} */}
                    </div>
                    <Button
                        onClick={handleAddToCart}
                        className='capitalize text-white text-lg md:text-xl lg:text-2xl py-2 px-4 md:py-3 md:px-6 transition duration-300'
                    >
                        Add To Bag
                    </Button>
                </div>
            </div>
        </main>
    );
};

export default ProductInformationPage;
