import { Outlet } from "react-router-dom"
import Navbar from "../components/common/Navbar"

interface AuthLayoutProps {
    setLogin: (value: boolean) => void;
}

const AuthLayout = ({ setLogin }: AuthLayoutProps) => {
    return (
        <div>
            <Navbar setLogin={setLogin} />
            <Outlet />
        </div>
    )
}

export default AuthLayout