import { NextResponse, NextRequest } from 'next/server';
import stripe from '@/lib/stripe';
import getSearchResults from '@/actions/db-actions/getSearchResults';
import prisma from '@/lib/prisma';
import Stripe from 'stripe';
import { stringify } from 'querystring';

export async function POST(request: Request) {
    const { itemIds } = await request.json();

    if (!itemIds || itemIds.length === 0) {
        return new NextResponse('Item ids are required', { status: 400 });
    }

    const items = await prisma.items.findMany({
        where: {
            id: {
                in: itemIds,
            },
        },
    });

    // [
    //     {
    //       id: 2,
    //       name: "Men's Jeans",
    //       description: 'Classic blue jeans',
    //       price: 49.99,
    //       imageUrl: 'https://images.unsplash.com/photo-1511105612320-2e62a04dd044?q=80&w=1365&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    //       categoryId: 1
    //     }
    //   ]

    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

    items.forEach((item) => {
        line_items.push({
            quantity: 1,
            price_data: {
                currency: 'USD',
                product_data: {
                    name: item.name,
                },
                unit_amount_decimal: Math.round(item.price * 100).toString(),
            },
        });
    });

    // console.log(items)

    // const order = await prisma.orders.create({
    //     data: {
    //         orderItems: {
    //             create: items.map((itemId) => ({
    //                 item: {
    //                     connect: {
    //                         id: itemId,
    //                     },
    //                 },
    //             })),
    //         },
    //     },
    // });

    const session = await stripe.checkout.sessions.create({
        line_items,
        mode: 'payment',
        billing_address_collection: 'required',
        phone_number_collection: {
            enabled: true,
        },

        // TODO: WILL NEED TO CHANGE THESE URLS
        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart?success=1`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart?canceled=1`,
        // metadata: {
        //     orderId: order.id,
        // }
    });

    return NextResponse.json({ url: session.url });
}
