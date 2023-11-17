import Image from "next/image";
import { Button } from "./Button";

interface CardProps {
    imageUrl: string,
    productName: string
}

const Card: React.FC<CardProps> = ({ imageUrl, productName }) => {
    return (
        <div className="pr-4">
            <div className="flex flex-col items-center justify-center">
                <a href="/" className="flex flex-col items-center justify-center">
                    <div className="p-4 w-[300px]">
                        <Image 
                            width={800}
                            height={1200}
                            src={imageUrl}
                            alt={productName}
                            style={{backgroundSize: 'cover', backgroundPosition: 'center'}}
                            className="w-full h-auto inset-0 z-0 transition-transform duration-200"
                        />
                    </div>
                    <p id="product_name">Product Name</p>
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