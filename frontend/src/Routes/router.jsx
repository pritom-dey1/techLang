import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Homelayout from "../Layouts/Homelayout";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Homelayout></Homelayout>,
        children:[
            {
                index: true,
                element: <Home/>
            }
        ]
    }
])