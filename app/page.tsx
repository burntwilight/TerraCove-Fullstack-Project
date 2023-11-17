import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Carousel from "@/components/Carousel";

export default function Home() {

  const productPhotos = [
    {imageUrl: '/images/models/1.jpg', productName: 'product 1'},
    {imageUrl: '/images/models/2.jpg', productName: 'product 2'},
    {imageUrl: '/images/models/3.jpg', productName: 'product 3'},
    {imageUrl: '/images/models/4.jpg', productName: 'product 4'},
    {imageUrl: '/images/models/5.jpg', productName: 'product 5'},
    {imageUrl: '/images/models/6.jpg', productName: 'product 6'},
    {imageUrl: '/images/models/7.jpg', productName: 'product 7'},
    {imageUrl: '/images/models/8.jpg', productName: 'product 8'},
  ]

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
      </main>
    </div>
  )
}
