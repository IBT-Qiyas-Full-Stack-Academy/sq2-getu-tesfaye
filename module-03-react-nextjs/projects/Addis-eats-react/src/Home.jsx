import { Link } from "react-router-dom";

function Home() {
    return (
        <header className="header-section">
        <div className="logo">
            <span>Addis Eats</span>
        </div>
            
            <nav className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/menu">Menu</Link>
                <Link to="/menu/2">DishDetail</Link>
                <Link to="/cart">Cart</Link>
                <Link to="/checkout">Checkout</Link>
            </nav>
        
        </header>

    )
}
export default Home;