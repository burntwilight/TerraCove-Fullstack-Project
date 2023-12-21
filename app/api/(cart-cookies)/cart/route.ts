import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
    try {
        

    } catch (error: any) {
        console.error('Error:', error)
        return new NextResponse(`Internal error: ${error.message}`, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const requestBody = await request.json(); // Parse JSON request body

        const cookieStore: any = cookies();
        const existingCartItems = cookieStore.get('cartItems') || [];

        // Add the new item to the existing cart items
        existingCartItems.push(requestBody.itemId);

        // Set the updated cart items in the cookie
        cookies().set('cartItems', JSON.stringify(existingCartItems));

        return new NextResponse(JSON.stringify({ success: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    } catch (error: any) {
        console.error('Error:', error)
        return new NextResponse(`Internal error: ${error.message}`, { status: 500 })
    }
}