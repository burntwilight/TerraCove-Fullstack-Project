'use client'

import { useState } from 'react';
import FilterSection from '@/components/store-components/search-page/FilterSection';

interface SearchPageProps {
    initialSearch: string
}

const SearchPage: React.FC<SearchPageProps> = ({ initialSearch }) => {

    // State to store search and filter values
    const [searchQuery, setSearchQuery] = useState(initialSearch);
    const [filterValue, setFilterValue] = useState(initialSearch);
   
    // Function to handle search input change
    const handleSearchChange = (e: any) => {
        setSearchQuery(e.target.value);
    };

    // Function to handle filter select change
    const handleFilterChange = (e: any) => {
        setFilterValue(e.target.value);
    };

    return (
        <div className="flex h-screen">
            {/* Left side with FilterSection */}
            <div className="h-full w-1/4 max-w-250 p-6 bg-white shadow-md rounded-md">
                <FilterSection
                    onSearchChange={handleSearchChange}
                    onFilterChange={handleFilterChange}
                />
            </div>

            {/* Right side with filter/search results */}
            <div className="flex-1 p-6 bg-white shadow-md rounded-md">
                <h1 className="text-2xl font-bold mb-4 capitalize">Collections</h1>
                {/* Display results based on searchQuery and filterValue */}
                {/* You can fetch and display your actual data here */}
                <div className="text-gray-600">
                    <p className={`hidden mb-2 ${searchQuery && 'block'}`}>Search: {searchQuery}</p>
                    <p className='capitalize'>Filter: {filterValue}</p>
                    {/* Add your logic to display results */}
                </div>
            </div>
        </div>
    );
};

export default SearchPage;
