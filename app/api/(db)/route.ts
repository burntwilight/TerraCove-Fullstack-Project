import { NextResponse } from "next/server";

import prismadb from "@/lib/prismadb";
import getAllItems from "@/actions/db-actions/getAllItems";

export async function GET(request: Request) {
    return NextResponse.json({})
}

export async function POST(request: Request) {
    try {
        const allItems = getAllItems()

        return NextResponse.json(allItems)
    } catch (error: any) {
        console.log('app api route POST ', error)
        return new NextResponse(`Internal error: ${error.message}`, { status: 500 })
    }
}