import Footer from '@/components/store-components/Footer';
import Navbar from '@/components/store-components/navbar/Navbar';
import SearchPage from '@/components/store-components/shop-page/ShopPage';
import { auth } from '@clerk/nextjs';
import { adds } from '@/adds/addsData';

const CollectionsPage = (context: any) => {
    const { userId } = auth()
    
    return (
        <div>
            <Navbar 
                adds={adds}
            />
            <SearchPage
                initialFilter={context.params.collection[0]}
            />
            <Footer />
        </div>
    );
};

export default CollectionsPage;