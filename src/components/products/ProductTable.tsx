import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const ProductTable = () => {
    const [ProductList, setProductList] = useState([])
    const getProducts = async () => {
        const res = await fetch("http://localhost:3001/products").then(res => {
            return res.json()
        })

        console.log(res)
        setProductList(res)
    }

    useEffect(() => {
        getProducts()
    }, [])
    const deleteProd = async(id:any)=>{
        const res= await fetch("http://localhost:3001/products/"+ id,{
            method:"DELETE",
        }).then (res =>{
            return res.json();
        })

        if(res){
            getProducts();
            alert("Deleted successfully.....")
        }
    }

    return (
        <div className="p-4 my-3">
            <div className="flex justify-between">
                <p className="text-xl font-bold">Products</p>
                <Link className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded float-right" to={'/products/form'}>Create new</Link>
            </div>
            <table className="border mt-6" border={2} cellPadding={2} cellSpacing={2}>
                <thead>
                    <tr>
                        <th className="border p-2.5">Name</th>
                        <th className="border p-2.5">Description</th>
                        <th className="border p-2.5">ActualPrice</th>
                        <th className="border p-2.5">DiscountPrice</th>
                        <th className="border p-2.5">DiscountPercentage %</th>
                        <th className="border p-2.5">Color</th>
                        <th className="border p-2.5">Rating</th>
                        <th className="border p-2.5">Actions</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        ProductList.map((prod:any) => (
                            <tr key ={prod.id}>
                                <td className="border p-2.5">{prod.name}</td>
                                <td className="border p-2.5">{prod.description}</td>
                                <td className="border p-2.5">{prod.actualPrice}</td>
                                 <td className="border p-2.5">{prod.discountPrice}</td>
                                <td className="border p-2.5">{prod.discountPer}%</td>
                                <td className="border p-2.5">{prod.color}</td>
                                <td className="border p-2.5">{prod.rating}</td>
                                <td className="border p-2.5 flex gap-2">
                                    <Link className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded float-right" to={'/products/form/'+ prod.id}>Edit</Link>
                                    <button onClick={()=>deleteProd(prod.id)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded float-right">Delete</button>
                                </td>
                            </tr>
                        ))
                    }

                </tbody>
            </table>
        </div>

    )
}
export default ProductTable