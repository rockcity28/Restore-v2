import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../layout/App"
import Catalog from "../../features/catalog/Catalog";
import ProductDetails from "../../features/catalog/ProductDetails";
import Aboutpage from "../../features/about/Aboutpage";
import ContactPage from "../../features/contact/ContactPage";
import HomePage from "../../features/home/HomePage";
import ServerError from "../api/errors/ServerError";
import NotFound from "../api/errors/NotFound";
import BasketPage from "../../features/basket/BasketPage";
import CheckoutPage from "../../features/chackout/CheckoutPage";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
        {path: '', element:<HomePage />},
        {path: '/catalog', element:<Catalog />},
        {path: '/catalog/:id', element:<ProductDetails />},
        {path: '/about', element:<Aboutpage />},
        {path: '/contact', element:<ContactPage />},
        {path: '/basket', element:<BasketPage />},
        {path: '/checkout', element:<CheckoutPage />},
        {path: '/server-error', element: <ServerError />},
        {path: '/not-found', element: <NotFound /> },
        {path: '*', element: <Navigate replace to="/not-found" /> }
    ]
  }
]);