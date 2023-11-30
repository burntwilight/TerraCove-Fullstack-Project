'use client'

import SearchProductCard from "./SearchProductCard";

interface SearchResultsProps {
    itemsInfo: any,
}

const SearchResults: React.FC<SearchResultsProps> = async ({ itemsInfo }) => {
    
    if (!Array.isArray(itemsInfo)) {
        return null
    }
    
    return (
        itemsInfo.map((item: any, index: number) => (
            <div 
                key={index}
            >
                <SearchProductCard
                    imageUrl={item.imageUrl}
                    itemName={item.name}
                    price={item.price}
                />
            </div>
        ))
    );
}
 
export default SearchResults;