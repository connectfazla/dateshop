import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
    const { count } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    const isActive = (path) => location.pathname === path;

    return (
        <>
            <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
                <div className="container navbar-inner">
                    <Link to="/" className="logo">
                        <span className="logo-icon">🌴</span>
                        <span>খেজুর বাড়ি</span>
                    </Link>

                    <ul className="nav-links">
                        <li><Link to="/" className={isActive('/') ? 'active' : ''}>হোম</Link></li>
                        <li><Link to="/products" className={isActive('/products') ? 'active' : ''}>পণ্যসমূহ</Link></li>
                        <li><a href="#why-us">কেন আমরা</a></li>
                        <li><a href="#contact">যোগাযোগ</a></li>
                    </ul>

                    <div className="nav-actions">
                        <button className="cart-btn" onClick={() => navigate('/cart')} aria-label="Cart">
                            🛒
                            {count > 0 && <span className="cart-count">{count}</span>}
                        </button>
                        <button className="hamburger" onClick={() => setMobileOpen(true)} aria-label="Menu">
                            ☰
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`mobile-menu${mobileOpen ? ' open' : ''}`} onClick={() => setMobileOpen(false)}>
                <div className="mobile-menu-panel" onClick={e => e.stopPropagation()}>
                    <button className="mobile-close" onClick={() => setMobileOpen(false)}>✕</button>
                    <div className="logo">
                        <span className="logo-icon">🌴</span>
                        <span>খেজুর বাড়ি</span>
                    </div>
                    <div className="divider" />
                    <ul className="mobile-nav-links">
                        <li><Link to="/" onClick={() => setMobileOpen(false)}>🏠 হোম</Link></li>
                        <li><Link to="/products" onClick={() => setMobileOpen(false)}>🛍️ পণ্যসমূহ</Link></li>
                        <li><Link to="/cart" onClick={() => setMobileOpen(false)}>🛒 কার্ট ({count})</Link></li>
                        <li><a href="#why-us" onClick={() => setMobileOpen(false)}>⭐ কেন আমরা</a></li>
                        <li><a href="#contact" onClick={() => setMobileOpen(false)}>📞 যোগাযোগ</a></li>
                    </ul>
                </div>
            </div>
        </>
    );
}
