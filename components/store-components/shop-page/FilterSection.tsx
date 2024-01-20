'use client';

import { Button } from '@/components/shadcn-ui/button';
import { useEffect, useState } from 'react';

interface FilterSectionProps {
    onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onDefaultValueChange: any;
    onFilterChange: (category: string) => void;
    onPriceFilterChange?: (priceRange: number) => void;
}

const FilterSection: React.FC<FilterSectionProps> = ({
    onSearchChange,
    onDefaultValueChange,
    onFilterChange,
    onPriceFilterChange,
}) => {
    const [categories, setCategories] = useState<string[]>([]);

    // TODO FILTER BY PRICE RANGE
    // const [priceRanges, setPriceRanges] = useState<string[]>(['$0 - $25', '$25 - $50', '$50 - $100', '$100+']);

    useEffect(() => {
        // Replace this with your actual data fetching logic from the database
        // Example: fetch('your API endpoint').then(response => response.json()).then(data => setCategories(data.categories));
        // For now, using a static array as a placeholder
        const dummyCategories = [
            'All',
            'Men',
            'Women',
            'Accessories',
            'Shoes',
            'Summer',
            'Winter',
            'Casual',
            'Formal',
            'Sportswear',
        ];
        setCategories(dummyCategories);
    }, []);

    return (
        <div className='flex flex-col h-full p-2 sm:p-4 bg-background'>
            <h2 className='text-lg sm:text-xl font-semibold mb-4'>
                Refine Your Search
            </h2>
            <div className='mb-4'>
                <label className='block text-md pb-2 font-medium'>Search</label>
                <input
                    type='text'
                    placeholder='Search'
                    onChange={onSearchChange}
                    defaultValue={onDefaultValueChange}
                    className='w-full border bg-background border-foreground rounded-md p-2 focus:outline-none focus:border-foreground'
                />
            </div>
            <div className='flex-1 overflow-y-auto'>
                <label className='block text-sm sm:text-md pb-2 font-medium'>
                    Filter by Category
                </label>
                <div className='space-y-2 text-sm sm:text-md'>
                    {categories.map((category, index) => (
                        <Button
                            key={index}
                            onClick={() => onFilterChange(category)}
                            className='me-2 items-center border rounded-md p-2 whitespace-normal'
                            variant={'ghost'}
                        >
                            {category}
                        </Button>
                    ))}
                </div>

                {/* TODO FILTER BY PRICE RANGE */}
                {/* <div className="mt-4">
                    <label className="block text-sm sm:text-md pb-2 font-medium text-black">Shop by Price</label>
                    <div className="flex flex-col space-y-2 text-sm sm:text-md accent-black">
                        {priceRanges.map((priceRange, index) => (
                            <label key={index} className="flex items-center">
                                <input
                                    type="radio"
                                    name="price"
                                    value={priceRange.toLowerCase()}
                                    onChange={() => onPriceFilterChange(parseInt(priceRange.split(' - ')))}
                                    className="mr-2"
                                />
                                {priceRange}
                            </label>
                        ))}
                    </div>
                </div> */}
            </div>
        </div>
    );
};

export default FilterSection;
