'use client'

import { motion, useAnimation, useInView } from 'framer-motion';
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import { useState, useRef, useEffect } from 'react'


import Card from '@/components/ui/Card'
import { Progress } from "./ui/progress";

interface CarouselProps {
    productPhotos: Array<{ imageUrl: string, productName: string }>,
    children?: React.ReactNode
}

const Carousel: React.FC<CarouselProps> = ({ productPhotos }) => {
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
            
            <motion.div className='w-[200%] flex' animate={controls}>
                {productPhotos.map((photo, index) =>
                    <motion.div
                        key={index}
                        whileHover={{ filter: 'brightness(70%)' }}
                    >
                        <Card
                            imageUrl={photo.imageUrl}
                            productName={photo.productName}
                        />
                    </motion.div>
                )}
            </motion.div>
            <div className="mt-6 h-auto w-full flex justify-between items-center">
                <button 
                    className="cursor-pointer"
                    onClick={() => handleSlide(progress - 10, 100)}>
                    <FaArrowLeft size={16} />
                </button>
                {/* <span className="h-0 w-[25vw] border rounded-md border-black"></span> */}
                <Progress value={progress} />
                <button 
                    className="cursor-pointer"
                    onClick={() => handleSlide(progress + 10)}>
                    <FaArrowRight size={16} />
                </button>
                
            </div>
            
        </motion.section>    
    );
}
 
export default Carousel;