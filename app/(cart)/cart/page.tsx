'use client';

import { useEffect, useState } from 'react';

import Container from '@/components/shadcn-ui/container';
import useCart from '@/hooks/use-cart';
import Summary from '@/components/store-components/cart/Summary';
import CartItem from '@/components/store-components/cart/CartItem';
import NextBreadcrumb from '@/components/ui/BreadCrumbs';
import { adds } from '@/constants/addsData';
import Navbar from '@/components/store-components/navbar/Navbar';

export const revalidate = 0;

const CartPage = () => {
    const [isMounted, setIsMounted] = useState(false);
    const cart = useCart();

    console.log(cart)

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null;
    }

    return (
        <>
            {/* <Navbar 
            adds={adds}  
            /> */}
            <Container>
                <NextBreadcrumb
                    homeElement={'Home'}
                    separator={<span>|</span>}
                    containerClasses='flex px-4 py-5 sm:px-6 lg:px-8'
                    listClasses='hover:underline mx-2 font-bold'
                    capitalizeLinks
                />
                <div className='px-4 py-16 sm:px-6 lg:px-8'>
                    <h1 className='text-3xl font-bold text-black'>
                        Shopping Cart
                    </h1>
                    <div className='mt-12 lg:grid lg:grid-cols-12 lg:items-start gap-x-12'>
                        <div className='lg:col-span-7'>
                            {cart.items.length === 0 && (
                                <p className='text-neutral-500'>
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
            </Container>
        </>
    );
};

export default CartPage;
