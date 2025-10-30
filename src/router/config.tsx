
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Sorteos from "../pages/sorteos/page";
import Admin from "../pages/admin/page";
import SorteoForm from "../pages/sorteo-form/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/sorteos",
    element: <Sorteos />,
  },
  {
    path: "/admin",
    element: <Admin />,
  },
  {
    path: "/sorteo/:id",
    element: <SorteoForm />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
