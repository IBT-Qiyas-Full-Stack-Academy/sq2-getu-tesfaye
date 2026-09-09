import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './Home';
import Menu from './Menu';
import DishDetail from './DishDetail';
import Cart from './Cart';
import Checkout from './Checkout';



function App() {
  return (
    <BrowserRouter>
    <Routes>
      
      <Route path="/" element={<Home/>} />
      <Route path="/menu" element={<Menu/>} />
      <Route path="/menu/:id" element={<DishDetail/>} />
      <Route path="/cart" element={<Cart/>} />
      <Route path="/checkout" element={<Checkout/>} />


    </Routes>
    </BrowserRouter>
  )
}
  
export default App;