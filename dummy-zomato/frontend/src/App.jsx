
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import RestaurantDetail from "./pages/RestaurantDetail";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import NotFound from "./pages/NotFound";
import CartProvider from "./context/CartContext";
import "./styles.css";

export default function App(){
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/restaurants" element={<Restaurants/>}/>
          <Route path="/restaurants/:id" element={<RestaurantDetail/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/orders" element={<Orders/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
        <div className="footer">
          <div className="container">Dummy Zomato • Built with React & Spring Boot</div>
        </div>
      </CartProvider>
    </BrowserRouter>
  )
}
