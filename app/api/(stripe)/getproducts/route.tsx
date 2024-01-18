import stripe from '@/lib/stripe';
import { NextResponse } from 'next/server';

export async function GET(request: any) {
    const prices = await stripe.prices.list({
        limit: 0,
    });

    return NextResponse.json(prices.data.reverse());
}
