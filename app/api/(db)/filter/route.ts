import { NextResponse, type NextRequest } from 'next/server';
import getFilteredItems from '@/actions/db-actions/getFilteredItems';
import getFirst50Items from '@/actions/db-actions/getFirst50Items';

export async function GET(request: NextRequest) {
    try {
        const filterParams = request.nextUrl.searchParams;
        console.log('filterParams ', filterParams)
        const filterTermIterator = filterParams.keys();
        console.log('filterTermIterator ',filterParams)
        // ERROR SEEMS TO BE OCCURING HERE. FILTERPARAMS.KEYS.NEXT.VALUE ISN'T BEING SET SO IT DEFAFULTS TO ALL
        const filterTerm = filterTermIterator.next().value || 'all';
        console.log('filterTerm ',filterTerm)
        
        // This is returning undefined in production
        // console.log('Filter term: ', filterParams.keys().next().value);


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
