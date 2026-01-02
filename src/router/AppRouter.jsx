import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Landing from "../pages/Landing/Landing";
import Home from "../pages/Home/Home";
import BookPage from "../pages/BookPage/BookPage";
import Checkout from "../pages/Checkout/Checkout";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
            <Route index element={<Landing />} />
            <Route path="home" element={<Home />} />
            <Route path="book/:id" element={<BookPage />} />
            <Route path="checkout" element={<Checkout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;