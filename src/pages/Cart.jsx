
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

function Cart({ cart, onUpdateQuantity, onRemoveItem }) {
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cart.length === 0) {
        return (
            <section className="cart-page">
                <div className="empty-cart">
                    <ShoppingBag size={60} />
                    <h2>Your cart is empty</h2>
                    <p>Looks like you haven't added anything yet.</p>
                    <button onClick={() => window.history.back()}>
                        Continue Shopping
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section className="cart-page">
            <h1>Shopping Cart</h1>
            <p className="cart-subtitle">
                You have {cart.reduce((sum, item) => sum + item.quantity, 0)} items in your cart.
            </p>

            <div className="cart-layout">
                <div className="cart-items">
                    {cart.map((item) => (
                        <div className="cart-item" key={item.id}>
                            <img src={item.image} alt={item.name} />

                            <div className="cart-item-info">
                                <h3>{item.name}</h3>
                                <p>₹{item.price.toLocaleString("en-IN")}</p>

                                <div className="quantity-controls">
                                    <button onClick={() => onUpdateQuantity(item.id, -1)}>
                                        <Minus size={16} />
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => onUpdateQuantity(item.id, 1)}>
                                        <Plus size={16} />
                                    </button>
                                </div>
                            </div>

                            <button
                                className="remove-btn"
                                onClick={() => onRemoveItem(item.id)}
                                aria-label="Remove item"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>₹{total.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="summary-total">
                        <span>Total</span>
                        <strong>₹{total.toLocaleString("en-IN")}</strong>
                    </div>
                    <button
                        className="checkout-btn"
                        onClick={() => alert("Thank you! Your order is ready for checkout.")}
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Cart;
