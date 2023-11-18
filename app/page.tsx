import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Carousel from "@/components/Carousel";
import Footer from "@/components/Footer";

import getProductImages from "@/lib/getProductImages";

export default function Home() {

  // THE FOLLOWING GETS AN ARRAY OF OBJECTS BASED ON THE PUBLIC/IMAGES/MODELS FOLDER
  const productPhotos = getProductImages()

  return (
    <div>
      <Navbar add='shop our best sellers'/>
      <main>
        <Hero
          imageUrl='/images/nature/hero-2.jpg'
        />
        <Carousel
          productPhotos={productPhotos}
        />
        <Footer />
      </main>
    </div>
  )
}
