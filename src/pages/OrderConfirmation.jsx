import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function OrderConfirmation() {
    const location = useLocation();
    const navigate = useNavigate();
    const order = location.state;

    useEffect(() => {
        if (!order) navigate('/');
    }, [order, navigate]);

    if (!order) return null;

    const expectedDate = () => {
        const d = new Date();
        d.setDate(d.getDate() + 3);
        return d.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
    };

    return (
        <section className="confirm-section">
            <div className="container">
                <div style={{ maxWidth: 600, margin: '0 auto' }}>
                    <span className="confirm-icon">🎉</span>
                    <span className="badge" style={{ marginBottom: 16 }}>অর্ডার সফল</span>
                    <h1 style={{ color: 'var(--green-dark)', marginBottom: 12 }}>ধন্যবাদ, {order.customerName}!</h1>
                    <p style={{ color: 'var(--text-mid)', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto 8px' }}>
                        আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।
                    </p>

                    <div className="confirm-card">
                        <div style={{ textAlign: 'center', marginBottom: 20, padding: '12px', background: 'var(--green-bg)', borderRadius: 12 }}>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>অর্ডার নম্বর</div>
                            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--green-dark)', letterSpacing: 2 }}>{order.orderNumber}</div>
                        </div>

                        <div className="confirm-row">
                            <span>গ্রাহকের নাম</span>
                            <span>{order.customerName}</span>
                        </div>
                        <div className="confirm-row">
                            <span>ফোন নম্বর</span>
                            <span>{order.phone}</span>
                        </div>
                        <div className="confirm-row">
                            <span>ডেলিভারি ঠিকানা</span>
                            <span style={{ textAlign: 'right', maxWidth: '55%' }}>{order.address}</span>
                        </div>
                        <div className="confirm-row">
                            <span>পণ্যের সংখ্যা</span>
                            <span>{order.itemCount}টি</span>
                        </div>
                        <div className="confirm-row">
                            <span>পেমেন্ট পদ্ধতি</span>
                            <span style={{ color: 'var(--green-dark)' }}>💵 ক্যাশ অন ডেলিভারি</span>
                        </div>
                        <div className="confirm-row">
                            <span>সর্বমোট পরিমাণ</span>
                            <span style={{ color: 'var(--green-dark)', fontSize: '1.1rem' }}>৳{order.total.toLocaleString('bn-BD')}</span>
                        </div>
                        <div className="confirm-row">
                            <span>আনুমানিক ডেলিভারি</span>
                            <span>{expectedDate()}</span>
                        </div>
                    </div>

                    <div style={{
                        background: 'var(--gold-light)', borderRadius: 16, padding: '20px 24px',
                        margin: '24px auto', maxWidth: 560, textAlign: 'left'
                    }}>
                        <div style={{ fontWeight: 700, color: 'var(--gold-dark)', marginBottom: 10 }}>📋 পরবর্তী পদক্ষেপ</div>
                        <ol style={{ paddingLeft: 20, color: 'var(--text-mid)', lineHeight: 2, fontSize: '0.92rem' }}>
                            <li>আমাদের টিম আপনার ফোনে কল করে অর্ডার নিশ্চিত করবে</li>
                            <li>পণ্য প্যাকেজিং করে ডেলিভারির জন্য পাঠানো হবে</li>
                            <li>ডেলিভারি ম্যান যোগাযোগ করবেন এবং পণ্য পৌঁছাবে</li>
                            <li>পণ্য পেয়ে ৳{order.total.toLocaleString()} পরিশোধ করুন</li>
                        </ol>
                    </div>

                    <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginTop: 12 }}>
                        <Link to="/" className="btn-primary">🏠 হোমে ফিরুন</Link>
                        <Link to="/products" className="btn-outline">আরও কেনাকাটা করুন</Link>
                    </div>

                    <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', marginTop: 24 }}>
                        কোনো সমস্যায় কল করুন: <a href="tel:+8801700000000" style={{ color: 'var(--green-dark)', fontWeight: 600 }}>০১৭০০-০০০০০০</a>
                    </p>
                </div>
            </div>
        </section>
    );
}
