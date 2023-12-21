import Stripe from "stripe";
import { NextResponse } from "next/server";

export async function GET (request: any) {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
        apiVersion: '2023-10-16',
        typescript: true
    })
    const prices = await stripe.prices.list({
        limit: 0
    })

    return NextResponse.json(prices.data.reverse())
}