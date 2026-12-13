import { createBrowserRouter, Navigate } from "react-router";
import { RootLayout } from "./layout";
import AboutPage from "@/pages/about";
import ContactPage from "@/pages/contact";
import BlogIndexPage from "@/pages/blog";
import PostPage from "@/pages/post-page";

const lista = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <h1>Hola</h1>,
      },
      {
        path: "blog",
        element: <BlogIndexPage />,
      },
      {
        path: "blog/:article",
        element: <PostPage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "contact",
        element: <ContactPage />,
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
];

export const appRouter = createBrowserRouter(lista);
