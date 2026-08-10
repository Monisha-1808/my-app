import { Link, useNavigate } from "react-router-dom";

interface NavbarProps {
    setLogin: (value: boolean) => void;
}

const Navbar = ({ setLogin }: NavbarProps) => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("isLoggedIn");
        setLogin(false);
        navigate("/", { replace: true });
    }

    return (
        <nav className="bg-amber-100 flex gap-4 font-medium text-lg items-center">
            <Link to={'/'}>Home </Link>
            <Link to={'/products'}>ProductPage </Link>
            <Link to="/OrdersPage">OrdersPage </Link>
            <Link to={'/products/list'}>Product List</Link>
            <Link to={'/users/list'}>Users</Link>
            <Link to={'/orders/list'}>Orders</Link>
            <button onClick={logout} className="bg-olive-100 ml-auto text-red-500">Logout</button>
        </nav>
    )
}
export default Navbar;