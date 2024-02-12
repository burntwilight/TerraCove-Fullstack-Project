'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ReviewItem from './ReviewItem';
import LOCALAVATARIMAGES from '@/constants/localAvatarImages';
import { Reviews } from '@prisma/client';

interface ReviewSectionProps {
    reviews: Reviews[];
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ reviews }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    return (
        <section
            ref={ref}
            className='flex items-center justify-center h-full mb-12 overflow-hidden'
        >
            <div className='bg-background w-full mx-12 h-80 text-foreground'>
                <motion.div
                    className='flex flex-col justify-center items-center pt-4'
                    style={{
                        transform: isInView ? 'none' : 'translateY(100px)',
                        opacity: isInView ? 1 : 0,
                        transition:
                            'all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s',
                    }}
                >
                    <h2 className='uppercase text-4xl sm:text-5xl font-semibold pb-4'>
                        Reviews
                    </h2>
                    <div
                        className='scrollercontainer w-full scroller-gradient'
                        data-animated={true}
                    >
                        <ul
                            className='scrollercontent flex w-full'
                            data-animated={true}
                        >
                            {reviews.map((review: any, index: number) => (
                                <li key={index}>
                                    <ReviewItem
                                        customerName={review.customerName}
                                        review={review.review}
                                        imgUrl={review.avatarImageUrl}
                                        isInView={isInView}
                                    />
                                </li>
                            ))}
                            {reviews.map((review: any, index: number) => (
                                <li key={index + review.id}>
                                    <ReviewItem
                                        customerName={review.customerName}
                                        review={review.review}
                                        imgUrl={review.avatarImageUrl}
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
};

export default ReviewSection;
