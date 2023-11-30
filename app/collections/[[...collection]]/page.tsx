import { auth } from '@clerk/nextjs';

import Navbar from '@/components/store-components/navbar/Navbar';
import SearchPage from '@/components/store-components/search-page/SearchPage';

const CollectionsPage = async (context: any) => {
    const {userId} = auth()
    
    return (
        <div>
            <Navbar 
                add='shop our best sellers' 
                redirect='/best-sellers'
                userId={userId}
            />
            <SearchPage 
                initialSearch={context.params.collection[0]}
            />
        </div>
    );
};

export default CollectionsPage;