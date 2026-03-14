import React from 'react';

const FeaturesGrid = ({ onStart, translations }) => {
    return (
        <section className="features-instant">
            <div className="container">
                <h2 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>{translations.title}</h2>
                <p style={{color: 'var(--text-secondary)'}}>{translations.subtitle}</p>
                
                <div className="features-grid-minimal">
                    {translations.items.map((item, idx) => (
                        <div key={idx} className="f-item">
                            <div className="f-icon">
                                {idx === 0 && '⏱️'}
                                {idx === 1 && '📱'}
                                {idx === 2 && '🛡️'}
                                {idx === 3 && '🤝'}
                            </div>
                            <h4>{item.title}</h4>
                            <p style={{fontSize: '0.85rem'}}>{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div style={{marginTop: '4rem'}}>
                    <button onClick={onStart} className="btn btn--hero" style={{padding: '0.8rem 2rem', fontSize: '1rem'}}>{translations.btn}</button>
                </div>
            </div>
        </section>
    );
};

export default FeaturesGrid;
