'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

import FilterSection from '@/components/store-components/shop-page/FilterSection';
import SearchResults from './SearchResults';
import NextBreadcrumb from '@/components/ui/BreadCrumbs';

const ShopPage = ({ filterValueInUrl }: any) => {
    const searchParams = useSearchParams();

    const [searchQuery, setSearchQuery] = useState<string>(
        searchParams.get('query') || ''
    );

    const [filterValue, setFilterValue] = useState<string>(filterValueInUrl);
    const [itemsInfo, setItemsInfo] = useState<any>(null);
    const [searchResultCount, setSearchResultCount] = useState<number>(0);

    useEffect(() => {
        if (searchParams.get('query')) {
            setSearchQuery(searchParams.get('query') || '');
        }
    }, [searchParams]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (searchQuery.length > 0) {
                    const response = await fetch(
                        `/api/search?query=${searchQuery}`
                    );
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    const data = await response.json();
                    setItemsInfo(data);
                    setSearchResultCount(data.length);
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, [searchQuery]);

    useEffect(() => {
        setFilterValue(filterValueInUrl);
        const fetchData = async () => {
            try {
                const response = await fetch(`/api/filter`, {
                    method: 'POST',
                    headers: {
                        'Contet-Type': 'application/json',
                    },
                    body: JSON.stringify({ filterValue: filterValue }),
                });
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setItemsInfo(data);
                setSearchResultCount(data.length);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, [filterValueInUrl]);

    return (
        <div className='flex flex-col h-full w-full'>
            {/* Top FilterSection */}
            <div className='w-full h-1/4 max-w-400 bg-background z-10 shadow-md'>
                <FilterSection />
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

export default ShopPage;
