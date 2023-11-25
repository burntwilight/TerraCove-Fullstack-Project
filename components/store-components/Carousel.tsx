'use client'

import { motion, useAnimation, useInView, useScroll } from 'framer-motion';
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import { useState, useRef } from 'react'


import Card from '@/components/ui/Card'
import { Progress } from "../shadcn-ui/progress";

interface CarouselProps {
    productInformation: Array<{ imageUrl: string, productName: string, price?: number }>,
    children?: React.ReactNode
}

const Carousel: React.FC<CarouselProps> = ({ productInformation }) => {
    // SLIDER BUTTONS/PROGRESS BAR
    
    const [progress, setProgress] = useState(0)
    const controls = useAnimation();
    const handleSlide = (newProgress: number) => {
        const clampedProgress = Math.min(Math.max(newProgress, 0), 100);
        setProgress(clampedProgress);
        controls.start({ 
            x: `-${clampedProgress * 3}%`, 
            transition: { type: 'spring', stiffness: 30, ease: 'easeIn'} });
    };
    
    // IN VIEW ANIMATION
    const ref = useRef(null)
    const isInView = useInView(ref, {once: true})

    // TODO ADD X SCROLL CAPABILITY
    // const { scrollX } = useScroll({ container: ref })

    // RETRIEVE PRODUCT INFORMATION

    return (
        <motion.section
            className='mb-12 mx-12 overflow-x-hidden relative' 
            ref={ref}
            style={{
                transform: isInView ? "none" : "translateX(-200px)",
                opacity: isInView ? 1 : 0,
                transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s"
            }}
        >
            
            <motion.div 
                className='w-[200%] flex' 
                animate={controls}
            >
                {productInformation.map((photo, index) =>
                        <Card
                            key={index}
                            imageUrl={photo.imageUrl}
                            productName={photo.productName}
                            price={index}
                        />
                )}
            </motion.div>
            <div className="pt-6 h-auto w-full flex justify-between items-center">
                <button 
                    className="cursor-pointer"
                    onClick={() => handleSlide(progress - 10)}
                >
                    <div className='border rounded-full border-black hover:text-white hover:bg-black transition-all duration-200 p-2 sm:p-3 md:p-4 l:p-5 xl:p-6'>
                        <FaArrowLeft size={16} />
                    </div>
                </button>
                <Progress value={progress} />
                <button 
                    className="cursor-pointer"
                    onClick={() => handleSlide(progress + 10)}
                >
                    <div className='border rounded-full border-black hover:text-white hover:bg-black transition-all duration-200 p-2 md:p-4 l:p-5 xl:p-6'>
                        <FaArrowRight size={16} />
                    </div>
                </button>
            </div>
            
        </motion.section>    
    );
}
 
export default Carousel;