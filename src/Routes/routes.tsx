import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import ProductDetails from "../components/Details/ProductDetails/ProductDetails";
import Home from "../components/home/Home";
import Products from "../components/Details/Products/Products";
import ProductCategory from "../components/Details/Products/ProductCategory";
import Contact from "../components/Contact/Contact";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <App/>,
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "/home",
                element: <Home/>
            },
            {
                path: "/product/:id",
                element: <ProductDetails/>
            },
            {
                path: "/products",
                element: <Products/>
            },
            {
                path: "/products/:cate",
                element: <ProductCategory/>
            },
            {
                path: "/contact",
                element: <Contact/>
            },
        ]
    },


])
