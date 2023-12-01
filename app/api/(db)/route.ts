import { NextResponse } from "next/server";
import getFilteredItems from "@/actions/db-actions/getFilteredItems";

export async function GET(request: Request) {
    try {
        
        console.log(request)
        const filter = request.data || ''
        
        const filterResults = await getFilteredItems(filter);

        // return NextResponse.json(filterResults)
    } catch (error: any) {
        console.error('Error:', error)
        return new NextResponse(`Internal error: ${error.message}`, { status: 500 })
    }
}

export async function POST(request: Request) {
    return NextResponse.json({})
}
