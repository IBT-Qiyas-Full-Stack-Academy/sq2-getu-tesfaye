import { Link } from "react-router-dom";

function Header({cart})  {
    return (

        <header className="header-section">
            <div className="logo">
                <span>Addis Eats</span>
            </div>

            <nav className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/menu">Menu</Link>
                <Link to="/favorites">❤️</Link>
                <Link to="/cart">🛍️<span> ({cart.length})</span></Link>
                <Link to="/orders">Orders</Link>
                <Link to="/login">Login</Link>
                
            </nav>
          
        </header>
    )
}
export default Header;
    
