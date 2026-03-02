import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="logo" style={{ marginBottom: 14 }}>
                            <span className="logo-icon">🌴</span>
                            <span>খেজুর বাড়ি</span>
                        </div>
                        <p>
                            বাংলাদেশের সেরা প্রিমিয়াম খেজুরের অনলাইন দোকান। বিশ্বের সেরা
                            উৎস থেকে সংগৃহীত খাঁটি ও মানসম্পন্ন খেজুর সরাসরি আপনার দরজায়।
                        </p>
                        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
                            {['📘', '📷', '🐦', '▶️'].map((icon, i) => (
                                <button key={i} style={{
                                    width: 36, height: 36, borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.1)', border: 'none',
                                    cursor: 'pointer', fontSize: '1rem', color: 'white',
                                    transition: 'background 0.2s'
                                }} onMouseEnter={e => e.target.style.background = 'rgba(200,151,63,0.4)'}
                                    onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.1)'}>
                                    {icon}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>দ্রুত লিংক</h4>
                        <ul>
                            <li><Link to="/">হোম</Link></li>
                            <li><Link to="/products">সকল পণ্য</Link></li>
                            <li><Link to="/cart">কার্ট</Link></li>
                            <li><a href="#why-us">কেন আমরা</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>পণ্য বিভাগ</h4>
                        <ul>
                            <li><Link to="/products?cat=medjool">মেডজুল খেজুর</Link></li>
                            <li><Link to="/products?cat=ajwa">আজওয়া খেজুর</Link></li>
                            <li><Link to="/products?cat=amber">আম্বার খেজুর</Link></li>
                            <li><Link to="/products?cat=sukkari">সুক্কারি খেজুর</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>যোগাযোগ</h4>
                        <ul>
                            <li><a href="tel:+8801700000000">📞 ০১৭০০-০০০০০০</a></li>
                            <li><a href="mailto:info@khejurbari.com">📧 info@khejurbari.com</a></li>
                            <li><a href="#">📍 ঢাকা, বাংলাদেশ</a></li>
                            <li><a href="#">⏰ সকাল ৯টা – রাত ৯টা</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© ২০২৪ খেজুর বাড়ি। সমস্ত অধিকার সংরক্ষিত।</span>
                    <span>💳 ক্যাশ অন ডেলিভারি | 🚚 সারাদেশে ডেলিভারি</span>
                </div>
            </div>
        </footer>
    );
}
