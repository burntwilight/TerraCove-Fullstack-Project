import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";

import prismadb from "@/lib/prismadb";

export async function GET(request: Request) {
    return NextResponse.json({})
}

export async function POST(request: Request) {
    try {
        const { userId } = auth()
        const body = await request.json()
        const items = body.items

        if (!userId) {
            return new NextResponse('No user signed in', { status: 401 })
        }

        if (!items) {
            return new NextResponse('Items are required', { status: 400 })
        }

        const sellerItems = await prismadb.sellers.create({
            data: {
                userId,
                items
            }
        })

        return NextResponse.json(sellerItems)
    } catch (error: any) {
        console.log('app api route POST ', error)
        return new NextResponse(`Internal error: ${error.message}`, { status: 500 })
    }
}