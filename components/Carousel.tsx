import Card from '@/components/ui/Card'

interface CarouselProps {
    productPhotos: Array<{ imageUrl: string, productName: string }>,
    children?: React.ReactNode
}

const Carousel: React.FC<CarouselProps> = ({ productPhotos }) => {
    return ( 
        <section className='mb-12 overflow-x-hidden'>
            <div className='w-[600%] flex'>
                {productPhotos.map((photo, index) => 
                    <Card
                        key={index}
                        imageUrl={photo.imageUrl}
                        productName={photo.productName}
                    />
                )}
            </div>
        </section>    
    );
}
 
export default Carousel;