
import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header>
        <nav>
          <Link to="/">Home</Link> | <Link to="/menu">Menu</Link> |{" "}
          <Link to="/cart">Cart</Link>
        </nav>
      </header>

      <Outlet /> {/* the heart — pumps whichever page is active into view */}

      <footer>
        <p>© Addis Eats</p>
      </footer>
    </>
  );
}