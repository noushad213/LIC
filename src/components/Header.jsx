import React, { useState, useEffect } from 'react';
import { translations } from '../translations';

const Header = ({ currentLang, onLangChange, onLoginClick, isLoggedIn, onLogout, userData, onBackToHome, isViewingAllPlans, notify }) => {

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
                                    <span className="back-text">{t.allPlans?.backToOverview || 'BACK TO HOME'}</span>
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
                                    {t.nav.about} <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </a>

                                <div className={`mega-menu ${activeMegaMenu === 'about' ? 'active' : ''}`}>
                                    <div className="mega-menu-content simple-list">
                                        <div className="mega-column">
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
History</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Objectives Of LIC</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Mission/Vision</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Who's who</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Operations</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Know About Your Life Insurance</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Help us to serve you better</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Information Technology and LIC</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Awards</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Archive Awards and Achievements</a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li className="nav-item has-mega-menu simple-list-wrapper">
                                <a href="#products" onClick={(e) => handleMegaMenuToggle('products', e)}>
                                    {t.nav.products} <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </a>

                                <div className={`mega-menu ${activeMegaMenu === 'products' ? 'active' : ''}`}>
                                    <div className="mega-menu-content simple-list">
                                        <div className="mega-column">
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Insurance Plans</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Pension Plans</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Unit Linked Plans</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Micro Insurance Plans</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Withdrawn Plans</a>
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
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Contact for Group Insurance Scheme</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Group Customer/ Annuitant Login</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
87A Declaration for Group Annuity</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Pension & Group Schemes New Product</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Pension & Group Schemes Withdrawn Products</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Gratuity Plus NAV</a>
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
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Customers Corner</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Claims settlement requirements</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Premium Payment</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Spurious Calls</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Update Your Contact details – Offline</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Unclaimed Amounts of Policyholders</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Satarkata Shikayat Dwar</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Policy Status</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Insurance Selector</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Policy Guidelines & Helpline</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Tax Benefit</a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li className="nav-item has-mega-menu simple-list-wrapper">
                                <a href="#more" onClick={(e) => handleMegaMenuToggle('more', e)}>
                                    {t.nav.more} <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </a>
                                <div className={`mega-menu ${activeMegaMenu === 'more' ? 'active' : ''}`}>
                                    <div className="mega-menu-content simple-list">
                                        <div className="mega-column">
                                            <a href="#nri" className="mega-item" onClick={(e) => { e.preventDefault(); notify('NRI Services section is coming soon!', 'info'); }}>
                                                {t.nav.nri}
                                            </a>
                                            <a href="#investors" className="mega-item" onClick={(e) => { e.preventDefault(); notify('Investor Relations portal is coming soon!', 'info'); }}>
                                                {t.nav.investors}
                                            </a>
                                            <a href="#nps" className="mega-item" onClick={(e) => { e.preventDefault(); notify('National Pension System (NPS) info is coming soon!', 'info'); }}>
                                                {t.nav.nps}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li className="nav-item has-mega-menu simple-list-wrapper">

                                <a href="#contact" onClick={(e) => handleMegaMenuToggle('contact', e)}>
                                    {t.nav.contact} <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </a>


                                <div className={`mega-menu ${activeMegaMenu === 'contact' ? 'active' : ''}`}>
                                    <div className="mega-menu-content simple-list">
                                        <div className="mega-column">
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Branch Locator</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Call Center</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Grievance Redressal</a>
                                            <a href="#" className="mega-item" onClick={(e) => { e.preventDefault(); notify('This feature is coming soon!', 'coming-soon'); }}>
Feedback</a>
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
                            <span>{t.nav.searchPlaceholder}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '0.8rem' }}>
                            <button className="btn btn--secondary btn--slim" onClick={() => notify('Redirecting to the Payment Gateway...', 'info')}>{t.nav.payPremium}</button>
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
                    <input type="text" placeholder={t.nav.searchPlaceholder} id="global-search-input" />
                    <button className="search-close" onClick={() => setSearchActive(false)}>&times;</button>
                </div>
            </div>

        </header>
    );
};

export default Header;
