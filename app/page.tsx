import Hero from "@/components/store-components/home/Hero";
import Carousel from "@/components/store-components/home/Carousel";
import Footer from "@/components/store-components/Footer";

import getFirst50Items from '@/actions/db-actions/getFirst50Items'
import VideoSection from "@/components/store-components/home/VideoSection";
import ReviewSection from "@/components/store-components/reviews-section/ReviewSection";
import FeaturesSlice from "@/components/store-components/home/FeaturesSlice";
import Navbar from "@/components/store-components/navbar/Navbar";

import { adds } from '@/constants/addsData';
import CommitmentSection from "@/components/store-components/home/CommitmentSection";
import getReviews from "@/actions/db-actions/getReviews";


export default async function Home() {
  const itemsInformation = await getFirst50Items()
  const video = '/videos/winter-arial.mp4'
  const reviews = await getReviews()

  return (
    <>
      <Navbar 
        adds={adds}  
      />
      <main>
        {/* <Hero
          imageUrl='/images/nature/hero-2.jpg'
        /> */}
        <VideoSection
          video={video}
        />
        <Carousel
          itemsInformation={itemsInformation}
        />
        <CommitmentSection />
        <ReviewSection 
          reviews={reviews}
        />
        <FeaturesSlice />
        <Footer />
      </main>
    </>
  )
}
