import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from '@/components/shadcn-ui/avatar';

interface ReviewItemsProps {
    isInView: boolean;
    imgUrl?: string;
    review: string;
    customerName: string;
}

const ReviewItem: React.FC<ReviewItemsProps> = ({
    customerName,
    isInView,
    imgUrl,
    review,
}) => {
    const splitName = customerName.split(' ');
    return (
        <div className='flex flex-col items-center px-8 h-full'>
            <Avatar className='h-24 w-24 sm:h-32 sm:w-32'>
                <AvatarImage src={imgUrl} alt='Image' />
                <AvatarFallback className='bg-white'>
                    {splitName[0][0] + splitName[splitName.length - 1][0]}
                </AvatarFallback>
            </Avatar>
            <h2
                className='text-xl text-center pt-2 whitespace-nowrap'
                style={{
                    transform: isInView ? 'none' : 'translateY(100px)',
                    opacity: isInView ? 1 : 0,
                    transition:
                        'all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s',
                }}
            >
                {customerName}
            </h2>
            <p
                className='text-center text-sm max-w-[200px] text-ellipsis line-clamp-2 my-auto'
                style={{
                    transform: isInView ? 'none' : 'translateY(100px)',
                    opacity: isInView ? 1 : 0,
                    transition:
                        'all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.7s',
                }}
            >
                {`"${review}"`}
            </p>
        </div>
    );
};

export default ReviewItem;
