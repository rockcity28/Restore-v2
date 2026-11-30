import { createBrowserRouter } from "react-router-dom";
import App from "../layout/App"
import Catalog from "../../features/catalog/Catalog";
import ProductDetails from "../../features/catalog/ProductDetails";
import Aboutpage from "../../features/about/Aboutpage";
import ContactPage from "../../features/catalog/contact/ContactPage";
import HomePage from "../../features/home/HomePage";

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
    ]
  }
]);