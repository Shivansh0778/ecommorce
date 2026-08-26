import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import CategoryPage from "./Pages/CategoryPage";
import WinterPage from "./Pages/WinterPage";
import SummerPage from "./Pages/SummerPage";
import PartyWear from "./Pages/PartyWear";
import Loader from "./Components/Loader"; // Create this component
import { useState, useEffect } from "react";
import NotFound from "./Components/NotFound";
import CartPage from "./Pages/CartPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },

  {
    path: "/category",
    element: <CategoryPage />,
  },
  {
    path: "/winterWear",
    element: <WinterPage />,
  },
  {
    path: "/summerWear",
    element: <SummerPage />,
  },
  {
    path: "/partyWear",
    element: <PartyWear />,
  },
  {
    path: "/cart",
    element: <CartPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function initialize() {
      await new Promise((resolve) => setTimeout(resolve, 4000));
      setLoading(false);
    }

    initialize();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return <RouterProvider router={router} />;
}

export default App;
