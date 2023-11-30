'use client'

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import axios from 'axios'

import FilterSection from '@/components/store-components/search-page/FilterSection';
import SearchResults from './SearchResults';
import { useDebouncedCallback } from 'use-debounce'

interface SearchPageProps {
    initialSearch: string,
}

const SearchPage: React.FC<SearchPageProps> = ({ initialSearch }) => {
    const searchParams = useSearchParams()
    const pathname = usePathname()
    const { replace } = useRouter()

    // State to store search and filter values
    const [searchQuery, setSearchQuery] = useState(initialSearch);
    const [filterValue, setFilterValue] = useState(initialSearch);
    // const [priceFilterRange, setPriceFilterRange] = useState()
    const [itemsInfo, setItemsInfo] = useState<any []>([]);
   
    // Function to handle search input change and update search url params
    
    const handleSearchChange = useDebouncedCallback( (e: any) => {
        const userInput = e.target.value.toLowerCase()
        setSearchQuery(userInput);
        const params = new URLSearchParams(searchParams)
        if (userInput) {
            params.set('query', userInput)
        } else {
            params.delete('query')
        }
        replace(`${pathname}?${params.toString()}`)

    }, 500);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`/api/search?query=${searchQuery}`)
                setItemsInfo(response.data)
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        }
        fetchData()
    }, [searchQuery])

    // Function to handle filter select change
    const handleFilterChange = (e: string) => {
        setFilterValue(e.toLowerCase());
    };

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
        <div className="flex flex-col sm:flex-row h-full w-full">
            {/* Left side with FilterSection */}
            <div className="w-full h-1/4 sm:h-full sm:w-1/4 max-w-400 bg-white z-20 shadow-md">
                <FilterSection
                    onSearchChange={handleSearchChange}
                    onDefaultValueChange={searchParams.get('query')?.toString()}
                    onFilterChange={handleFilterChange}
                    // onPriceFilterChange={handlePriceFilterChange}
                />
            </div>

            {/* Right side with filter/search results */}
            <div className="flex-1 p-6 bg-white rounded-md z-10">
                <div className='mb-6'>
                    <h1 className="text-2xl font-bold mb-4 capitalize">Collections</h1>
                    <p className={`hidden mb-2 ${searchQuery && 'block'}`}>Search: {searchQuery}</p>
                    <p className="capitalize">Filter: {filterValue}</p>                
                </div>
                <div className="text-gray-600 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    <SearchResults 
                        itemsInfo={itemsInfo}
                    />
                </div>
            </div>
        </div>
    );
};

export default SearchPage;