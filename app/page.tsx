import Navbar from "@/components/store-components/navbar/Navbar";
import Hero from "@/components/store-components/home/Hero";
import Carousel from "@/components/store-components/home/Carousel";
import Footer from "@/components/store-components/Footer";

import getFirst50Items from '@/actions/db-actions/getFirst50Items'
import VideoSection from "@/components/store-components/home/VideoSection";
import TestimonialSection from "@/components/store-components/reviews-section/ReviewSection";
// import { auth } from "@clerk/nextjs";



export default async function Home() {

  const itemsInformation = await getFirst50Items()
  const video = '/videos/winter-arial.mp4'
  // const { userId } = auth()
  // const adds = [
  //   { title: 'shop our best sellers', link: '/collections/best-sellers' },
  //   { title: 'free deliveries on orders over $60', link: '/api/payment' },
  // ]


  return (
    <div>
      {/* <Navbar
        adds={adds}
        userId={userId}
      /> */}
      <main>
        <Hero
          imageUrl='/images/nature/hero-2.jpg'
        />
        <Carousel
          itemsInformation={itemsInformation}
        />
        <VideoSection
          video={video}
        />
        <TestimonialSection />
        <Footer />
      </main>
    </div>
  )
}
