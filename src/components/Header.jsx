import React, { useState, useEffect } from 'react';
import { translations } from '../translations';

const Header = ({ currentLang, onLangChange, onLoginClick, isLoggedIn, onLogout, userData, onBackToHome, isViewingAllPlans }) => {
    const [isSearchActive, setSearchActive] = useState(false);
    const [activeMegaMenu, setActiveMegaMenu] = useState(null);
    const [isLangMenuOpen, setLangMenuOpen] = useState(false);

    const t = translations[currentLang] || translations.EN;
    const activeLangName = currentLang === 'HI' ? 'हिन्दी' : 'English';

    const languages = [
        { name: 'English', code: 'EN', active: true },
        { name: 'हिन्दी', code: 'HI', active: true },
        { name: 'मराठी', code: 'MR', active: false },
        { name: 'தமிழ்', code: 'TA', active: false },
        { name: 'తెలుగు', code: 'TE', active: false },
        { name: 'বাংলা', code: 'BN', active: false },
        { name: 'ಕನ್ನಡ', code: 'KN', active: false },
        { name: 'മലയാളം', code: 'ML', active: false },
        { name: 'ગુજરાતી', code: 'GU', active: false },
        { name: 'ਪੰਜਾਬੀ', code: 'PA', active: false }
    ];

    const handleLangSelect = (lang) => {
        if (lang.active) {
            onLangChange(lang.code);
            setLangMenuOpen(false);
        }
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest('.nav-item') && !e.target.closest('.lang-picker-wrapper')) {
                setActiveMegaMenu(null);
                setLangMenuOpen(false);
            }
        };
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, []);

    const handleMegaMenuToggle = (menu, e) => {
        if (window.innerWidth < 1024) {
            e.preventDefault();
            setActiveMegaMenu(activeMegaMenu === menu ? null : menu);
        }
    };

    return (
        <header className="universal-header">
            {/* Main Navigation Bar */}
            <div className="main-nav-bar">
                <div className="container container--header">
                    <div className="logo-area">
                        <div className="header-logo">
                            {isViewingAllPlans && (
                                <button onClick={onBackToHome} className="btn-back-nav">
                                    <span className="back-arrow">&larr;</span>
                                    <span className="back-text">BACK TO HOME</span>
                                </button>
                            )}
                            {!isViewingAllPlans && (
                                <a href="/" className="logo">
                                    <img src="/logo.svg" alt="LIC Logo" />
                                </a>
                            )}
                        </div>
                    </div>

                    <nav className="primary-nav">
                        <ul>
                            <li className="nav-item has-mega-menu simple-list-wrapper">
                                <a href="#about" onClick={(e) => handleMegaMenuToggle('about', e)}>
                                    About Us <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </a>
                                <div className={`mega-menu ${activeMegaMenu === 'about' ? 'active' : ''}`}>
                                    <div className="mega-menu-content simple-list">
                                        <div className="mega-column">
                                            <a href="#" className="mega-item">History</a>
                                            <a href="#" className="mega-item">Objectives Of LIC</a>
                                            <a href="#" className="mega-item">Mission/Vision</a>
                                            <a href="#" className="mega-item">Who's who</a>
                                            <a href="#" className="mega-item">Operations</a>
                                            <a href="#" className="mega-item">Know About Your Life Insurance</a>
                                            <a href="#" className="mega-item">Help us to serve you better</a>
                                            <a href="#" className="mega-item">Information Technology and LIC</a>
                                            <a href="#" className="mega-item">Awards</a>
                                            <a href="#" className="mega-item">Archive Awards and Achievements</a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li className="nav-item has-mega-menu simple-list-wrapper">
                                <a href="#products" onClick={(e) => handleMegaMenuToggle('products', e)}>
                                    Products <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </a>
                                <div className={`mega-menu ${activeMegaMenu === 'products' ? 'active' : ''}`}>
                                    <div className="mega-menu-content simple-list">
                                        <div className="mega-column">
                                            <a href="#" className="mega-item">Insurance Plans</a>
                                            <a href="#" className="mega-item">Pension Plans</a>
                                            <a href="#" className="mega-item">Unit Linked Plans</a>
                                            <a href="#" className="mega-item">Micro Insurance Plans</a>
                                            <a href="#" className="mega-item">Withdrawn Plans</a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li className="nav-item has-mega-menu simple-list-wrapper">
                                <a href="#group" onClick={(e) => handleMegaMenuToggle('group', e)}>
                                    Group Business <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </a>
                                <div className={`mega-menu ${activeMegaMenu === 'group' ? 'active' : ''}`}>
                                    <div className="mega-menu-content simple-list">
                                        <div className="mega-column">
                                            <a href="#" className="mega-item">Contact for Group Insurance Scheme</a>
                                            <a href="#" className="mega-item">Group Customer/ Annuitant Login</a>
                                            <a href="#" className="mega-item">87A Declaration for Group Annuity</a>
                                            <a href="#" className="mega-item">Pension & Group Schemes New Product</a>
                                            <a href="#" className="mega-item">Pension & Group Schemes Withdrawn Products</a>
                                            <a href="#" className="mega-item">Gratuity Plus NAV</a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li className="nav-item has-mega-menu simple-list-wrapper">
                                <a href="#services" onClick={(e) => handleMegaMenuToggle('services', e)}>
                                    Customer Services <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </a>
                                <div className={`mega-menu ${activeMegaMenu === 'services' ? 'active' : ''}`}>
                                    <div className="mega-menu-content simple-list">
                                        <div className="mega-column">
                                            <a href="#" className="mega-item">Customers Corner</a>
                                            <a href="#" className="mega-item">Claims settlement requirements</a>
                                            <a href="#" className="mega-item">Premium Payment</a>
                                            <a href="#" className="mega-item">Spurious Calls</a>
                                            <a href="#" className="mega-item">Update Your Contact details – Offline</a>
                                            <a href="#" className="mega-item">Unclaimed Amounts of Policyholders</a>
                                            <a href="#" className="mega-item">Satarkata Shikayat Dwar</a>
                                            <a href="#" className="mega-item">Policy Status</a>
                                            <a href="#" className="mega-item">Insurance Selector</a>
                                            <a href="#" className="mega-item">Policy Guidelines & Helpline</a>
                                            <a href="#" className="mega-item">Tax Benefit</a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li className="nav-item has-mega-menu simple-list-wrapper">
                                <a href="#contact" onClick={(e) => handleMegaMenuToggle('contact', e)}>
                                    Contact Us <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </a>
                                <div className={`mega-menu ${activeMegaMenu === 'contact' ? 'active' : ''}`}>
                                    <div className="mega-menu-content simple-list">
                                        <div className="mega-column">
                                            <a href="#" className="mega-item">Branch Locator</a>
                                            <a href="#" className="mega-item">Call Center</a>
                                            <a href="#" className="mega-item">Grievance Redressal</a>
                                            <a href="#" className="mega-item">Feedback</a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li className="nav-item">
                                <div className="lang-dropdown-container">
                                    <div className="lang-picker-wrapper">
                                        <button className="lang-dropdown-btn" onClick={() => setLangMenuOpen(!isLangMenuOpen)}>
                                            🌐 {activeLangName} <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        </button>
                                        {isLangMenuOpen && (
                                            <div className="lang-dropdown-menu">
                                                {languages.map((l) => (
                                                    <button 
                                                        key={l.code} 
                                                        className={`lang-option ${l.active ? (l.code === currentLang ? 'active' : '') : 'disabled'}`}
                                                        onClick={() => handleLangSelect(l)}
                                                        disabled={!l.active}
                                                    >
                                                        {l.name}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </nav>

                    <div className="main-actions">
                        <div className="search-bar-expanded" onClick={() => setSearchActive(true)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                            <span>Search Plans...</span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.8rem' }}>
                            <button className="btn btn--secondary btn--slim">{t.nav.payPremium}</button>
                            {isLoggedIn ? (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-blue)' }}>Hi, {userData?.name || 'User'}</span>
                                    <button className="btn btn--outline btn--slim" onClick={onLogout}>Logout</button>
                                </div>
                            ) : (
                                <button className="btn btn--outline btn--slim" onClick={onLoginClick}>{t.nav.login}</button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Search Overlay */}
            <div className={`search-overlay ${isSearchActive ? 'active' : ''}`}>
                <div className="search-container">
                    <input type="text" placeholder="Search LIC..." id="global-search-input" />
                    <button className="search-close" onClick={() => setSearchActive(false)}>&times;</button>
                </div>
            </div>
        </header>
    );
};

export default Header;
