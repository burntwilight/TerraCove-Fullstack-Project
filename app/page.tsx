import Navbar from "@/components/store-components/navbar/Navbar";
import Hero from "@/components/store-components/Hero";
import Carousel from "@/components/store-components/Carousel";
import Footer from "@/components/store-components/Footer";

import getProductImages from "@/actions/getProductImages";
import VideoSection from "@/components/store-components/VideoSection";
import TestimonialSection from "@/components/store-components/reviews-section/ReviewSection";
import CartModal from '@/components/store-components/modals/CartModal'
import { auth } from "@clerk/nextjs";



export default function Home() {

  // THE FOLLOWING GETS AN ARRAY OF OBJECTS BASED ON THE PUBLIC/IMAGES/MODELS FOLDER
  // Need to change this to get product information from Database

  const productInformation = getProductImages()
  const video = '/videos/winter-arial.mp4'
  const {userId} = auth()

  return (
    <div>
      <Navbar 
        add='shop our best sellers' 
        redirect='/best-sellers'
        userId={userId}
      />
      <main>
        <CartModal />
        <Hero
          imageUrl='/images/nature/hero-2.jpg'
        />
        <Carousel
          productInformation={productInformation}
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
