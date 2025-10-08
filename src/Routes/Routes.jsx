import { createBrowserRouter } from "react-router";

import Home from "../component/Pages/Home";
import Apps from "../component/Pages/Apps";
import Roots from "../component/Lyaouts/Roots";
import Installation from "../component/Pages/Installation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: '/installation',
        Component: Installation
      }
    ],
  },
]);
