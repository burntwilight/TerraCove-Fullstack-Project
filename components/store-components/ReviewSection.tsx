'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '../shadcn-ui/avatar'

const ReviewSection = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, {once: true})

    return (
        <section
            ref={ref}
            className='flex items-center justify-center h-full mb-12'
        >
            <div className='bg-slate-400 w-full mx-12 h-72'>
                <motion.div
                    className='flex flex-col justify-center items-center pt-4'
                    style={{
                        transform: isInView ? "none" : "translateY(200px)",
                        opacity: isInView ? 1 : 0,
                        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s"
                    }}
                >
                    <h1 className='uppercase text-2xl sm:text-3xl pb-4'>
                        Reviews
                    </h1>
                    <div>
                        <div className='flex flex-col items-center'>
                            <Avatar className="h-24 w-24 sm:h-32 sm:w-32">
                            <AvatarImage 
                                src="/images/models/abstract-wear-1.jpg" 
                                alt="Avatar"
                            />
                            <AvatarFallback></AvatarFallback>
                            </Avatar>
                            <h2 
                                className='text-xl text-black pt-2'
                                style={{
                                    transform: isInView ? "none" : "translateY(200px)",
                                    opacity: isInView ? 1 : 0,
                                    transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s"
                                }}
                            >
                                Testing
                            </h2>
                            <p 
                                className='text-center text-sm text-black max-w-[200px] text-ellipsis line-clamp-2'
                                style={{
                                    transform: isInView ? "none" : "translateY(200px)",
                                    opacity: isInView ? 1 : 0,
                                    transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.7s"
                                }}
                            >
                                "Top quality hand made products!"
                            </p>
                        </div>
                    </div>


                            
                </motion.div>
            </div>
        </section>
    );
}
 
export default ReviewSection;