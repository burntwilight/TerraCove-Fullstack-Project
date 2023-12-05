'use client'

import ProductCard from "./ProductCard";

interface SearchResultsProps {
    itemsInfo: any,
}

const SearchResults: React.FC<SearchResultsProps> = ({ itemsInfo }) => {
    
    if (!Array.isArray(itemsInfo)) {
        return null
    }
    console.log(itemsInfo)
    
    
    return (
        itemsInfo.map((item: any) => (
            <div 
                key={item.id}
            >
                <ProductCard
                    imageUrl={item.imageUrl}
                    itemName={item.name}
                    price={item.price}
                    id={item.id}
                />
            </div>
        ))
    );
}
 
export default SearchResults;