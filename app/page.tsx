import Navbar from "@/components/store-components/Navbar";
import Hero from "@/components/store-components/Hero";
import Carousel from "@/components/store-components/Carousel";
import Footer from "@/components/store-components/Footer";

import getProductImages from "@/actions/getProductImages";
import VideoSection from "@/components/store-components/VideoSection";
import TestimonialSection from "@/components/store-components/reviews-section/ReviewSection";
import CartModal from '@/components/store-components/modals/CartModal'



export default function Home() {

  // THE FOLLOWING GETS AN ARRAY OF OBJECTS BASED ON THE PUBLIC/IMAGES/MODELS FOLDER
  const productPhotos = getProductImages()
  const video = '/videos/winter-arial.mp4'
  const toggledCart = false

  return (
    <div>
      <Navbar add='shop our best sellers' redirect='/best-sellers'/>
      <main>
        {toggledCart && <CartModal /> }
        <Hero
          imageUrl='/images/nature/hero-2.jpg'
        />
        <Carousel
          productPhotos={productPhotos}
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
