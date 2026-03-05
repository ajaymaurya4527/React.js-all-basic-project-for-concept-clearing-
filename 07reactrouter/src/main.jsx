import './index.css';
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "./Layout.jsx"
import Home from "./Componanents/Home/Home.jsx";
import About from "./Componanents/About/About.jsx";
import Contact from "./Componanents/Contact Us/ContactUs.jsx";
import User from "./Componanents/User/User.jsx";
import Github from "./Componanents/Github/Github.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children:[
      {path:"",element:<Home/>},
      {path:"about",element:<About/>},
      {path:"contactus",element:<Contact/>},
      {path:"user/:userid",element:<User/>},
      {path:"github",element:<Github/>}
    ]
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)