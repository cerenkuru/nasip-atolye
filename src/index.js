import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import Urunlerimiz from "./pages/Urunlerimiz";
import ProductDetail from "./pages/ProductDetail";
import Layout from "./pages/Layout";
import Contact from "./pages/Contact";
import AdminApp from "./admin/Admin.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="home" replace /> },
      { path: "home", element: <App /> },
      { path: "products", element: <Urunlerimiz /> },
      { path: "products/:id", element: <ProductDetail /> },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        // ADMIN PANELİ ROTASI (NAV ve FOOTER'dan bağımsızdır)
        path: "/admin",
        element: <AdminApp />, // AdminApp bileşeni burada çağrılır
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
