import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {
    return (
        <div>
            <h1>Your cart</h1>

            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    {cart.map((item) => (
                        <div key={item.id}>
                            <h3>{item.name}</h3>
                            <p>price: {item.price} ETB</p>
                            <button
                                onClick={() => {
                                    const updatedCart = cart.map((cartItem) =>
                                        cartItem.id === item.id ? 
                                    { ...cartItem, quantity: cartItem.quantity > 1 ? 
                                        cartItem.quantity - 1 : 1,}  : cartItem
                                    );

                                    setCart(updatedCart);
                                }}
                            > - </button>
                            <span>{item.quantity}</span>
                            <button
                                onClick={() => {
                                    const updatedCart = cart.map((cartItem) =>
                                        cartItem.id === item.id  ? 
                                    { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem );

                                    setCart(updatedCart);
                                }}
                            > + </button>
                            <button
                                onClick={() => {
                                    const updatedCart = cart.filter((cartItem) => cartItem.id !== item.id);
                                    setCart(updatedCart);
                                }}
                            > Remove </button>
                        </div>
                    ))}

                    <Link to="/checkout">
                        <button>Proceed to Checkout</button>
                    </Link>
                </>
            )}
        </div>
    );
}
export default Cart;