import Image from "next/image";

interface ProductInformationCardProps {
    item: any
}

const ProductInformationCard: React.FC<ProductInformationCardProps> = ({ item }) => {
    return (
        <div>
            <Image 
                src={item.imageUrl}
                width={450}
                height={450}
                alt={item.name}
            />
            <p>{item.description}</p>
        </div>
    );
}
 
export default ProductInformationCard;