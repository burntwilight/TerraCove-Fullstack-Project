'use client';

import axios from 'axios';
import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

import { Button } from '@/components/shadcn-ui/button';
import Currency from '@/components/shadcn-ui/currency';
import useCart from '@/hooks/use-cart';
import { toast } from 'react-hot-toast';

const Summary = () => {
    const searchParams = useSearchParams();
    const items = useCart((state) => state.items);
    const removeAll = useCart((state) => state.removeAll);

    useEffect(() => {
        if (searchParams.get('success')) {
            toast.success('Payment completed.');
            removeAll();
        }

        if (searchParams.get('canceled')) {
            toast.error('Something went wrong.');
        }
    }, [searchParams, removeAll]);

    const totalPrice = items.reduce((total, item) => {
        return total + Number(item.price);
    }, 0);

    const handleCheckoutButtonClick = async () => {
        const response = await axios.post(`/api/payment`, {
            itemIds: items.map((item) => item.id),
        });

        window.location = response.data.url;
    };

    return (
        <div className='mt-16 rounded-lg bg-background px-4 py-6 sm:p-6 lg:col-span-5 lg:mt-0 lg:p-8'>
            <h2 className='text-lg font-medium text-foreground'>
                Order summary
            </h2>
            <div className='mt-2'>
                <ul>
                    {items.map((item) => (
                        <li key={item.id} className='flex items-center'>
                            {/* <span>{item.quantity}</span> */}
                            <span className='flex-1 '>
                                <span className='text-xs'>{'x 1'}</span>{' '}
                                {item.name}
                            </span>
                            <Currency value={item.price} />
                        </li>
                    ))}
                </ul>
            </div>
            <div className='mt-6 space-y-4'>
                <div className='flex items-center justify-between border-t border-foreground pt-4'>
                    <div className='text-base font-medium text-foreground'>
                        Order total
                    </div>
                    <Currency value={totalPrice} />
                </div>
            </div>
            <Button
                onClick={handleCheckoutButtonClick}
                disabled={items.length === 0}
                className='w-full mt-6'
            >
                Checkout
            </Button>
        </div>
    );
};

export default Summary;
