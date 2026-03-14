import React from 'react';

const Footer = ({ translations }) => {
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
                        <li><a href="#">Life Insurance</a></li>
                        <li><a href="#">Group Business</a></li>
                        <li><a href="#">NRI Plans</a></li>
                        <li><a href="#">NPS</a></li>
                    </ul>
                </div>
                <div className="footer-links">
                    <h4>{translations.links.services}</h4>
                    <ul>
                        <li><a href="#">Direct Pay</a></li>
                        <li><a href="#">Claims Status</a></li>
                        <li><a href="#">Policy Status</a></li>
                        <li><a href="#">Download Forms</a></li>
                    </ul>
                </div>
                <div className="footer-links">
                    <h4>{translations.links.corporate}</h4>
                    <ul>
                        <li><a href="#">Company History</a></li>
                        <li><a href="#">Investor Relations</a></li>
                        <li><a href="#">RTI & Disclosures</a></li>
                        <li><a href="#">Careers</a></li>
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
