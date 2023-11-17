import Image from "next/image";
import { Button } from "./Button";

interface CardProps {
    imageUrl: string,
    productName: string
}

const Card: React.FC<CardProps> = ({ imageUrl, productName }) => {
    return (
        <div className="w-auto h-auto max-w-150 max-h-300 pr-4">
            <div className="flex flex-col items-center justify-center h-full">
                <a href="/" className="flex flex-col items-center justify-center h-full">
                    <div className="w-[150px] h-[200px] lg:w-[250px] lg:h-[300px]">
                        <Image 
                            width={450}
                            height={450}
                            src={imageUrl}
                            alt={productName}
                            // objectFit="contain"
                            className="w-full h-full inset-0 z-0 transition-transform duration-200"
                        />
                    </div>
                    <p id="product_name" className="pt-2">{productName}</p>
                    <p id="price">$22</p>
                </a>
                <Button className="border hover:bg-white hover:text-black hover:border-black uppercase text-center mt-2">
                    add to cart
                </Button>
            </div>
        </div>
    );
}
 
export default Card;