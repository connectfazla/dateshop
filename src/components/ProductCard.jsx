import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, defaultWeight = '500g' }) {
    const [weight, setWeight] = useState(defaultWeight);
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const handleAdd = (e) => {
        e.stopPropagation();
        addToCart(product, weight);
    };

    return (
        <div className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
            <div style={{ overflow: 'hidden' }}>
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-card-img"
                    loading="lazy"
                    onError={e => e.target.src = 'https://images.unsplash.com/photo-1511357840105-748c95f0a7b9?w=400&auto=format&fit=crop'}
                />
            </div>
            <div className="product-card-body">
                {product.tag && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <span className="badge">{product.tag}</span>
                        <span className="discount-badge">
                            -{Math.round((1 - product.price[weight] / product.oldPrice[weight]) * 100)}%
                        </span>
                    </div>
                )}
                <div className="product-card-tag">🌍 {product.origin}</div>
                <div className="product-card-name">{product.name}</div>
                <div className="product-card-desc">{product.desc.slice(0, 70)}...</div>

                {/* Weight selector */}
                <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
                    {Object.keys(product.price).map(w => (
                        <button
                            key={w}
                            onClick={e => { e.stopPropagation(); setWeight(w); }}
                            style={{
                                padding: '4px 10px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 600,
                                border: '1.5px solid', cursor: 'pointer', fontFamily: 'inherit',
                                borderColor: weight === w ? 'var(--green-dark)' : 'var(--border)',
                                background: weight === w ? 'var(--green-dark)' : 'transparent',
                                color: weight === w ? 'white' : 'var(--text-mid)',
                                transition: 'all 0.2s',
                            }}
                        >{w}</button>
                    ))}
                </div>

                <div className="product-card-footer">
                    <div>
                        <div className="product-price">৳{product.price[weight].toLocaleString('bn-BD')}</div>
                        <div className="product-price-old">৳{product.oldPrice[weight].toLocaleString('bn-BD')}</div>
                    </div>
                    <button className="add-cart-btn" onClick={handleAdd} title="কার্টে যোগ করুন">+</button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 8 }}>
                    <span className="color-gold" style={{ fontSize: '0.8rem' }}>{'★'.repeat(Math.floor(product.rating))}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>
                        {product.rating} ({product.reviews} রিভিউ)
                    </span>
                </div>
            </div>
        </div>
    );
}
