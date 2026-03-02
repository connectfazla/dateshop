import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const testimonials = [
    {
        text: "খেজুর বাড়ির আজওয়া খেজুর সত্যিই অসাধারণ! মদিনার খাঁটি খেজুরের মতোই স্বাদ পেয়েছি। দ্রুত ডেলিভারি ও সুন্দর প্যাকেজিং।",
        name: "নাফিসা আক্তার",
        loc: "ঢাকা",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
        stars: 5,
    },
    {
        text: "মেডজুল খেজুরের সাইজ ও মান দেখে অবাক হয়ে গেছি। পরিবারের সবাই খুব পছন্দ করেছে। অবশ্যই আবার অর্ডার করব।",
        name: "মো. রাকিবুল হাসান",
        loc: "চট্টগ্রাম",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
        stars: 5,
    },
    {
        text: "রমজান মাসে প্রতি বছর এখান থেকেই খেজুর নিই। দাম সাশ্রয়ী, মান ভালো এবং ক্যাশ অন ডেলিভারির সুবিধা আছে।",
        name: "সুমাইয়া বেগম",
        loc: "সিলেট",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80",
        stars: 5,
    },
];

export default function Home() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [newsEmail, setNewsEmail] = useState('');

    const filteredProducts = activeCategory === 'all'
        ? products
        : products.filter(p => p.category === activeCategory);

    return (
        <>
            {/* ─── HERO ─── */}
            <section className="hero">
                <div className="container hero-grid">
                    <div className="fade-up">
                        <div className="hero-tag">
                            🌟 বাংলাদেশের #১ খেজুরের দোকান
                        </div>
                        <h1 className="hero-title">
                            বিশ্বের সেরা <span>প্রিমিয়াম</span> খেজুর আপনার দরজায়
                        </h1>
                        <p className="hero-desc">
                            মদিনার আজওয়া থেকে মরক্কোর মেডজুল — সকল বিখ্যাত প্রজাতির খাঁটি ও
                            সতেজ খেজুর সরাসরি আপনার বাড়িতে পৌঁছে দিচ্ছি। ক্যাশ অন ডেলিভারির সুবিধায়।
                        </p>
                        <div className="hero-btns">
                            <Link to="/products" className="btn-primary">🛍️ কেনাকাটা শুরু করুন</Link>
                            <a href="#why-us" className="btn-outline">কেন আমরা?</a>
                        </div>
                        <div className="hero-stats">
                            <div className="hero-stat">
                                <strong>৫০০০+</strong>
                                <span>সন্তুষ্ট গ্রাহক</span>
                            </div>
                            <div className="hero-stat">
                                <strong>৬+</strong>
                                <span>খেজুরের প্রজাতি</span>
                            </div>
                            <div className="hero-stat">
                                <strong>১০০%</strong>
                                <span>খাঁটি ও হালাল</span>
                            </div>
                        </div>
                    </div>
                    <div className="hero-image-wrap fade-up fade-up-d2">
                        <div style={{
                            position: 'absolute', top: -20, right: -20, width: 120, height: 120,
                            background: 'var(--gold-light)', borderRadius: '50%', zIndex: 0
                        }} />
                        <img
                            src="https://plus.unsplash.com/premium_photo-1676208755783-03321c9d6be6?w=700&auto=format&fit=crop&q=80"
                            alt="প্রিমিয়াম খেজুর"
                            className="hero-img"
                            style={{ position: 'relative', zIndex: 1 }}
                        />
                        <div style={{
                            position: 'absolute', bottom: 24, left: -16,
                            background: 'white', borderRadius: 16, padding: '12px 18px',
                            boxShadow: '0 8px 30px rgba(0,0,0,0.12)', zIndex: 2,
                            display: 'flex', alignItems: 'center', gap: 10
                        }}>
                            <span style={{ fontSize: '1.6rem' }}>⭐</span>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-dark)' }}>৪.৯/৫ রিভিউ</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>৫০০০+ গ্রাহক</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── PRODUCTS ─── */}
            <section className="products-section" id="products">
                <div className="container">
                    <div className="section-header">
                        <span className="badge">আমাদের পণ্যসমূহ</span>
                        <h2>বিশ্বের সেরা খেজুরের সংগ্রহ</h2>
                        <p>প্রতিটি খেজুর হাতে বাছাই করা, কীটনাশকমুক্ত ও সতেজ অবস্থায় আপনার কাছে পৌঁছে দেওয়া হয়</p>
                    </div>

                    <div className="filter-tabs">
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

                    <div className="products-grid">
                        {filteredProducts.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>

                    <div className="section-more">
                        <Link to="/products" className="btn-outline">সব পণ্য দেখুন →</Link>
                    </div>
                </div>
            </section>

            {/* ─── WHY US ─── */}
            <section className="why-section" id="why-us">
                <div className="container">
                    <div className="section-header">
                        <span className="badge">কেন আমাদের বেছে নেবেন</span>
                        <h2>আমাদের বিশেষত্ব</h2>
                        <p>আমরা শুধু খেজুর বিক্রি করি না — আমরা আপনাকে সেরা অভিজ্ঞতা প্রদান করি</p>
                    </div>
                    <div className="why-grid">
                        {[
                            { icon: '✅', title: '১০০% খাঁটি', desc: 'কোনো ভেজাল নেই, কোনো কেমিক্যাল নেই। সরাসরি উৎস থেকে আমদানি।' },
                            { icon: '🚚', title: 'দ্রুত ডেলিভারি', desc: 'ঢাকায় ২৪ ঘণ্টা ও সারাদেশে ৩-৫ দিনে ডেলিভারি।' },
                            { icon: '💰', title: 'সেরা মূল্য', desc: 'বাজারের তুলনায় সাশ্রয়ী মূল্যে সর্বোচ্চ মানের খেজুর।' },
                            { icon: '💳', title: 'ক্যাশ অন ডেলিভারি', desc: 'পণ্য হাতে পেয়ে টাকা দিন। কোনো আগাম পেমেন্ট নেই।' },
                            { icon: '📦', title: 'সুরক্ষিত প্যাকেজিং', desc: 'বিশেষ প্যাকেজিংয়ে সতেজতা নিশ্চিত করে ডেলিভারি।' },
                            { icon: '🌍', title: 'বিশ্বমানের উৎস', desc: 'সৌদি আরব, মরক্কো ও ইরান থেকে সরাসরি আমদানি।' },
                            { icon: '🤝', title: 'বিশ্বস্ত ব্র্যান্ড', desc: '৫০০০+ সন্তুষ্ট গ্রাহক ও ৫ বছরের অভিজ্ঞতা।' },
                            { icon: '🎁', title: 'গিফট অপশন', desc: 'প্রিয়জনকে উপহার দিন বিশেষ গিফট প্যাকেজিংয়ে।' },
                            { icon: '🌙', title: 'রমজান স্পেশাল', desc: 'রমজানে বিশেষ ছাড় ও বান্ডেল অফারে সেরা খেজুর উপভোগ করুন।' },
                            { icon: '💊', title: 'পুষ্টিগুণে সেরা', desc: 'আয়রন, পটাসিয়াম, ম্যাগনেসিয়াম ও ন্যাচারাল সুগারে পরিপূর্ণ।' },
                        ].map((item, i) => (
                            <div key={i} className="why-card">
                                <div className="why-icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── TESTIMONIALS ─── */}
            <section className="testimonials-section">
                <div className="container">
                    <div className="section-header">
                        <span className="badge">গ্রাহকদের মতামত</span>
                        <h2>আমাদের সন্তুষ্ট গ্রাহকরা কী বলছেন</h2>
                        <p>হাজারো গ্রাহকের ভরসার নাম খেজুর বাড়ি</p>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.map((t, i) => (
                            <div key={i} className="testimonial-card">
                                <div className="stars">{'★'.repeat(t.stars)}{'☆'.repeat(5 - t.stars)}</div>
                                <p className="testimonial-text">"{t.text}"</p>
                                <div className="testimonial-author">
                                    <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                                    <div>
                                        <div className="testimonial-name">{t.name}</div>
                                        <div className="testimonial-loc">📍 {t.loc}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── BEST SELLERS BANNER ─── */}
            <section style={{ padding: '60px 0', background: 'var(--gold-light)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
                        <div>
                            <span className="badge" style={{ background: 'var(--green-light)', color: 'var(--green-dark)', marginBottom: 12 }}>বিশেষ অফার</span>
                            <h2 style={{ marginBottom: 16 }}>রমজান স্পেশাল প্যাক <span className="color-green">২০% ছাড়</span></h2>
                            <p style={{ color: 'var(--text-mid)', marginBottom: 24 }}>
                                যেকোনো ১ কেজির প্যাক কিনুন এবং বিশেষ ছাড় পান। সীমিত সময়ের অফার!
                            </p>
                            <Link to="/products" className="btn-gold">অফার দেখুন →</Link>
                        </div>
                        <div style={{ display: 'flex', gap: 16 }}>
                            {[products[0], products[1]].map(p => (
                                <div key={p.id} style={{
                                    flex: 1, background: 'white', borderRadius: 16, overflow: 'hidden',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                                }}>
                                    <img src={p.image} alt={p.name} style={{ width: '100%', height: 120, objectFit: 'cover' }} />
                                    <div style={{ padding: '12px 16px' }}>
                                        <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{p.name}</div>
                                        <div style={{ color: 'var(--green-dark)', fontWeight: 700 }}>৳{p.price['1kg']}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── NEWSLETTER / CTA ─── */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-inner">
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', marginBottom: 16 }}>নিউজলেটার</span>
                        <h2>অফার ও নতুন পণ্যের আপডেট পান</h2>
                        <p>আমাদের নিউজলেটারে সাবস্ক্রাইব করুন এবং প্রথম অর্ডারে ১০% ছাড় পান!</p>
                        <form className="newsletter-form" onSubmit={e => { e.preventDefault(); alert('ধন্যবাদ! আপনি সাফল্যের সাথে সাবস্ক্রাইব করেছেন।'); setNewsEmail(''); }}>
                            <input
                                type="email"
                                placeholder="আপনার ইমেইল লিখুন..."
                                value={newsEmail}
                                onChange={e => setNewsEmail(e.target.value)}
                                required
                            />
                            <button type="submit" className="btn-gold">সাবস্ক্রাইব করুন</button>
                        </form>
                        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', marginTop: 12 }}>
                            📧 কোনো স্প্যাম নেই। যেকোনো সময় আনসাবস্ক্রাইব করুন।
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
