import ReactDOM from "react-dom/client";
import App from "./App";
import AboutPage from "./About/AboutPage";
import DownloadPage from "./Download/DownloadPage";
import ProductPage from "./Products/ProductPage";
import DetailsPage from "./Details/DetailsPage";
import { ApiData } from "./Data/ApiData";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import CartPage from "./Cart/CartPage";
import { CartProvider } from "react-use-cart";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/download",
    element: <DownloadPage />,
  },
  {
    path: "/products",
    element: <ProductPage />,
  },
  {
    path: "/details/:sayed",
    element: <DetailsPage />,
  },
  {
    path: "cart",
    element: <CartPage />,
  },
  {
    path: "*",
    element: <h1>404 - Page Not Found</h1>,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <ApiData>
   
      <RouterProvider router={router} />
   
  </ApiData>,
);
