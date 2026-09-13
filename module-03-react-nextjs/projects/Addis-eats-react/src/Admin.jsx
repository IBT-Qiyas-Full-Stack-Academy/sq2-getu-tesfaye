import { Link } from "react-router-dom";

function Admin() {
    return (
        <div>
            <h1>Admin Dashboard</h1>

            <h2>Menu Management</h2>
            <Link to="/admin/menu">manage Menu</Link>

            <h2>Order Management</h2>
            <Link to="/orders">Manage orders</Link>
        </div>
    );
}

export default Admin;