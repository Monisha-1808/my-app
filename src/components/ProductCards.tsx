import { Link } from "react-router-dom"

interface ProductCardProps {
    id: number;
    imageURL: string;
    title: string;
    offerPrice: number;
    actualPrice: number;
    handleProductClick: (productId: number) => void;
}

const ProductCard = ({ id, imageURL, title, offerPrice, actualPrice, handleProductClick }: ProductCardProps) => {
    const findDiscountValue = () => {
        const discountAmount = (offerPrice / 100) * actualPrice
        const discountPrice = actualPrice - discountAmount
        return discountPrice
    }
    return (
        <div className="p-2 rounded-lg shadow-md border-2 border-gray-200">
            <div><img src={imageURL} alt="image" className="w-full h-48 object-cover" /></div>
            <p className="font-bold text-2xl">{title}</p>
            <div className="flex justify-between">
                <p className="text-gray-500 ">{findDiscountValue()}</p>
                <p className="font-bold line-through">{actualPrice}</p>
            </div>
            <div className="flex justify-center align-center mt-7">
                {/* <button onClick={ () => handleProductClick(title)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Add to cart</button> */}
                <Link to={'/products/details/' + id} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Preview</Link>
            </div>
        </div>
    )
}
export default ProductCard