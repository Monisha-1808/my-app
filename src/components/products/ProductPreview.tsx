import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"

const ProductPreview = () => {

    const params = useParams();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const getProduct = async () => {
        if (params.id) {
            setLoading(true);
            const data = await fetch('http://localhost:3001/products/' + params.id).then(res => {
                return res.json();
            });
            setProduct(data);
            setLoading(false);
        }
    }

    useEffect(() => {
        getProduct();
    }, [params.id])

    return (
        <div>
            {
                loading ? <p>Loading....</p> :
                <div className="grid grid-cols-2">
                    <div>
                        <img src={product.thumbnail} alt="" className="" />
                    </div>
                    <div className="flex flex-col font-medium text-lg">
                        <p>{product.name}</p>
                        <p>{product.description}</p>
                        <p>Actual Price: {product.actualPrice}</p>
                        <p>Discount %: {product.discountPer}</p>
                        <p>Discount Price: {product.discountPrice}</p>
                        <p>Rating: {product.rating}</p>
                        <p>Color: {product.color}</p>
                        <p>Size: {product.size}</p>
                    </div>
                </div>
            }
        </div>
    )
}

export default ProductPreview