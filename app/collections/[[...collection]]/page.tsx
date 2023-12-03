import { auth } from '@clerk/nextjs';

import Navbar from '@/components/store-components/navbar/Navbar';
import SearchPage from '@/components/store-components/search-page/SearchPage';

const CollectionsPage = (context: any) => {
    // const {userId} = auth()
    // const adds = [
    //     { title: 'shop our best sellers', link: '/collections/best-sellers' },
    //     { title: 'free deliveries on orders over $60', link: '/api/payment' },
    // ]
    
    return (
        <div>
            {/* <Navbar 
                adds={adds}
                userId={userId}
            /> */}
            <SearchPage
                initialSearch={context.params.collection[0]}
            />
        </div>
    );
};

export default CollectionsPage;