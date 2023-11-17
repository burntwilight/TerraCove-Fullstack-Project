import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";


import Card from '@/components/ui/Card'

interface CarouselProps {
    productPhotos: Array<{ imageUrl: string, productName: string }>,
    children?: React.ReactNode
}

const Carousel: React.FC<CarouselProps> = ({ productPhotos }) => {
    return ( 
        <section className='mb-12 mx-12 overflow-x-hidden relative'>
            

            
            <div className='w-[600%] flex'>
                {productPhotos.map((photo, index) => 
                    <Card
                        key={index}
                        imageUrl={photo.imageUrl}
                        productName={photo.productName}
                    />
                )}
            </div>
            <div className="mt-6 h-auto w-full flex justify-between items-center">
                <div className="cursor-pointer">
                    <FaArrowLeft size={16} />
                </div>
                <span className="h-0 w-[25vw] border rounded-md border-black"></span>
                <div className="cursor-pointer">
                    <FaArrowRight size={16} />
                </div>
                
            </div>
            
        </section>    
    );
}
 
export default Carousel;