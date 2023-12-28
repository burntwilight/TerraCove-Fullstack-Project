import Stripe from 'stripe'
import { NextResponse, NextRequest } from 'next/server'

export async function POST (request: any) {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

    let data = await request.json()
    console.log(data)
    // the below needs {price: request.price, quantity: request.quantity}
    // let items = data.
    let priceId = data.priceId
    const session = await stripe.checkout.sessions.create({
        line_items: [
            {
                price: priceId,
                quantity: 1
            }
        ],
        mode: 'payment',
        // WILL NEED TO CHANGE THESE URLS
        success_url: 'http://localhost:3000',
        cancel_url: 'http://localhost:3000'
    })

    return NextResponse.json(session.url)
}