import { Button } from "@/components/ui/button";

interface HomePageHeroProps {
    img: string,
}

const HomePageHero: React.FC<HomePageHeroProps> = ({ img }) => {
    return ( 
        <section
            className="relative w-full max-h-[90vh] overflow-hidden"
        >
            <div
                className="block h-full w-full"
            >
                <img 
                    className="w-full h-full object-cover inset-0 z-0 pointer-events-none select-none brightness-75" 
                    src={img} 
                    alt="Image Of Nature"
                />
            </div>

            <div className="absolute top-1/4 left-[10%] translate-y-50 z-10 uppercase">
                <h2 className="text-sm sm:text-lg md:text-2xl lg:text-3xl text-white mb-2">
                    On Sale
                </h2>
                <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl text-white">
                    Winter
                </h1>
                <Button className="border hover:bg-white hover:text-black hover:border-black uppercase text-center mt-2">
                    shop now
                </Button>
            </div>

        </section>
    );
}
 
export default HomePageHero;