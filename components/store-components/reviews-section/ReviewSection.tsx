'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import ReviewItem from './ReviewItem'

const ReviewSection = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    return (
        <section
            ref={ref}
            className='flex items-center justify-center h-full mb-12 overflow-hidden'
        >
            <div className='bg-slate-100 w-full mx-12 h-80'>
                <motion.div
                    className='flex flex-col justify-center items-center pt-4'
                    style={{
                        transform: isInView ? "none" : "translateY(100px)",
                        opacity: isInView ? 1 : 0,
                        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s"
                    }}
                >
                    <h1 className='uppercase text-2xl sm:text-3xl pb-4'>
                        Reviews
                    </h1>
                    <div className='scrollercontainer' data-animated={true}>
                        <ul className='scrollercontent' data-animated={true}>
                            {[...Array(15)].map((_, index) => (
                                <li key={index}>
                                    <ReviewItem 
                                        isInView={isInView} 
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default ReviewSection;