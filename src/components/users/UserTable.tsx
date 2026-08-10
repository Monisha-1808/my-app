import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const UserTable = () => {
    const [userList, setUserList] = useState<any[]>([])

    const getUsers = async () => {
        const res = await fetch("http://localhost:3001/users").then(res => res.json())
        setUserList(res)
    }

    useEffect(() => {
        getUsers()
    }, [])

    const deleteUser = async (id: string) => {
        const res = await fetch("http://localhost:3001/users/" + id, {
            method: "DELETE",
        }).then(res => res.json())

        if (res) {
            getUsers();
            alert("Deleted successfully.....")
        }
    }

    return (
        <div className="p-4 my-3">
            <div className="flex justify-between">
                <p className="text-xl font-bold">Users</p>
                <Link className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded float-right" to={'/users/form'}>Create new</Link>
            </div>
            <table className="border mt-6" border={2} cellPadding={2} cellSpacing={2}>
                <thead>
                    <tr>
                        <th className="border p-2.5">Name</th>
                        <th className="border p-2.5">Email</th>
                        <th className="border p-2.5">Phone</th>
                        <th className="border p-2.5">Role</th>
                        <th className="border p-2.5">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        userList.map((user) => (
                            <tr key={user.id}>
                                <td className="border p-2.5">{user.name}</td>
                                <td className="border p-2.5">{user.email}</td>
                                <td className="border p-2.5">{user.phone}</td>
                                <td className="border p-2.5">{user.role}</td>
                                <td className="border p-2.5 flex gap-2">
                                    <Link className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded float-right" to={'/users/form/' + user.id}>Edit</Link>
                                    <button onClick={() => deleteUser(user.id)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded float-right">Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default UserTable