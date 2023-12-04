import Image from "next/image";
import { Button } from "../../shadcn-ui/button";
import { motion } from 'framer-motion'

interface CardProps {
    imageUrl: string,
    itemName: string,
    price: number
}

const Card: React.FC<CardProps> = ({ imageUrl, itemName, price }) => {
    return (
        <div>
            <div className="flex flex-col items-center justify-center h-full">
                <a href="/" className="flex flex-col items-center justify-center h-full ">
                    <motion.div 
                        className="
                            max-w-[100px]
                            md:max-w-[200px] 
                            lg:max-w-[250px] 
                            xl:max-w-[400px] 
                        "
                        whileHover={{ filter: 'brightness(70%)' }}
                    >
                        <Image
                            width={450}
                            height={450}
                            src={imageUrl}
                            alt={itemName}
                            className="
                                w-full 
                                h-full 
                                inset-0 
                                z-0 
                                transition-transform 
                                duration-200
                            "
                        />
                    </motion.div>
                    <p id="item_name" className="text-md md:text-lg pt-2 line-clamp-1">{itemName}</p>
                    <p id="price" className="text-md md:text-lg line-clamp-1">{price}</p>
                </a>
                <Button 
                    className="
                        bg-amber-950 border 
                        hover:bg-white 
                        hover:text-black 
                        hover:border-black 
                        uppercase 
                        text-center 
                        mt-2
                    "
                    size={'sm'}
                >
                    add to cart
                </Button>
            </div>
        </div>
    );
}
 
export default Card;