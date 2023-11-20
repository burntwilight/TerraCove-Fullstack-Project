import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Carousel from "@/components/Carousel";
import Footer from "@/components/Footer";

import getProductImages from "@/lib/getProductImages";
import VideoSection from "@/components/VideoSection";
import TestimonialSection from "@/components/TestimonialSection";

export default function Home() {

  // THE FOLLOWING GETS AN ARRAY OF OBJECTS BASED ON THE PUBLIC/IMAGES/MODELS FOLDER
  const productPhotos = getProductImages()
  const video = '/videos/winter-arial.mp4'

  return (
    <div>
      <Navbar add='shop our best sellers' redirect='/best-sellers'/>
      <main>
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
