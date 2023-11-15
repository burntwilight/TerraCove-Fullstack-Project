import Loader from '@/components/Loader'

const Loading = () => {
    return (
        <div className="h-full">
            <Loader
                twLineHeight="leading-loose"
                twBackground="bg-zinc-400"
                imgUrl="/images/7.jpg"      
            />
        </div>
    );
}
 
export default Loading;