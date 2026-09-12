import {BrowserRouter, Routes, Route} from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './Home';
import Menu from './Menu';
import DishDetail from './DishDetail';
import Cart from './Cart';
import Checkout from './Checkout';
import Orders from './Orders';
import Header from './Header';
import Favorites from './Favorites';
import Admin from './Admin';



function App() {

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("addis-eats-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    localStorage.setItem("addis-eats-cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <BrowserRouter>
    <Header cart={cart} />
    <Routes>
      
      <Route path="/" element={<Home/>} />
      <Route path="/menu" element={
        <Menu 
        cart={cart} 
        setCart={setCart} 
        favorites={favorites} 
        setFavorites={setFavorites}/>} />

      <Route path="/menu/:id" element={<DishDetail cart={cart} setCart={setCart}/>} />
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>} />
      <Route path="/checkout" element={<Checkout cart={cart} />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/favorites" element={<Favorites favorites={favorites} />} />
      <Route path="/admin" element={<Admin />} />


    </Routes>
    </BrowserRouter>
  )
}
  
export default App;