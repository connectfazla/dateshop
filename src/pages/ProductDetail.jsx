import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const product = products.find(p => p.id === Number(id));

    const [weight, setWeight] = useState('500g');
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);

    if (!product) return (
        <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
            <h2>পণ্যটি খুঁজে পাওয়া যায়নি</h2>
            <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/products')}>ফিরে যান</button>
        </div>
    );

    const handleAdd = () => {
        addToCart(product, weight, qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const discount = Math.round((1 - product.price[weight] / product.oldPrice[weight]) * 100);

    return (
        <>
            <section className="page-hero">
                <div className="container">
                    <div className="breadcrumb">
                        <a href="/">হোম</a> / <a href="/products">পণ্যসমূহ</a> / {product.name}
                    </div>
                </div>
            </section>

            <section className="product-detail-section">
                <div className="container">
                    <div className="product-detail-grid">
                        {/* Image */}
                        <div className="product-detail-images">
                            <img
                                src={product.image}
                                alt={product.name}
                                onError={e => e.target.src = 'https://images.unsplash.com/photo-1511357840105-748c95f0a7b9?w=600'}
                            />
                            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                                <img src={product.image} alt="" style={{ width: 70, height: 70, borderRadius: 10, objectFit: 'cover', border: '2px solid var(--green-dark)', cursor: 'pointer' }} />
                                <img src={`https://images.unsplash.com/photo-1618897403462-54eda6b72b17?w=200&auto=format&fit=crop`} alt="" style={{ width: 70, height: 70, borderRadius: 10, objectFit: 'cover', border: '2px solid var(--border)', cursor: 'pointer' }} />
                                <img src={`https://images.unsplash.com/photo-1609951651556-5334e2706168?w=200&auto=format&fit=crop`} alt="" style={{ width: 70, height: 70, borderRadius: 10, objectFit: 'cover', border: '2px solid var(--border)', cursor: 'pointer' }} />
                            </div>
                        </div>

                        {/* Info */}
                        <div className="product-detail-info">
                            <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                                <span className="badge">{product.tag}</span>
                                <span className="discount-badge">-{discount}% ছাড়</span>
                            </div>

                            <h1>{product.name}</h1>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '10px 0' }}>
                                <span className="color-gold">{'★'.repeat(Math.floor(product.rating))}</span>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-mid)' }}>{product.rating} | {product.reviews} রিভিউ</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, margin: '16px 0' }}>
                                <span className="product-detail-price">৳{product.price[weight].toLocaleString('bn-BD')}</span>
                                <span className="product-price-old" style={{ fontSize: '1.1rem' }}>৳{product.oldPrice[weight].toLocaleString('bn-BD')}</span>
                            </div>

                            <p className="product-detail-desc">{product.fullDesc}</p>

                            <div style={{ padding: '12px 16px', background: 'var(--green-bg)', borderRadius: 10, marginBottom: 20, display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                                <span style={{ fontSize: '0.9rem' }}>🌍 উৎস: <strong>{product.origin}</strong></span>
                                <span style={{ fontSize: '0.9rem' }}>📦 স্টক: <strong style={{ color: 'var(--green-dark)' }}>উপলব্ধ</strong></span>
                            </div>

                            {/* Weight */}
                            <div className="weight-selector">
                                <label>পরিমাণ নির্বাচন করুন:</label>
                                <div className="weight-options">
                                    {Object.keys(product.price).map(w => (
                                        <button key={w} className={`weight-opt${weight === w ? ' active' : ''}`} onClick={() => setWeight(w)} type="button">{w}</button>
                                    ))}
                                </div>
                            </div>

                            {/* Qty */}
                            <div className="qty-row">
                                <div className="qty-control">
                                    <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                                    <span>{qty}</span>
                                    <button type="button" onClick={() => setQty(q => q + 1)}>+</button>
                                </div>
                                <button
                                    className={added ? 'btn-gold' : 'btn-primary'}
                                    style={{ flex: 1 }}
                                    onClick={handleAdd}
                                >
                                    {added ? '✓ কার্টে যোগ হয়েছে!' : '🛒 কার্টে যোগ করুন'}
                                </button>
                            </div>

                            <button className="btn-outline" style={{ width: '100%', marginTop: 10 }} onClick={() => { handleAdd(); navigate('/cart'); }}>
                                এখনই কিনুন →
                            </button>

                            {/* Features */}
                            <div className="product-features">
                                <h3>বিশেষ বৈশিষ্ট্য:</h3>
                                <ul className="feature-list">
                                    {product.features.map((f, i) => <li key={i}>{f}</li>)}
                                </ul>
                            </div>

                            {/* Delivery info */}
                            <div style={{ background: 'var(--gold-light)', padding: '14px 18px', borderRadius: 12, marginTop: 20 }}>
                                <div style={{ fontWeight: 700, color: 'var(--gold-dark)', marginBottom: 8 }}>🚚 ডেলিভারি তথ্য</div>
                                <div style={{ fontSize: '0.88rem', color: 'var(--text-mid)', lineHeight: 1.8 }}>
                                    • ঢাকায়: ২৪-৪৮ ঘণ্টার মধ্যে<br />
                                    • সারাদেশে: ৩-৫ কার্যদিবস<br />
                                    • ✅ ক্যাশ অন ডেলিভারি উপলব্ধ
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related products */}
            <section style={{ padding: '60px 0', background: 'var(--green-bg)' }}>
                <div className="container">
                    <div className="section-header">
                        <h2>আরও পণ্য দেখুন</h2>
                    </div>
                    <div className="products-grid">
                        {products.filter(p => p.id !== product.id).slice(0, 3).map(p => (
                            <div key={p.id} className="product-card" onClick={() => navigate(`/product/${p.id}`)}>
                                <img src={p.image} alt={p.name} className="product-card-img" style={{ height: 180 }} />
                                <div className="product-card-body">
                                    <div className="product-card-name">{p.name}</div>
                                    <div className="product-card-footer" style={{ marginTop: 8 }}>
                                        <span className="product-price">৳{p.price['500g']}</span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>৫০০গ্রাম</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
