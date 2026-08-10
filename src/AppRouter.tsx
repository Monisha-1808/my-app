import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store'

import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import OrdersPage from './pages/OrdersPage'
import ProductLayout from './layout/ProductLayout'
import ProductPreview from './components/products/ProductPreview'
import LoginPage from './pages/Login'
import AuthLayout from './layout/AuthLayout'
import UnAuthLayout from './layout/UnAuthLayout'
import ProductForm from './components/products/ProductForm'
import ProductTable from './components/products/ProductTable'
import UserForm from './components/users/UserForm'
import UserTable from './components/users/UserTable'
import OrderForm from './components/orders/OrderForm'
import OrderTable from './components/orders/OrderTable'

function AppRouter() {
    const [login, setLogin] = useState(localStorage.getItem("isLoggedIn") === "true")

    return (
        <Provider store={store}>
            <BrowserRouter>
                <Routes>
                    {
                        login ? (
                            <Route element={<AuthLayout setLogin={setLogin} />}>
                                <Route index element={<Home />} />
                                <Route path="products" element={<ProductLayout />}>
                                    <Route index element={<ProductPage />} />
                                    <Route path="details/:id" element={<ProductPreview />} />
                                    <Route path="form" element={<ProductForm />} />
                                    <Route path="form/:id" element={<ProductForm />} />
                                    <Route path="list" element={<ProductTable />} />
                                </Route>
                                <Route path="users" element={<ProductLayout />}>
                                    <Route path="form" element={<UserForm />} />
                                    <Route path="form/:id" element={<UserForm />} />
                                    <Route path="list" element={<UserTable />} />
                                </Route>
                                <Route path="orders" element={<ProductLayout />}>
                                    <Route path="form" element={<OrderForm />} />
                                    <Route path="form/:id" element={<OrderForm />} />
                                    <Route path="list" element={<OrderTable />} />
                                </Route>
                                <Route path="ordersPage" element={<OrdersPage />} />
                            </Route>
                        ) : (
                            <Route element={<UnAuthLayout />}>
                                <Route index element={<LoginPage setLogin={setLogin} />} />
                            </Route>
                        )
                    }
                </Routes>
            </BrowserRouter>
        </Provider>
    )
}

export default AppRouter;