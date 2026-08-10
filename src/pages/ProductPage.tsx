import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCards";

const ProductPage = () => {

    const [products, setProducts] = useState<any[]>([]);

    const fetchProducts = async () => {
        const res = await fetch("http://localhost:3001/products");
        const data = await res.json();
        setProducts(data);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleProductClick = (productId: number) => {
        alert("Product clicked: " + productId);
    };

    return (
        <>
            <div className="grid grid-cols-6 gap-2">

                {products.map((ele) => (
                    <ProductCard
                        key={ele.id}
                        id={ele.id}
                        imageURL={ele.thumbnail}
                        title={ele.title}
                        offerPrice={ele.discountPer}
                        actualPrice={ele.actualPrice}
                        handleProductClick={handleProductClick}
                    />
                ))}

            </div>
        </>
    );
};

export default ProductPage;