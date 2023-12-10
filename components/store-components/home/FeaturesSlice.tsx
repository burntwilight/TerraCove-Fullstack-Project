import { TbTruckDelivery } from "react-icons/tb";
import { RiRewindLine } from "react-icons/ri";
import { MdOutlineDiscount } from "react-icons/md";
import Link from "next/link";

const FeaturesSlice = () => {
  return (
    <section className="flex sm:flex-row flex-col items-center justify-evenly py-4 mb-8 h-full sm:h-24 sm:w-full sm:px-4">
      <div className="flex justify-center h-full border-b sm:w-full sm:border-r sm:border-b-0 my-2">
        <Link className="flex items-center" href={'/delivery-information'}>
          <TbTruckDelivery />
          <h3 className="pl-1 text-lg line-clamp-1">Free Delivery Over $60</h3>
        </Link>
      </div>
      <div className="flex justify-center sm:w-full h-full border-b sm:border-none my-2">
        <Link className="flex items-center" href={'/eco-member'}>
          <MdOutlineDiscount />
          <h3 className="pl-1 text-lg line-clamp-1">Eco1 Get 15% off</h3>
        </Link>
      </div>
      <div className="flex justify-center border-b sm:border-l sm:border-b-0 h-full sm:w-full my-2">
        <Link className="flex items-center" href={'/returns'}>
          <RiRewindLine />
          <h3 className="pl-1 text-lg line-clamp-1">Free Returns</h3>
        </Link>
      </div>
    </section>
  );
};

export default FeaturesSlice;
