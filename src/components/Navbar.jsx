import "./Navbar.css";
import { Search, Heart, ShoppingBag, User, Menu } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar({
    cartCount = 0,
    searchTerm,
    onSearchChange
}) {
    return (
        <header className="navbar">
            <div className="nav-container">
                <Link to="/" className="logo">
                    <span>Shop</span>Nest.
                </Link>

                <nav className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/products">Shop</Link>
                    <Link to="#categories">Categories</Link>
                    <Link to="#about">About</Link>
                </nav>

                <div className="nav-actions">
                    <div className="search-box">
                        <Search size={19} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>

                    <button className="icon-btn" aria-label="Wishlist">
                        <Heart size={20} />
                    </button>
                    <Link to="/cart" className="icon-btn cart-btn" aria-label="Shopping cart">
                        <ShoppingBag size={21} />
                        <span className="cart-count">{cartCount}</span>
                    </Link>

                    <button className="login-btn">
                        <User size={17} />
                        Login
                    </button>
                    <button className="mobile-menu" aria-label="Menu">
                        <Menu size={23} />
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Navbar;