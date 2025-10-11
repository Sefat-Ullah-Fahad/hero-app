import { createBrowserRouter } from "react-router";

import Home from "../component/Pages/Home";
import Apps from "../component/Pages/Apps";
import Roots from "../component/Lyaouts/Roots";
import Installation from "../component/Pages/Installation";
import Error from "../component/Pages/Error";
import AppsDetails from "../component/Pages/AppsDetails";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    errorElement: <Error></Error> , 
    children: [
      {
        path: "/",
        Component: Home,
        hydrateFallbackElement: <p>Loading.....</p>,
        // loader: () => fetch('./public/appsData.json')
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: '/installation',
        Component: Installation
      },
      {
        path: '/appsDetails/:id',
        element: <AppsDetails></AppsDetails>
      }
    ],
  },
 
]);


