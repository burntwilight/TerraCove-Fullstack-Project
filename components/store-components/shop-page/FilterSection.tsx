'use client';

import { Button } from '@/components/shadcn-ui/button';
import { useEffect, useState } from 'react';

interface FilterSectionProps {
    onFilterChange: (category: string) => void;
}

const FilterSection: React.FC<FilterSectionProps> = ({ onFilterChange }) => {
    const [categories, setCategories] = useState<string[]>([]);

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
            <div className='flex-1 overflow-y-auto'>
                <label className='block text-sm sm:text-md pb-2 font-medium'>
                    Filter by Category
                </label>
                <div className='space-y-2 text-sm sm:text-md'>
                    {categories.map((category, index) => (
                        <Button
                            key={index}
                            onClick={() => onFilterChange(category)}
                            className='me-2 items-center border rounded-md hover:shadow-inner whitespace-normal'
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
