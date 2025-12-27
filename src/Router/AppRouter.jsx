import React, { Children } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import MainPage from "../Pages/MainPage";
import Song from "../Pages/Song";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../Components/Login";
import Register from "../Components/Register";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        {
          path: "",
          element: <MainPage />,
        },
        {
          path: "",
          element: <Song />,
        },
      ],
    },
    {
      path: "/auth",
      element: <AuthLayout />,
      children: [
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "register",
          element: <Register />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRouter;
