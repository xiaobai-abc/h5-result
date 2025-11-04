import { createBrowserRouter, RouterProvider } from "react-router-dom";
import type {RouteObject} from "react-router-dom"
import NotFoundPage from "@/pages/not-found"

import TestPage from "@/pages/test"

const routes : RouteObject[] = [
  { path: "/", element: <TestPage /> }, 
  { path: "*", element: <NotFoundPage /> },
]

const router = createBrowserRouter(routes);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
