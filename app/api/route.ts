import { NextResponse } from "next/server";

import prismadb from "@/lib/prismadb";

export async function GET(request: Request) {
    return NextResponse.json({})
}

export async function POST(request: Request) {
    try {
        const body = await request.json()

        const store = ''

        return NextResponse.json(store)
    } catch (error: any) {
        console.log('app api route POST ', error)
        return new NextResponse(`Internal error: ${error.message}`, { status: 500 })
    }
}