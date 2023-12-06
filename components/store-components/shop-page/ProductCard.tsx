import Image from "next/image";
import { Button } from "../../shadcn-ui/button";
import { motion } from 'framer-motion'
import Link from "next/link";

interface CardProps {
    imageUrl: string,
    itemName: string,
    price: number, 
    id: number
}

const Card: React.FC<CardProps> = ({ imageUrl, itemName, price, id }) => {
 
    return (
            <div className="flex flex-col items-center justify-center h-full mb-12">
                <Link
                    href={`/collections/item/${id}`}
                    className="flex flex-col items-center justify-end h-full"
                >
                    <motion.div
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
                                rounded-md
                            "
                        />
                    </motion.div>
                    <div
                        className="flex flex-col justify-center items-center"
                    >
                        <p id="item_name" className="text-md md:text-lg pt-2 line-clamp-1">{itemName}</p>
                        <p id="price" className="text-md md:text-lg line-clamp-1">{price}</p>
                    </div>
                </Link>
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
    );
}
 
export default Card;