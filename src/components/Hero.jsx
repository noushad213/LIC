import React from 'react';

const Hero = ({ onStart, onPayDirect, translations }) => {
    return (
        <section className="hero-ethos">
            <div className="container">
                <div className="hero-ethos-content">
                    <div className="ethos-text">
                        <span style={{color: '#00df82', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem'}}>{translations.trusted}</span>
                        <h1>{translations.title}</h1>
                        <p>{translations.desc}</p>
                        <div className="hero-cta-group">
                            <button onClick={onStart} className="btn btn--hero">{translations.getStarted}</button>
                            <button onClick={onPayDirect} className="btn btn--hero-outline pay-direct-hero-btn">Pay Direct &rarr;</button>
                        </div>
                        
                        <div className="trust-badges">
                            <div className="badge-item">
                                <span className="badge-val">4.8/5</span>
                                <span className="badge-label">{translations.rating}</span>
                            </div>
                            <div className="badge-item">
                                <span className="badge-val">99%</span>
                                <span className="badge-label">{translations.settlement}</span>
                            </div>
                            <div className="badge-item">
                                <span className="badge-val">250M+</span>
                                <span className="badge-label">{translations.active}</span>
                            </div>
                        </div>
                    </div>
                    <div className="ethos-image">
                        <img src="/3  rm.png" alt="Happy multi-generational Indian family" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
