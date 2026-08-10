import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const ProductForm = () => {
    const [formData, setFormData] = useState<any>({})
    const params = useParams()
    const navigate=useNavigate()

     const getProduct = async() =>{
        if(params.id){
            const data = await fetch('http://localhost:3001/products/' + params.id).then(res=>{
                return res.json();
            })

            setFormData(data)
        }
    }

    useEffect(()=>{
        if(params?.id){
            getProduct()
        }else{
            setFormData({})
        }
    },[params?.id])

    const valueUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
        const key = e.target.name;
        const type= e.target.type;
        const rawValue = e.target.value;

        const value = type === "number" ? (rawValue === "" ? "" : Number(rawValue)) : rawValue;

        setFormData({
            ...formData,
            [key]: value
        })
    }
    useEffect(()=>{
        const updatedDiscountPrice=updateDiscountPrice(formData.actualPrice,formData.discountPer)
        setFormData({
            ...formData,
            discountPrice: updatedDiscountPrice
        })
    },[formData.actualPrice,formData.discountPer])

    const updateDiscountPrice = (actualPrice: number, discountPer: number) => {
        if (actualPrice && discountPer) {
            const discountAmt = (discountPer / 100) * actualPrice
            const discountPrice= actualPrice-discountAmt
            return discountPrice;
        }else{
            return 0;
        }
    }
    const save = async() => {
        let res;
        if(params.id){
            res= await fetch("http://localhost:3001/products/" +params.id,{
            method:"PUT",
            headers: { 'Content-Type': 'application/json' },
            body:JSON.stringify(formData),
        }).then (res =>{
            return res.json();
        })
        }else{
            res= await fetch("http://localhost:3001/products",{
            method:"POST",
            headers: { "Content-Type": "application/json" },
            body:JSON.stringify(formData)
        }).then (res =>{
            return res.json();
        })
        }

        if(res){
            console.log(res)
            setFormData({
                name:"",
                description:"",
                actualPrice:0,
                discountPrice:0,
                color:"",
                size:"",
                discountPer:0,
                rating:0

            })
            navigate("/products/list",{
                replace:true
            })
        }
    }

    return (
        <div className="p-3">
            <p className="text-xl font-bold">{params?.id ? "Edit":"Create"}Product Form</p>
            <div className="grid grid-cols-3 gap-5">
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="name">name</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="text" name="name" id="name" value={formData.name}/>
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="description">description</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="text" name="description" id="description" value={formData.description}/>
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="actualPrice">actualPrice</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="number" name="actualPrice" id="actualPrice" value={formData.actualPrice}/>
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="discountPer">discountPer</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="number" name="discountPer" id="discountPer" value={formData.discountPer} />
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="discountPrice">discountPrice</label>
                    <input disabled onChange={valueUpdate} className="border border-gray-400" type="number" name="discountPrice" id="discountPrice" value={formData.discountPrice} />
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="color">color</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="color" name="color" id="color" value={formData.color} />
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="size">size</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="number" name="size" id="size" value={formData.size}/>
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="rating">rating</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="number" name="rating" id="rating" value={formData.rating}/>
                </div>
            </div>
            <button onClick={save} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded my-6">Save</button>
        </div>
    )
}
export default ProductForm 