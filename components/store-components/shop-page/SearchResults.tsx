'use client';

import ProductCard from './ProductCard';

interface SearchResultsProps {
    itemsInfo: any;
}

const SearchResults: React.FC<SearchResultsProps> = ({ itemsInfo }) => {
    if (!Array.isArray(itemsInfo)) {
        return null;
    }

    if (itemsInfo.length === 0) {
        return (
            <div>
                <p>No items found!</p>
            </div>
        );
    }

    return itemsInfo.map((item: any) => (
        <div className='mb-2 sm:mb-6 lg:mb-12' key={item.id}>
            <ProductCard
                imageUrl={item.imageUrl}
                itemName={item.name}
                price={item.price}
                id={item.id}
            />
        </div>
    ));
};

export default SearchResults;
