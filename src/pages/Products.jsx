import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function Products() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [sort, setSort] = useState('default');
    const [search, setSearch] = useState('');

    let filtered = activeCategory === 'all'
        ? [...products]
        : products.filter(p => p.category === activeCategory);

    if (search) {
        filtered = filtered.filter(p =>
            p.name.includes(search) || p.nameEn.toLowerCase().includes(search.toLowerCase())
        );
    }

    if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price['500g'] - b.price['500g']);
    if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price['500g'] - a.price['500g']);
    if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

    return (
        <>
            <section className="page-hero">
                <div className="container">
                    <div className="breadcrumb">
                        <Link to="/">হোম</Link> / পণ্যসমূহ
                    </div>
                    <h1>সকল খেজুর</h1>
                    <p>বিশ্বের সেরা প্রজাতির খেজুরের সংগ্রহ — মদিনার আজওয়া থেকে মরক্কোর মেডজুল পর্যন্ত</p>
                </div>
            </section>

            <section style={{ padding: '40px 0 60px' }}>
                <div className="container">
                    {/* Search + Sort bar */}
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 30, alignItems: 'center' }}>
                        <input
                            type="text"
                            placeholder="খেজুর খুঁজুন..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            style={{
                                flex: 1, minWidth: 200, padding: '11px 16px',
                                border: '2px solid var(--border)', borderRadius: 40,
                                fontFamily: 'Hind Siliguri, sans-serif', fontSize: '0.95rem',
                                outline: 'none', color: 'var(--text-dark)',
                            }}
                        />
                        <select
                            value={sort}
                            onChange={e => setSort(e.target.value)}
                            style={{
                                padding: '11px 20px', border: '2px solid var(--border)', borderRadius: 40,
                                fontFamily: 'Hind Siliguri, sans-serif', fontSize: '0.9rem',
                                outline: 'none', cursor: 'pointer', color: 'var(--text-dark)',
                                background: 'white',
                            }}
                        >
                            <option value="default">ডিফল্ট সাজান</option>
                            <option value="price-asc">মূল্য: কম → বেশি</option>
                            <option value="price-desc">মূল্য: বেশি → কম</option>
                            <option value="rating">সেরা রেটিং</option>
                        </select>
                        <span style={{ color: 'var(--text-light)', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
                            {filtered.length}টি পণ্য
                        </span>
                    </div>

                    {/* Category tabs */}
                    <div className="filter-tabs" style={{ justifyContent: 'flex-start', marginBottom: 32 }}>
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                className={`filter-tab${activeCategory === cat.id ? ' active' : ''}`}
                                onClick={() => setActiveCategory(cat.id)}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {filtered.length === 0 ? (
                        <div className="empty-cart">
                            <span className="emoji">🔍</span>
                            <h3>কোনো পণ্য পাওয়া যায়নি</h3>
                            <p style={{ marginTop: 8 }}>অন্য কিছু খোঁজার চেষ্টা করুন</p>
                        </div>
                    ) : (
                        <div className="products-grid">
                            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
