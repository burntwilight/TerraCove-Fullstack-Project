'use client'

import { useEffect, useState } from 'react';
import FilterSection from '@/components/store-components/search-page/FilterSection';
import SearchProductCard from './SearchProductCard';

interface SearchPageProps {
    initialSearch: string
}

const SearchPage: React.FC<SearchPageProps> = ({ initialSearch }) => {

    // State to store search and filter values
    const [searchQuery, setSearchQuery] = useState(initialSearch);
    const [filterValue, setFilterValue] = useState(initialSearch);
   
    // // Function to handle search input change
    // const handleSearchChange = (e: any) => {
    //     setSearchQuery(e.target.value);
        
    // };

    // // Function to handle filter select change
    // const handleFilterChange = (e: any) => {
    //     setFilterValue(e.target.value);
    // };

    const [itemsInfo, setItemsInfo] = useState([
        {
            id: 1,
            name: 'Smartphone',
            description: 'High-performance smartphone with advanced features.',
            price: 699.99,
            imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            categoryId: 1,
            ordersId: null,
        },
        {
            id: 2,
            name: 'Smartphone',
            description: 'High-performance smartphone with advanced features.',
            price: 699.99,
            imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            categoryId: 1,
            ordersId: null,
        },
        {
            id: 3,
            name: 'Smartphone',
            description: 'High-performance smartphone with advanced features.',
            price: 699.99,
            imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            categoryId: 1,
            ordersId: null,
        },
        {
            id: 4,
            name: 'Smartphone',
            description: 'High-performance smartphone with advanced features.',
            price: 699.99,
            imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            categoryId: 1,
            ordersId: null,
        }, 
        {
            id: 5,
            name: 'Smartphone',
            description: 'High-performance smartphone with advanced features.',
            price: 699.99,
            imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            categoryId: 1,
            ordersId: null,
        },                             
    ]);

    // Use 'useEffect' to fetch data (simulated here)
    useEffect(() => {
        // Replace this with your actual data fetching logic
        // For example, you can use an API call or fetch data from a server
        // Update 'itemsInfo' state with the fetched data
        // setItemsInfo(/* Your fetched data */);
    }, []);

    return (
        <div className="flex flex-col sm:flex-row h-full w-full">
            {/* Left side with FilterSection */}
            <div className="w-full h-1/4 sm:h-full sm:w-1/4 max-w-400 bg-white z-20 shadow-md">
                <FilterSection
                    onSearchChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                    onFilterChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFilterValue(e.target.value)}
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
                    {/* Add your logic to display results */}
                    {itemsInfo.map((item, index) => (
                        <div 
                            key={index}
                        >
                            <SearchProductCard
                                imageUrl={item.imageUrl} 
                                itemName={item.name} 
                                price={item.price} 
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SearchPage;