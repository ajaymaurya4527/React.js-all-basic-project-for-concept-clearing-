import Footer from "./Componanents/Footer/Footer";
import Header from "./Componanents/Header/Header";
import { Outlet } from "react-router";

function Layout(){
    return(
        <>
        <Header/>
        <Outlet/>
        <Footer/>
        
        </>
    )
}

export default Layout