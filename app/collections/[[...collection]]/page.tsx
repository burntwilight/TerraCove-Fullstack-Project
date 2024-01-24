import SearchPage from '@/components/store-components/shop-page/ShopPage';

const CollectionsPage = (context: any) => {
    return (
        <>
            <main className='min-w-[300px] overflow-x-hidden'>
                <SearchPage initialFilter={context.params.collection[0]} />
            </main>
        </>
    );
};

export default CollectionsPage;
