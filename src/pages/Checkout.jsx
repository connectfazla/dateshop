import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const districts = [
    'ঢাকা', 'চট্টগ্রাম', 'সিলেট', 'রাজশাহী', 'খুলনা', 'বরিশাল', 'ময়মনসিংহ',
    'রংপুর', 'কুমিল্লা', 'গাজীপুর', 'নারায়ণগঞ্জ', 'নরসিংদী', 'মানিকগঞ্জ',
    'মুন্সীগঞ্জ', 'ফরিদপুর', 'গোপালগঞ্জ', 'শরিয়তপুর', 'মাদারীপুর', 'টাঙ্গাইল',
    'কিশোরগঞ্জ', 'নেত্রকোণা', 'জামালপুর', 'শেরপুর', 'অন্যান্য'
];

export default function Checkout() {
    const { items, total, clearCart } = useCart();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '', phone: '', district: '', address: '', note: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const delivery = total >= 2000 ? 0 : 80;
    const grandTotal = total + delivery;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = 'নাম লিখুন';
        if (!form.phone.trim() || !/^0[1-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) errs.phone = 'সঠিক ফোন নম্বর লিখুন (১১ ডিজিট)';
        if (!form.district) errs.district = 'জেলা নির্বাচন করুন';
        if (!form.address.trim()) errs.address = 'ঠিকানা লিখুন';
        return errs;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }

        setLoading(true);
        const orderNumber = 'KB-' + Date.now().toString().slice(-6);

        setTimeout(() => {
            clearCart();
            navigate('/order-confirmation', {
                state: {
                    orderNumber,
                    customerName: form.name,
                    phone: form.phone,
                    address: `${form.address}, ${form.district}`,
                    total: grandTotal,
                    itemCount: items.reduce((s, i) => s + i.qty, 0),
                }
            });
        }, 1500);
    };

    if (items.length === 0) {
        return (
            <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
                <h2>কার্ট খালি!</h2>
                <p style={{ color: 'var(--text-mid)', margin: '16px 0' }}>চেকআউট করতে আগে পণ্য যোগ করুন।</p>
                <Link to="/products" className="btn-primary">পণ্য দেখুন</Link>
            </div>
        );
    }

    return (
        <>
            <section className="page-hero">
                <div className="container">
                    <div className="breadcrumb">
                        <Link to="/">হোম</Link> / <Link to="/cart">কার্ট</Link> / চেকআউট
                    </div>
                    <h1>চেকআউট</h1>
                    <p>আপনার ডেলিভারি তথ্য পূরণ করুন</p>
                </div>
            </section>

            <section className="checkout-section">
                <div className="container">
                    <form onSubmit={handleSubmit}>
                        <div className="checkout-grid">
                            {/* Left: Form */}
                            <div>
                                <div className="checkout-form-card">
                                    <h3 className="form-section-title">👤 ব্যক্তিগত তথ্য</h3>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>পূর্ণ নাম *</label>
                                            <input name="name" value={form.name} onChange={handleChange} placeholder="আপনার নাম লিখুন" />
                                            {errors.name && <span style={{ color: '#e53935', fontSize: '0.82rem' }}>⚠ {errors.name}</span>}
                                        </div>
                                        <div className="form-group">
                                            <label>ফোন নম্বর *</label>
                                            <input name="phone" value={form.phone} onChange={handleChange} placeholder="০১XXXXXXXXX" />
                                            {errors.phone && <span style={{ color: '#e53935', fontSize: '0.82rem' }}>⚠ {errors.phone}</span>}
                                        </div>
                                    </div>

                                    <h3 className="form-section-title" style={{ marginTop: 24 }}>📍 ডেলিভারি ঠিকানা</h3>
                                    <div className="form-group">
                                        <label>জেলা *</label>
                                        <select name="district" value={form.district} onChange={handleChange}>
                                            <option value="">জেলা নির্বাচন করুন</option>
                                            {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                        </select>
                                        {errors.district && <span style={{ color: '#e53935', fontSize: '0.82rem' }}>⚠ {errors.district}</span>}
                                    </div>
                                    <div className="form-group">
                                        <label>বিস্তারিত ঠিকানা *</label>
                                        <textarea name="address" value={form.address} onChange={handleChange} placeholder="বাসা/ফ্ল্যাট নম্বর, রাস্তা, এলাকা..." rows={3} style={{ resize: 'vertical' }} />
                                        {errors.address && <span style={{ color: '#e53935', fontSize: '0.82rem' }}>⚠ {errors.address}</span>}
                                    </div>
                                    <div className="form-group">
                                        <label>বিশেষ নির্দেশনা (ঐচ্ছিক)</label>
                                        <input name="note" value={form.note} onChange={handleChange} placeholder="বিশেষ কিছু জানাতে চাইলে লিখুন..." />
                                    </div>

                                    <h3 className="form-section-title" style={{ marginTop: 24 }}>💳 পেমেন্ট পদ্ধতি</h3>
                                    <div className="payment-option selected">
                                        <span className="payment-option-icon">💵</span>
                                        <div className="payment-option-text">
                                            <strong>ক্যাশ অন ডেলিভারি (COD)</strong>
                                            <span>পণ্য হাতে পেয়ে পেমেন্ট করুন</span>
                                        </div>
                                        <input type="radio" className="payment-radio" checked readOnly />
                                    </div>
                                    <div style={{
                                        background: 'var(--green-bg)', borderRadius: 10, padding: '12px 16px',
                                        marginTop: 12, fontSize: '0.85rem', color: 'var(--text-mid)', lineHeight: 1.7
                                    }}>
                                        ✅ আমরা শুধুমাত্র ক্যাশ অন ডেলিভারি সেবা প্রদান করি।<br />
                                        পণ্য ডেলিভারির সময় ডেলিভারি ম্যানকে পেমেন্ট করুন।
                                    </div>
                                </div>
                            </div>

                            {/* Right: Order Summary */}
                            <div className="checkout-order-summary" style={{ position: 'sticky', top: 90 }}>
                                <div className="cart-summary">
                                    <h3>🧾 অর্ডার সারসংক্ষেপ</h3>
                                    {items.map(item => (
                                        <div key={item.key} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                                            <img src={item.image} alt={item.name}
                                                style={{ width: 50, height: 50, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                                                onError={e => e.target.src = 'https://images.unsplash.com/photo-1511357840105-748c95f0a7b9?w=100'} />
                                            <div style={{ flex: 1, fontSize: '0.88rem' }}>
                                                <div style={{ fontWeight: 600 }}>{item.name}</div>
                                                <div style={{ color: 'var(--text-light)' }}>{item.weight} × {item.qty}</div>
                                            </div>
                                            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--green-dark)', whiteSpace: 'nowrap' }}>
                                                ৳{(item.price * item.qty).toLocaleString('bn-BD')}
                                            </div>
                                        </div>
                                    ))}
                                    <div className="summary-row" style={{ marginTop: 12 }}>
                                        <span>উপমোট</span>
                                        <span>৳{total.toLocaleString('bn-BD')}</span>
                                    </div>
                                    <div className="summary-row">
                                        <span>ডেলিভারি</span>
                                        <span style={{ color: delivery === 0 ? 'var(--green-dark)' : 'inherit' }}>
                                            {delivery === 0 ? 'বিনামূল্যে ✓' : `৳${delivery}`}
                                        </span>
                                    </div>
                                    <div className="summary-row total">
                                        <span>সর্বমোট</span>
                                        <span>৳{grandTotal.toLocaleString('bn-BD')}</span>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn-primary"
                                        style={{ width: '100%', justifyContent: 'center', marginTop: 20, fontSize: '1.05rem' }}
                                        disabled={loading}
                                    >
                                        {loading ? '⏳ অর্ডার হচ্ছে...' : '✅ অর্ডার নিশ্চিত করুন'}
                                    </button>

                                    <div style={{ textAlign: 'center', marginTop: 14, fontSize: '0.82rem', color: 'var(--text-light)' }}>
                                        🔒 আপনার তথ্য সম্পূর্ণ নিরাপদ
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </section>
        </>
    );
}
