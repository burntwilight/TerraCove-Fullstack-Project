import Footer from '@/components/store-components/Footer';
import Navbar from '@/components/store-components/navbar/Navbar';
import { adds } from '@/constants/addsData';
import getSingleItem from '@/actions/db-actions/getSingleItem';

import ProductInformationCard from '@/components/store-components/item-information-page/ProductInformationCard';

const ItemsPage = async (context: any) => {
    const id = parseInt(context.params.id)
    let item = null
    
    if (id) {
        item = await getSingleItem(id)
    }

    return (
        <div>
            <Navbar 
                adds={adds}
            />
            {item ? 
                    <ProductInformationCard 
                        item={item}
                    />
                    :
                    <div className='flex flex-col justify-center items-center w-full h-full my-24'>
                        <h1 className='text-3xl font-bold mb-6'>No result for product</h1>
                        <p>Please retry your request</p>
                    </div>
            }
            <Footer />
        </div>
    );
};

export default ItemsPage;