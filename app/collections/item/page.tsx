import Footer from '@/components/store-components/Footer';
import Navbar from '@/components/store-components/navbar/Navbar';
import { auth } from '@clerk/nextjs';
import { adds } from '@/adds/addsData';

const ItemsPage = (context: any) => {
    const { userId } = auth()

    
    return (
        <div>
            <Navbar 
                adds={adds}
                userId={userId}
            />
                
            <Footer />
        </div>
    );
};

export default ItemsPage;