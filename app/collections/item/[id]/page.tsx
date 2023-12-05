import Footer from '@/components/store-components/Footer';
import Navbar from '@/components/store-components/navbar/Navbar';
import { auth } from '@clerk/nextjs';
import { adds } from '@/adds/addsData';
import getSingleItem from '@/actions/db-actions/getSingleItem';
import Image from 'next/image';

const ItemsPage = async (context: any) => {
    const { userId } = auth()
    const id = parseInt(context.params.id)
    let item = null
    
    if (id) {
        item = await getSingleItem(id)
    }

    
    return (
        <div>
            <Navbar 
                adds={adds}
                userId={userId}
            />
            {item ? 
                    <div>
                        <Image 
                            src={item.imageUrl}
                            width={450}
                            height={450}
                            alt={item.name}
                        />
                        <p>{item.description}</p>
                    </div>
                    :
                    <h1>No result for product</h1>
            }
            <Footer />
        </div>
    );
};

export default ItemsPage;