import { Avatar, AvatarFallback, AvatarImage } from "@/components/shadcn-ui/avatar";

interface ReviewItemsProps {
    isInView: boolean, 
    imgUrl?: string,
    review: string,
}

const ReviewItem: React.FC<ReviewItemsProps> = ({ isInView, imgUrl, review }) => {
    return (
        <div className='flex flex-col items-center px-8'>
            <Avatar className="h-24 w-24 sm:h-32 sm:w-32">
            <AvatarImage 
                src={imgUrl}
                alt="Image"
            />
            <AvatarFallback
                className="bg-white"
            >RI</AvatarFallback>
            </Avatar>
            <h2 
                className='text-xl text-black pt-2'
                style={{
                    transform: isInView ? "none" : "translateY(100px)",
                    opacity: isInView ? 1 : 0,
                    transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s"
                }}
            >
                Testing
            </h2>
            <p 
                className='text-center text-sm text-black max-w-[200px] text-ellipsis line-clamp-2'
                style={{
                    transform: isInView ? "none" : "translateY(100px)",
                    opacity: isInView ? 1 : 0,
                    transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.7s"
                }}
            >
                "Top quality hand made products!"
            </p>
        </div>        
    );
}
 
export default ReviewItem;