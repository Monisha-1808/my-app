import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UserForm = () => {
    const [formData, setFormData] = useState<any>({
        name: "",
        email: "",
        phone: "",
        role: ""
    })
    const params = useParams()
    const navigate = useNavigate()

    const getUser = async () => {
        if (params.id) {
            const data = await fetch('http://localhost:3001/users/' + params.id).then(res => {
                return res.json();
            })
            setFormData(data)
        }
    }

    useEffect(() => {
        if (params?.id) {
            getUser()
        } else {
            setFormData({ name: "", email: "", phone: "", role: "" })
        }
    }, [params?.id])

    const valueUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
        const key = e.target.name;
        const value = e.target.value;
        setFormData({
            ...formData,
            [key]: value
        })
    }

    const save = async () => {
        let res;
        if (params.id) {
            res = await fetch("http://localhost:3001/users/" + params.id, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            }).then(res => res.json())
        } else {
            res = await fetch("http://localhost:3001/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            }).then(res => res.json())
        }

        if (res) {
            setFormData({ name: "", email: "", phone: "", role: "" })
            navigate("/users/list", { replace: true })
        }
    }

    return (
        <div className="p-3">
            <p className="text-xl font-bold">{params?.id ? "Edit" : "Create"} User Form</p>
            <div className="grid grid-cols-3 gap-5">
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="name">name</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="text" name="name" id="name" value={formData.name} />
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="email">email</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="email" name="email" id="email" value={formData.email} />
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="phone">phone</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="text" name="phone" id="phone" value={formData.phone} />
                </div>
                <div className="flex flex-col">
                    <label className="text-lg font-medium" htmlFor="role">role</label>
                    <input onChange={valueUpdate} className="border border-gray-400" type="text" name="role" id="role" value={formData.role} />
                </div>
            </div>
            <button onClick={save} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded my-6">Save</button>
        </div>
    )
}
export default UserForm;