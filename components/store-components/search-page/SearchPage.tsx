'use client'

import { useState } from 'react';
import FilterSection from '@/components/store-components/search-page/FilterSection';

const SearchPage = () => {
    // State to store search and filter values
    const [searchQuery, setSearchQuery] = useState('');
    const [filterValue, setFilterValue] = useState('all');

    // Function to handle search input change
    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    // Function to handle filter select change
    const handleFilterChange = (e) => {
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
                <h1 className="text-2xl font-bold mb-4">Collections, filtered page</h1>
                {/* Display results based on searchQuery and filterValue */}
                {/* You can fetch and display your actual data here */}
                <div className="text-gray-600">
                    <p className="mb-2">Search: {searchQuery}</p>
                    <p>Filter: {filterValue}</p>
                    {/* Add your logic to display results */}
                </div>
            </div>
        </div>
    );
};

export default SearchPage;
