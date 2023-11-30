import { NextResponse } from "next/server";
import getSearchResults from "@/actions/db-actions/getSearchResults";

export async function GET(request: Request) {
    try {
        const searchParams = new URL(request.url).searchParams
        const searchTerm = searchParams.get('query') || ''
        
        const searchResults = await getSearchResults(searchTerm);

        return NextResponse.json(searchResults)
    } catch (error: any) {
        console.error('Error:', error)
        return new NextResponse(`Internal error: ${error.message}`, { status: 500 })
    }
}

export async function POST(request: Request) {
    return NextResponse.json({})
}
