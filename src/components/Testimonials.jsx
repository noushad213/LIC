import React from 'react';

const Testimonials = ({ translations }) => {
    return (
        <section className="testimonials-section">
            <div className="container">
                <div className="testimonials-grid">
                    <div className="testimonial-card-featured">
                        <div className="quote-content">
                            <span style={{fontSize: '3rem', color: 'var(--brand-yellow)', lineHeight: 1}}>“</span>
                            <p style={{fontSize: '1.5rem', fontWeight: 600, marginTop: '-1rem'}}>
                                {translations.featured.quote}
                            </p>
                        </div>
                        <div className="profile">
                            <img src="/testimonial-man.png" alt="Mr. Sharma" className="profile-pic-lg" />
                            <div className="details">
                                <h4 style={{color: 'white'}}>{translations.featured.author}</h4>
                                <span style={{opacity: 0.7}}>{translations.featured.role}</span>
                            </div>
                        </div>
                    </div>

                    <div className="testimonial-card-small">
                        <div style={{display: 'flex', gap: '4px', color: '#fbbf24', marginBottom: '1rem'}}>
                            ★★★★★
                        </div>
                        <p style={{fontSize: '0.95rem', color: 'var(--text-secondary)'}}>
                            "I was able to find a custom plan for my daughter's education in under 5 minutes. The onboarding was so smooth!"
                        </p>
                        <div style={{marginTop: '2rem', fontWeight: 700}}>— Anjali K.</div>
                    </div>

                    <div className="testimonial-card-small">
                        <div style={{display: 'flex', gap: '4px', color: '#fbbf24', marginBottom: '1rem', fontWeight: 'bold'}}>
                            Google Review
                        </div>
                        <p style={{fontSize: '0.95rem', color: 'var(--text-secondary)'}}>
                            "The best part is knowing your future is secure with LIC. Trust combined with great tech."
                        </p>
                        <div style={{marginTop: '2rem', fontWeight: 700}}>— Vikram Singh</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
