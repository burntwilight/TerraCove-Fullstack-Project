import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Carousel from "@/components/Carousel";

export default function Home() {

  const productPhotos = [
    {imageUrl: '/images/6.jpg', productName: 'product 1'},
    // {imageUrl: '/images/2.jpg', productName: 'product 2'},
    // {imageUrl: '/images/3.jpg', productName: 'product 3'},
    // {imageUrl: '/images/4.jpg', productName: 'product 4'},
    // {imageUrl: '/images/5.jpg', productName: 'product 5'}
  ]

  return (
    <div>
      <Navbar add='shop our best sellers'/>
      <main>
        <Hero
          imageUrl='/images/13.jpg'
        />
        <Carousel
          productPhotos={productPhotos}
        />
      </main>
    </div>
  )
}
