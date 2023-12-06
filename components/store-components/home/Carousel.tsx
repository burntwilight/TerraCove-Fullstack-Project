'use client'

import { motion, useAnimation, useInView, useScroll } from 'framer-motion';
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import { useState, useRef } from 'react'


import Card from '@/components/ui/Card'
import { Progress } from "../../shadcn-ui/progress";
import { Items } from '@prisma/client';

interface CarouselProps {
    itemsInformation: Items[],
    children?: React.ReactNode
}

const Carousel: React.FC<CarouselProps> = ({ itemsInformation }) => {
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

    return (
        <motion.section
            className='my-24 mx-12' 
            ref={ref}
            style={{
                transform: isInView ? "none" : "translateX(-200px)",
                opacity: isInView ? 1 : 0,
                transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s"
            }}
        >
            <h1 className='uppercase text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-center mt-12 mb-6'>Most Popular</h1>
            <div className='group w-full z-0 mx-auto overflow-x-hidden relative flex flex-col justify-center'>
                <button 
                    className="h-32 group-hover:bg-gray-100/30 hover:bg-gray-100/60 transition-all duration-200 z-10 absolute left-0 cursor-pointer"
                    onClick={() => handleSlide(progress - 10)}
                >
                    <div 
                        className='  
                            transition-all 
                            duration-200 
                            p-2 
                            sm:p-3 
                            md:p-4 
                            l:p-5 
                            xl:p-6
                            h-full
                            flex
                            flex-col
                            justify-center
                        '
                    >
                        <FaArrowLeft size={16} />
                    </div>
                </button>
                <motion.div 
                    className='w-[200%] flex' 
                    animate={controls}
                >
                    {itemsInformation.map((item) =>
                            <Card
                                id={item.id}
                                key={item.id}
                                imageUrl={item.imageUrl}
                                itemName={item.name}
                                price={item.price}
                            />
                    )}
                </motion.div>

                {/* <Progress 
                    className='w-full'
                    value={progress} 
                /> */}

                <button
                    className="h-32 group-hover:bg-gray-100/30 hover:bg-gray-100/60 transition-all duration-200 absolute z-10 right-0 cursor-pointer"
                    onClick={() => handleSlide(progress + 10)}
                >
                    <div 
                        className=' 
                            transition-all 
                            duration-200 
                            p-2 
                            md:p-4 
                            l:p-5 
                            xl:p-6
                            h-full
                            flex
                            flex-col
                            justify-center                            
                        '
                    >
                        <FaArrowRight size={16} />
                    </div>
                </button>
            </div>
        </motion.section>    
    );
}
 
export default Carousel;