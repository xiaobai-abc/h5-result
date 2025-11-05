import { createBrowserRouter, RouterProvider } from "react-router-dom";
import type { RouteObject } from "react-router-dom";
import NotFoundPage from "@/pages/not-found";
import IndexPage from "@/pages/index";
import TracePage from "@/pages/trace";
import TestPage from "@/pages/test";

const routes: RouteObject[] = [
  { path: "/", element: <IndexPage /> },
  { path: "/trace", element: <TracePage /> },
  { path: "/test", element: <TestPage /> },
  { path: "*", element: <NotFoundPage /> }
];

const router = createBrowserRouter(routes);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
