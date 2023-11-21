'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const TestimonialSection = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, {once: true})

    return (
        <section
            ref={ref}
            className='flex items-center justify-center h-1/2 mb-12'
        >
            <div className='bg-slate-400 w-full max-w-screen-2xl h-72'>
                <motion.div
                    className='flex justify-center pt-16'
                    style={{
                        transform: isInView ? "none" : "translateY(200px)",
                        opacity: isInView ? 1 : 0,
                        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s"
                    }}
                >
                    <h1 className='uppercase text-2xl sm:text-3xl'>
                        Testimonials
                    </h1>
                    {/* <AvatarImage /> */}
                    
                </motion.div>
            </div>
        </section>
    );
}
 
export default TestimonialSection;