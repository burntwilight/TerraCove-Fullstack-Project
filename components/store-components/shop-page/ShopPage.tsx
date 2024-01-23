'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import axios from 'axios';

import FilterSection from '@/components/store-components/shop-page/FilterSection';
import SearchResults from './SearchResults';
import { useDebouncedCallback } from 'use-debounce';
import ItemModal from '../modals/ItemModal';
import NextBreadcrumb from '@/components/ui/BreadCrumbs';

interface SearchPageProps {
    initialFilter: string;
}

const SearchPage: React.FC<SearchPageProps> = ({ initialFilter }) => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    // State to store search and filter values
    const [searchQuery, setSearchQuery] = useState('');
    const [filterValue, setFilterValue] = useState(initialFilter);
    // const [priceFilterRange, setPriceFilterRange] = useState()
    const [itemsInfo, setItemsInfo] = useState(null);
    // Function to handle search input change and update search url params
    const [searchResultCount, setSearchResultCount] = useState(0);

    const handleSearchChange = useDebouncedCallback((e: any) => {
        const userInput = e.target.value.toLowerCase();
        setSearchQuery(userInput);
        const params = new URLSearchParams(searchParams);
        if (userInput) {
            params.set('query', userInput);
        } else {
            params.delete('query');
        }
        replace(`${pathname}?${params.toString()}`);
    }, 500);

    // Fetch data on searchChange

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(
                    `/api/search?query=${searchQuery}`
                );
                if (response.ok) {
                    const data = await response.json();
                    setItemsInfo(data);
                } else {
                    console.error(
                        'Error fetching data based on search query:',
                        response.statusText
                    );
                }
            } catch (error) {
                console.error(
                    'Error fetching data based on search query:',
                    error
                );
            }
        };
        fetchData();
    }, [searchQuery]);

    // Function to handle filter select change
    const handleFilterChange = (e: string) => {
        const newFilterValue = e.toLowerCase();
        setFilterValue(e.toLowerCase());
        const params = new URLSearchParams(searchParams);

        params.set('filter', newFilterValue);

        replace(`${pathname}?${params.toString()}`);
    };

    // Fetch filter data on filterChange

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`/api/filter?${filterValue}`);
                if (response.ok) {
                    const data = await response.json();
                    setItemsInfo(data);
                    setSearchResultCount(data.length);
                } else {
                    console.log(
                        console.error(
                            'Error fetching data based on filter:',
                            response.statusText
                        )
                    );
                }
            } catch (error) {
                console.error('Error fetching data based on filter:', error);
            }
        };
        fetchData();
    }, [filterValue]);

    // const handlePriceFilterChange =(e: number) => {
    //     console.log(e)
    //     setPriceFilterRange(e)
    // }

    // Fetch data by search of name
    // useEffect(() => {
    //     const fetchData = async () => {
    //         try {
    //             const response = await axios.get(`/api/search?query=${searchQuery}`)
    //             console.log(response)
    //             setItemsInfo(response.data)
    //         } catch (error) {
    //             console.error('Error fetching data:', error);
    //         }
    //     }
    //     fetchData()
    // }, [handleSearchChange]);

    return (
        <div className='flex flex-col h-full w-full'>
            {/* Top FilterSection */}
            <div className='w-full h-1/4 max-w-400 bg-background z-20 shadow-md'>
                <FilterSection
                    onSearchChange={handleSearchChange}
                    onDefaultValueChange={searchParams.get('query')?.toString()}
                    onFilterChange={handleFilterChange}
                    // onPriceFilterChange={handlePriceFilterChange}
                />
            </div>

            {/* Bottom filter/search results */}
            <div className='flex-1 p-6 bg-background rounded-md z-10'>
                <div className='mb-6 bread-remove-margin-first'>
                    <NextBreadcrumb
                        homeElement={'Home'}
                        separator={<span className='text-foreground'>|</span>}
                        containerClasses='flex'
                        listClasses='hover:underline mx-2 text-foreground'
                        capitalizeLinks
                    />
                    <h2 className='text-2xl font-semibold mb-2 uppercase pt-2'>
                        {`Showing ${searchResultCount} out of ${searchResultCount} results`}
                    </h2>
                    <p className={`hidden mb-2 ${searchQuery && 'block'}`}>
                        Search: {searchQuery}
                    </p>
                    <p className='capitalize'>Filter: {filterValue}</p>
                </div>
                <div className='text-gray-600 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
                    {itemsInfo ? (
                        <SearchResults itemsInfo={itemsInfo} />
                    ) : (
                        <div>Loading...</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SearchPage;
