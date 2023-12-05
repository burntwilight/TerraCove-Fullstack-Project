'use client'

import ProductCard from "./ProductCard";

interface SearchResultsProps {
    itemsInfo: any,
}

const SearchResults: React.FC<SearchResultsProps> = ({ itemsInfo }) => {
    
    if (!Array.isArray(itemsInfo)) {
        return null
    }
    
    
    return (
        itemsInfo.map((item: any, index: number) => (
            <div 
                key={index}

            >
                <ProductCard
                    imageUrl={item.imageUrl}
                    itemName={item.name}
                    price={item.price}
                />
            </div>
        ))
    );
}
 
export default SearchResults;