import Footer from '@/components/store-components/Footer';
import Navbar from '@/components/store-components/navbar/Navbar';
import getSingleItem from '@/actions/db-actions/getSingleItem';
import ProductInformationPage from '@/components/store-components/item-information-page/ProductInformationPage';

const ItemsPage = async (context: any) => {
    const id = parseInt(context.params.id);
    let data = null;

    if (id) {
        data = await getSingleItem(id);
    }

    return (
        <>
            <Navbar />
            {data ? (
                <ProductInformationPage data={data} />
            ) : (
                <div className='flex flex-col justify-center items-center w-full h-full my-24'>
                    <h1 className='text-3xl font-bold mb-6'>
                        No result for product
                    </h1>
                    <p>Please retry your request</p>
                </div>
            )}
            <Footer />
        </>
    );
};

export default ItemsPage;
