import Hero from '@/components/store-components/home/Hero';
import Carousel from '@/components/store-components/home/Carousel';

import getFirst50Items from '@/actions/db-actions/getFirst50Items';
import VideoSection from '@/components/store-components/home/VideoSection';
import ReviewSection from '@/components/store-components/home/reviews-section/ReviewSection';
import FeaturesSlice from '@/components/store-components/home/FeaturesSlice';

import CommitmentSection from '@/components/store-components/home/CommitmentSection';
import getReviews from '@/actions/db-actions/getReviews';
import { InfiniteMovingCards } from '@/components/store-components/home/reviews-section/InfiniteMovingCards';

export default async function Home() {
    const itemsInformation = await getFirst50Items();
    const reviews = await getReviews();

    return (
        <>
            <main className='min-w-[300px] overflow-x-hidden'>
                {/* <Hero imageUrl='/images/nature/hero-2.jpg'/> */}
                <VideoSection />
                <Carousel itemsInformation={itemsInformation} />
                <CommitmentSection />
                <ReviewSection reviews={reviews} />
                <FeaturesSlice />
                {/* <InfiniteMovingCards items={[{ quote: 'string', name: 'string', title: 'string', }]} /> */}
            </main>
        </>
    );
}
