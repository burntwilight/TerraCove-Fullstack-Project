import Navbar from "@/components/navbar/Navbar";
import HomePageHero from "@/components/HomePageHero";

export default function Home() {

  return (
    <div className="h-full">
      <Navbar add='shop our best sellers'/>
      <main>
        <HomePageHero
          img='/images/13.jpg'
        />
      </main>
    </div>
  )
}
