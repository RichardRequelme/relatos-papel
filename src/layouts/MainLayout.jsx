import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Carrito from "../components/Carrito/Carrito";
import Footer from "../components/Footer/Footer";

function MainLayout() {
  return (
    <>
      <Header />
      <Carrito />
      <Outlet />
      <Footer />
    </>
  );
}

export default MainLayout;