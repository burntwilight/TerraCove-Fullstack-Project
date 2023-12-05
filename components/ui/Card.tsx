import Image from "next/image";
import { Button } from "../shadcn-ui/button";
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
        <div className="w-auto h-auto max-w-150 max-h-300 pr-4 ">
            <div className="flex flex-col items-center justify-center h-full ">
                <Link href={`/collections/item/${id}`} className="flex flex-col items-center justify-center h-full ">
                    <motion.div 
                        className="
                            w-[200px] 
                            h-[225px] 
                            md:w-[250px] 
                            md:h-[300px] 
                            lg:w-[300px] 
                            lg:h-[350px] 
                            xl:w-[500px] 
                            xl:h-[600px]
                            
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
                    <p id="item_name" className="pt-2">{itemName}</p>
                    <p id="price">{price}</p>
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
                >
                    add to cart
                </Button>
            </div>
        </div>
    );
}
 
export default Card;