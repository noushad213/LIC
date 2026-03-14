import React from 'react';

const Footer = ({ translations, notify }) => {

    return (
        <footer className="main-footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <img src="/logo.svg" alt="LIC Logo" width="150" style={{filter: 'brightness(0) invert(1)', marginBottom: '1.5rem'}} />
                    <p>{translations.brandDesc}</p>
                </div>
                <div className="footer-links">
                    <h4>{translations.links.products}</h4>
                    <ul>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Life Insurance</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Group Business</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
NRI Plans</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
NPS</a></li>
                    </ul>
                </div>
                <div className="footer-links">
                    <h4>{translations.links.services}</h4>
                    <ul>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Direct Pay</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Claims Status</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Policy Status</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Download Forms</a></li>
                    </ul>
                </div>
                <div className="footer-links">
                    <h4>{translations.links.corporate}</h4>
                    <ul>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Company History</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Investor Relations</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
RTI & Disclosures</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Careers</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; 2026 Life Insurance Corporation of India. Statutory Public Corporation. All rights reserved.</p>
                    <div className="social-links">
                        <a href="#">FB</a>
                        <a href="#">TW</a>
                        <a href="#">IG</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
