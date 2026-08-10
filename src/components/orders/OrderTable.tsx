import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const OrderTable = () => {
    const [orderList, setOrderList] = useState<any[]>([])
    const [products, setProducts] = useState<any[]>([])
    const [users, setUsers] = useState<any[]>([])

    const getOrders = async () => {
        const res = await fetch("http://localhost:3001/orders").then(res => res.json())
        setOrderList(res)
    }

    const loadLookups = async () => {
        const prod = await fetch("http://localhost:3001/products").then(res => res.json())
        const usr = await fetch("http://localhost:3001/users").then(res => res.json())
        setProducts(prod)
        setUsers(usr)
    }

    useEffect(() => {
        getOrders()
        loadLookups()
    }, [])

    const productName = (id: string) => products.find(p => p.id === id)?.name || id
    const userName = (id: string) => users.find(u => u.id === id)?.name || id

    const deleteOrder = async (id: string) => {
        const res = await fetch("http://localhost:3001/orders/" + id, {
            method: "DELETE",
        }).then(res => res.json())

        if (res) {
            getOrders();
            alert("Deleted successfully.....")
        }
    }

    return (
        <div className="p-4 my-3">
            <div className="flex justify-between">
                <p className="text-xl font-bold">Orders</p>
                <Link className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded float-right" to={'/orders/form'}>Create new</Link>
            </div>
            <table className="border mt-6" border={2} cellPadding={2} cellSpacing={2}>
                <thead>
                    <tr>
                        <th className="border p-2.5">Product</th>
                        <th className="border p-2.5">User</th>
                        <th className="border p-2.5">Quantity</th>
                        <th className="border p-2.5">Status</th>
                        <th className="border p-2.5">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        orderList.map((order) => (
                            <tr key={order.id}>
                                <td className="border p-2.5">{productName(order.productId)}</td>
                                <td className="border p-2.5">{userName(order.userId)}</td>
                                <td className="border p-2.5">{order.quantity}</td>
                                <td className="border p-2.5">{order.status}</td>
                                <td className="border p-2.5 flex gap-2">
                                    <Link className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded float-right" to={'/orders/form/' + order.id}>Edit</Link>
                                    <button onClick={() => deleteOrder(order.id)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded float-right">Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default OrderTable;