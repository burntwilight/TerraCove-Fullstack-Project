import { Button } from "@/components/shadcn-ui/button";
import Image from "next/image";

interface ProductInformationCardProps {
  item: any;
}

const ProductInformationCard: React.FC<ProductInformationCardProps> = ({ item }) => {
  return (
    <main className="w-full h-full">
      <div className="flex flex-col items-center md:w-5/6 md:mx-auto md:flex-row justify-between h-full p-6 lg:p-12">
        <Image
          src={item.imageUrl}
          width={450}
          height={450}
          alt={item.name}
          className="rounded-md"
        />
        <div className="flex flex-col justify-between py-6 px-4 lg:px-8 xl:px-12">
          <div className="w-full">
            <h1 className="text-black text-3xl pb-2">{item.name}</h1>
            <h2 className="text-black text-3xl py-2">${item.price}</h2>
          </div>
          <div className="w-full">
            <p className="text-black text-lg py-2">{item.description}</p>
            {item.sizes && 
                <div>
                    <p>In US sizes</p>
                    <ul>
                        <li className="border border-black">XS</li>
                        <li className="border border-black">S</li>
                        <li className="border border-black">M</li>
                        <li className="border border-black">L</li>
                        <li className="border border-black">XL</li>
                    </ul>
                </div>
            }
          </div>
          <Button className="capitalize text-white text-2xl mt-8 lg:text-3xl">
            Add To Bag
          </Button>
        </div>
      </div>
    </main>
  );
};

export default ProductInformationCard;

