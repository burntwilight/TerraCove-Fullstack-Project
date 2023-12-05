import { Button } from "@/components/shadcn-ui/button";
import Image from "next/image";
import Link from "next/link";

interface HomePageHeroProps {
    imageUrl: string,
}

const HomePageHero: React.FC<HomePageHeroProps> = ({ imageUrl }) => {
    
    return ( 
        <section
            className="relative w-full max-h-[90vh] overflow-hidden
            mb-12"
        >
            <div
                className="block h-full w-full"
            >
                <Image
                    className="w-full h-full object-cover inset-0 z-10 pointer-events-none select-none brightness-75"
                    width={2000}
                    height={1600}
                    src={imageUrl} 
                    alt="Image Of Nature"
                    priority
                />
            </div>

            <div className="absolute top-1/4 left-[10%] translate-y-50 z-10 uppercase line-clamp-3 whitespace-nowrap">
                <h2 className="text-sm sm:text-lg md:text-2xl lg:text-3xl text-white mb-2">
                    now available
                </h2>
                <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl text-white">
                    Winter
                </h1>
                <Button className="bg-orange-900 border hover:bg-white hover:text-black hover:border-black uppercase text-center mt-2"
                    size={'lg'}
                >
                    <Link
                        href={'/collections/winter'}
                    >shop now</Link>
                </Button>
            </div>

        </section>
    );
}
 
export default HomePageHero;