import React, { useContext } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css"
import { AuthContext } from "../context/Authcontext";
import { useSelector } from 'react-redux'

const Navbar = ()=>{

    const {user , logout} = useContext(AuthContext);

    const cartItems = useSelector((state)=>state.cart.cartItems);

    //total units in the cart , not just how many distinct products
    const cartCount = cartItems.reduce((sum , item)=> sum + (item.qty || 1) , 0);

    const navigate = useNavigate();

    const handleLogout = ()=>{
        logout();
        navigate('/login');
    }

    return(
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to ='/'>
                    <span className="navbar-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none"
                             stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <path d="M3 6h18" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                    </span>
                    Doorstep
                </Link>
            </div>

            <ul className="navbar-links">
                <li><NavLink to="/shop">Shop</NavLink></li>
                <li>
                    <NavLink to="/cart" className="navbar-cart">
                        Cart
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </NavLink>
                </li>
                {user?
                (
                    <>
                    <li><NavLink to="/orders">Orders</NavLink></li>
                    {user?.role === 'admin' && <li><NavLink to="/admin">Admin</NavLink></li> }
                    <li>
                        <NavLink to="/profile" className="navbar-user">
                            <span className="navbar-avatar" aria-hidden="true">
                                {(user.name || "?").charAt(0).toUpperCase()}
                            </span>
                            {user.name}
                        </NavLink>
                    </li>
                    <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
                    </>
                ) :
                <>
                <li><NavLink to="/login">Login</NavLink></li>
                <li><Link to="/register" className="navbar-cta">Register</Link></li>
                </>}
            </ul>
        </nav>
    )
}

export default Navbar
