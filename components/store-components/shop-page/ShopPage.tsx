'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

import FilterSection from '@/components/store-components/shop-page/FilterSection';
import SearchResults from './SearchResults';
import NextBreadcrumb from '@/components/ui/BreadCrumbs';

interface SearchPageProps {
    initialFilter: string;
}

const SearchPage: React.FC<SearchPageProps> = ({ initialFilter }) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const [searchQuery, setSearchQuery] = useState<string>(
        searchParams.get('query') || ''
    );
    const [filterValue, setFilterValue] = useState<string>(initialFilter);
    const [itemsInfo, setItemsInfo] = useState<any>(null);
    const [searchResultCount, setSearchResultCount] = useState<number>(0);

    const fetchData = useCallback(
        async (url: string, callback: (data: any) => void) => {
            try {
                const response = await fetch(url);
                if (response.ok) {
                    const data = await response.json();
                    callback(data);
                } else {
                    console.error('Error fetching data:', response.statusText);
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        },
        []
    );

    const handleFilterChange = useCallback((e: string) => {
        const newFilterValue = e.toLowerCase();
        setFilterValue(newFilterValue);
        const params = new URLSearchParams(searchParams);
        params.set('filter', newFilterValue);
        router.replace(`${pathname}?${params.toString()}`);
    }, []);

    useEffect(() => {
        fetchData(`/api/filter?${filterValue}`, (data) => {
            setItemsInfo(data);
            setSearchResultCount(data.length);
        });
    }, [filterValue]);

    useEffect(() => {
        if (searchParams.get('query')) {
            setSearchQuery(searchParams.get('query') || '');
        }
    }, [searchParams]);

    useEffect(() => {
        if (searchQuery.length > 0) {
            fetchData(`/api/search?query=${searchQuery}`, (data) => {
                setItemsInfo(data);
                setSearchResultCount(data.length);
            });
        }
    }, [searchQuery]);

    return (
        <div className='flex flex-col h-full w-full'>
            {/* Top FilterSection */}
            <div className='w-full h-1/4 max-w-400 bg-background z-10 shadow-md'>
                <FilterSection onFilterChange={handleFilterChange} />
            </div>

            {/* Bottom filter/search results */}
            <div className='flex-1 p-6 bg-background rounded-md z-10'>
                <div className='mb-6 bread-remove-margin-first'>
                    <>
                        <NextBreadcrumb
                            homeElement={'Home'}
                            separator={
                                <span className='text-foreground'>|</span>
                            }
                            containerClasses='flex'
                            listClasses='hover:underline mx-2 text-foreground'
                            capitalizeLinks
                        />
                    </>
                    <h2 className='text-2xl font-semibold mb-2 uppercase pt-2'>
                        {`Showing ${searchResultCount} out of ${searchResultCount} results`}
                    </h2>
                    <p className={`hidden mb-2 ${searchQuery && 'block'}`}>
                        Search: {searchQuery}
                    </p>
                    <p className='capitalize'>Filter: {filterValue}</p>
                </div>
                <div className='text-gray-600 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
                    <SearchResults itemsInfo={itemsInfo} />
                </div>
            </div>
        </div>
    );
};

export default SearchPage;
