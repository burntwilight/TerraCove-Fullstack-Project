'use client';

import { useEffect, useState } from 'react';

import Container from '@/components/shadcn-ui/container';
import useCart from '@/hooks/use-cart';
import Summary from '@/components/store-components/cart/Summary';
import CartItem from '@/components/store-components/cart/CartItem';
import NextBreadcrumb from '@/components/ui/BreadCrumbs';

export const revalidate = 0;

const CartPage = () => {
    const [isMounted, setIsMounted] = useState(false);
    const cart = useCart();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null;
    }

    return (
        <Container>
            <div className='p-6 '>
                <div className='bread-remove-margin-first'>
                    <NextBreadcrumb
                        homeElement={'Home'}
                        separator={<span className='text-foreground'>|</span>}
                        containerClasses='flex'
                        listClasses='hover:underline mx-2 text-foreground'
                        capitalizeLinks
                    />
                </div>
                <div className='py-16 '>
                    <h1 className='text-3xl font-bold text-foreground'>
                        Shopping Cart
                    </h1>
                    <div className='mt-12 lg:grid lg:grid-cols-12 lg:items-start gap-x-12'>
                        <div className='lg:col-span-7'>
                            {cart.items.length === 0 && (
                                <p className='text-muted'>
                                    No items added to cart.
                                </p>
                            )}
                            <ul>
                                {cart.items.map((item) => (
                                    <CartItem key={item.id} data={item} />
                                ))}
                            </ul>
                        </div>
                        <Summary />
                    </div>
                </div>
            </div>
        </Container>
    );
};

export default CartPage;
