import {BrowserRouter, Routes, Route} from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './Home';
import Menu from './Menu';
import DishDetail from './DishDetail';
import Cart from './Cart';
import Checkout from './Checkout';



function App() {

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("addis-eats-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("addis-eats-cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <BrowserRouter>
    <Routes>
      
      <Route path="/" element={<Home/>} />
      <Route path="/menu" element={<Menu cart={cart} setCart={setCart}/>} />
      <Route path="/menu/:id" element={<DishDetail cart={cart} setCart={setCart}/>} />
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>} />
      <Route path="/checkout" element={<Checkout cart={cart} />} />


    </Routes>
    </BrowserRouter>
  )
}
  
export default App;