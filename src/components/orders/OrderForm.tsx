import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const OrderForm = () => {
    const [formData, setFormData] = useState<any>({
        productId: "",
        userId: "",
        quantity: 1,
        status: "pending"
    })
    const [products, setProducts] = useState<any[]>([])
    const [users, setUsers] = useState<any[]>([])
    const params = useParams()
    const navigate = useNavigate()

    const loadDropdownData = async () => {
        const prod = await fetch("http://localhost:3001/products").then(res => res.json())
        const usr = await fetch("http://localhost:3001/users").then(res => res.json())
        setProducts(prod)
        setUsers(usr)
    }

    const getOrder = async () => {
        if (params.id) {
            const data = await fetch('http://localhost:3001/orders/' + params.id).then(res => res.json())
            setFormData(data)
        }
    }

    useEffect(() => {
        loadDropdownData()
        if (params?.id) {
            getOrder()
        }
    }, [params?.id])

    const valueUpdate = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const key = e.target.name;
        const type = e.target.type;
        const rawValue = e.target.value;
        const value = type === "number" ? (rawValue === "" ? "" : Number(rawValue)) : rawValue;

        setFormData({
            ...formData,
            [key]: value
        })
    }

    const save = async () => {
        let res;
        if (params.id) {
            res = await fetch("http://localhost:3001/orders/" + params.id, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            }).then(res => res.json())
        } else {
            res = await fetch("http://localhost:3001/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            }).then(res => res.json())
        }

        if (res) {
            setFormData({ productId: "", userId: "", quantity: 1, status: "pending" })
            navigate("/orders/list", { replace: true })
        }
    }

    return (
        <div className="p-3">
            <p className="text-xl font-bold">{params?.id ? "Edit" : "Create"} Order Form</p>
            <div className="grid grid-cols-3 gap-5">
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="productId">product</label>
                    <select onChange={valueUpdate} className="border border-gray-400" name="productId" id="productId" value={formData.productId}>
                        <option value="">-- select product --</option>
                        {products.map((p) => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="userId">user</label>
                    <select onChange={valueUpdate} className="border border-gray-400" name="userId" id="userId" value={formData.userId}>
                        <option value="">-- select user --</option>
                        {users.map((u) => (
                            <option key={u.id} value={u.id}>{u.name}</option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="quantity">quantity</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="number" name="quantity" id="quantity" value={formData.quantity} />
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="status">status</label>
                    <select onChange={valueUpdate} className="border border-gray-400" name="status" id="status" value={formData.status}>
                        <option value="pending">pending</option>
                        <option value="completed">completed</option>
                        <option value="cancelled">cancelled</option>
                    </select>
                </div>
            </div>
            <button onClick={save} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded my-6">Save</button>
        </div>
    )
}
export default OrderForm;