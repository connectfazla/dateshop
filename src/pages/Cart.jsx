import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
    const { items, removeFromCart, updateQty, total, count } = useCart();
    const navigate = useNavigate();

    const delivery = total >= 2000 ? 0 : 80;
    const grandTotal = total + delivery;

    if (items.length === 0) {
        return (
            <section className="cart-section">
                <div className="container">
                    <div className="empty-cart">
                        <span className="emoji">🛒</span>
                        <h2>আপনার কার্ট খালি</h2>
                        <p style={{ marginTop: 8, marginBottom: 24 }}>কোনো পণ্য কার্টে যোগ করা হয়নি।</p>
                        <Link to="/products" className="btn-primary">পণ্য দেখুন →</Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <>
            <section className="page-hero">
                <div className="container">
                    <div className="breadcrumb">
                        <Link to="/">হোম</Link> / কার্ট
                    </div>
                    <h1>আপনার কার্ট</h1>
                    <p>{count}টি পণ্য আপনার কার্টে আছে</p>
                </div>
            </section>

            <section className="cart-section">
                <div className="container">
                    <div className="cart-grid">
                        {/* Cart Items */}
                        <div>
                            <div className="cart-items">
                                {items.map(item => (
                                    <div key={item.key} className="cart-item">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="cart-item-img"
                                            onError={e => e.target.src = 'https://images.unsplash.com/photo-1511357840105-748c95f0a7b9?w=200'}
                                        />
                                        <div className="cart-item-info">
                                            <div className="cart-item-name">{item.name}</div>
                                            <div className="cart-item-variant">📦 {item.weight}</div>
                                            <div className="cart-item-price">৳{(item.price * item.qty).toLocaleString('bn-BD')}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>৳{item.price} × {item.qty}</div>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                                            <div className="qty-control">
                                                <button onClick={() => updateQty(item.key, item.qty - 1)}>−</button>
                                                <span>{item.qty}</span>
                                                <button onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
                                            </div>
                                            <button className="remove-btn" onClick={() => removeFromCart(item.key)} title="সরান">🗑️</button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ marginTop: 20 }}>
                                <Link to="/products" style={{ color: 'var(--green-dark)', fontWeight: 600, fontSize: '0.95rem' }}>
                                    ← কেনাকাটা চালিয়ে যান
                                </Link>
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="cart-summary">
                            <h3>অর্ডার সারসংক্ষেপ</h3>
                            <div className="summary-row">
                                <span>উপমোট ({count} পণ্য)</span>
                                <span>৳{total.toLocaleString('bn-BD')}</span>
                            </div>
                            <div className="summary-row">
                                <span>ডেলিভারি চার্জ</span>
                                <span style={{ color: delivery === 0 ? 'var(--green-dark)' : 'inherit' }}>
                                    {delivery === 0 ? 'বিনামূল্যে ✓' : `৳${delivery}`}
                                </span>
                            </div>
                            {delivery > 0 && (
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: -8, marginBottom: 8 }}>
                                    ৳{(2000 - total).toLocaleString('bn-BD')} বেশি কিনলে ফ্রি ডেলিভারি!
                                </div>
                            )}
                            <div className="summary-row total">
                                <span>সর্বমোট</span>
                                <span>৳{grandTotal.toLocaleString('bn-BD')}</span>
                            </div>

                            <div style={{ background: 'var(--gold-light)', borderRadius: 10, padding: '10px 14px', margin: '16px 0', fontSize: '0.85rem' }}>
                                <strong>💳 পেমেন্ট পদ্ধতি:</strong><br />
                                ক্যাশ অন ডেলিভারি — পণ্য পেয়ে টাকা দিন
                            </div>

                            <button
                                className="btn-primary"
                                style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }}
                                onClick={() => navigate('/checkout')}
                            >
                                চেকআউট করুন →
                            </button>
                            <button
                                className="btn-outline"
                                style={{ width: '100%' }}
                                onClick={() => navigate('/products')}
                            >
                                আরও কেনাকাটা করুন
                            </button>

                            <div style={{ marginTop: 16, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                                {['🔒 নিরাপদ', '🚚 দ্রুত ডেলিভারি', '✅ ১০০% খাঁটি'].map(i => (
                                    <span key={i} style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>{i}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
