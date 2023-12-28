import Footer from '@/components/store-components/Footer';
import Navbar from '@/components/store-components/navbar/Navbar';
import SearchPage from '@/components/store-components/shop-page/ShopPage';
import { ADDS } from '@/constants/addsData';

const CollectionsPage = (context: any) => { 
    return (
        <main>
            <Navbar 
                ADDS={ADDS}
            />
            <SearchPage
                initialFilter={context.params.collection[0]}
            />
            <Footer />
        </main>
    );
};

export default CollectionsPage;