import { NextResponse, type NextRequest } from 'next/server';
import getFilteredItems from '@/actions/db-actions/getFilteredItems';
import getFirst50Items from '@/actions/db-actions/getFirst50Items';

export async function POST(request: NextRequest, response: NextResponse) {
    try {
        const body = await request.json();

        const filterTerm = body.filterValue;

        let filterResults;
        if (filterTerm === 'all') {
            filterResults = await getFirst50Items();
        } else {
            filterResults = await getFilteredItems(filterTerm);
        }

        if (!filterResults || filterResults.length === 0) {
            return NextResponse.json([]);
        }

        return NextResponse.json(filterResults);
    } catch (error: any) {
        console.error('Error:', error);
        return new NextResponse(`Internal error: ${error.message}`, {
            status: 500,
        });
    }
}
