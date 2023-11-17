import Image from "next/image";

const Card = ({ imageUrl }) => {
    return (
        <div>
            <Image 
                width={400}
                height={1200}
                src={}
            />
            <p id="product_name"></p>
            <p id="price"></p>
        </div>
    );
}
 
export default Card;