import { createBrowserRouter } from "react-router-dom";
import App from "../src/App";
import Home from "../src/Components/Home";
import Product from "../src/Components/Product";
import PageNotFound from "../src/Components/PageNotFound";




let myRoutes = createBrowserRouter([
{
    path:'/',
    element : <App/>,
    children : [
        {
             element : <Home/>,
            index : true
        },
        {
            path : 'product/:id',
             element : <Product/>
            
        },
        {
            path : '*',
            element : <PageNotFound/>
            
        }

    ]
}
])

export default myRoutes