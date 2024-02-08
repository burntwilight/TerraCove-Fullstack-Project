import ShopPage from '@/components/store-components/shop-page/ShopPage';

const CollectionsPage = ({ params }: any) => {
    return (
        <>
            <main className='min-w-[300px] overflow-x-hidden'>
                <ShopPage filterValueInUrl={params.collection[0]} />
            </main>
        </>
    );
};

export default CollectionsPage;
