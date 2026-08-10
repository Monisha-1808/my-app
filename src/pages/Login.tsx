import { useState } from "react"

interface LoginPageProps {
    setLogin: (value: boolean) => void;
}

const LoginPage = ({ setLogin }: LoginPageProps) => {

    const [loginDetails, setloginDetails] = useState<any>({
        username: "",
        password: ""
    })

    const login = () => {
        fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(loginDetails),
            credentials: 'include'
        })
            .then(res => res.json())
            .then((data) => {
                if (data?.accessToken) {
                    localStorage.setItem("isLoggedIn", "true");
                    setLogin(true);
                } else {
                    alert("Login failed. Please check your username and password.");
                }
            });
    }

    const valueUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
        const key = e.target.name;
        const value = e.target.value;
        const data = {
            ...loginDetails,
            [key]: value
        }
        setloginDetails(data)
    }
    return (
        <div className="grid grid-cols-6">
            <div className="cols-span-3">
                Image
            </div>
            <div className="cols-span-3">
                <div>
                    <div className="flex flex-col">
                        <label className="text-lg font-medium" htmlFor="username">username</label>
                        <input onChange={valueUpdate} className="border border-gray-400" type="text" name="username" id="username" />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-lg font-medium" htmlFor="password">password</label>
                        <input onChange={valueUpdate} className="border border-gray-400" type="password" name="password" id="password" />
                    </div>
                    <button onClick={login} className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">login</button>
                </div>
            </div>
        </div>
    )
}
export default LoginPage;