import React, { useState } from 'react';
import PlanDetailsModal from './PlanDetailsModal';
import PlanComparisonModal from './PlanComparisonModal';

const AllPlansPage = ({ isLoggedIn, onLoginClick, initialFilters, onRequestCallback, notify, translations, lang }) => {
    const t = translations?.allPlans || {};


    const [selectedPlan, setSelectedPlan] = useState(null);
    const [activeCategory, setActiveCategory] = useState(t.categories?.protect || 'Protect my Family');

    const [showResults, setShowResults] = useState(false);
    const [searchFilters, setSearchFilters] = useState({ goal: 'protect', profile: 'prospective' });
    const [compareMode, setCompareMode] = useState(false);
    const [selectedComparePlans, setSelectedComparePlans] = useState([]);
    const [showComparison, setShowComparison] = useState(false);

    React.useEffect(() => {
        if (initialFilters) {
            // Map goal text to filter value
            let mappedGoal = 'protect';
            const goalText = initialFilters.goal;
            if (goalText) {
                // Check English and Hindi goals from translations
                const goalsEN = translations?.EN?.allPlans?.goals || {};
                const goalsHI = translations?.HI?.allPlans?.goals || {};
                
                if (goalText === goalsEN.protect || goalText === goalsHI.protect) mappedGoal = 'protect';
                if (goalText === goalsEN.wealth || goalText === goalsHI.wealth) mappedGoal = 'wealth';
                if (goalText === goalsEN.children || goalText === goalsHI.children) mappedGoal = 'children';
                if (goalText === goalsEN.retirement || goalText === goalsHI.retirement) mappedGoal = 'retirement';
            }
            
            setSearchFilters(prev => ({ ...prev, goal: mappedGoal }));
            setShowResults(true);
            window.scrollTo({ top: 400, behavior: 'smooth' });
        } else {
            // Default state for normal visits
            setShowResults(false);
            window.scrollTo({ top: 0 });
        }
    }, [initialFilters, translations]);


    const handleBuy = (plan) => {
        if (isLoggedIn) {
            notify(`Purchase flow initiated for ${plan.title}`, 'success');
        } else {
            setSelectedPlan(null);
            onLoginClick();
        }
    };


    const toggleCompare = (plan) => {
        if (selectedComparePlans.find(p => p.title === plan.title)) {
            setSelectedComparePlans(selectedComparePlans.filter(p => p.title !== plan.title));
        } else if (selectedComparePlans.length < 2) {
            setSelectedComparePlans([...selectedComparePlans, plan]);
        } else {
            notify('You can compare a maximum of 2 plans.', 'warning');
        }
    };


    const allPlansData = [
        // Protect My Family
        { 
            title: 'New Tech Term', 
            tag: 'LIC\'s', 
            catKey: 'protect',
            goals: ['protect'],
            profiles: ['prospective', 'existing', 'nri'],
            benefits: ['Choice between Level Sum Assured and Increasing Sum Assured', 'Flexible premium options (Single, Regular, Limited)'], 
            icon: '🛡️',
            description: 'A non-linked, non-participating, individual, pure risk premium life insurance plan which provides financial protection to the insured\'s family in case of unfortunate death.'
        },
        { 
            title: 'Digi Term', 
            tag: 'LIC\'s', 
            catKey: 'protect',
            goals: ['protect'],
            profiles: ['prospective', 'nri'],
            benefits: ['Flexibility to choose Level Sum Assured / Increasing Sum Assured', 'Benefit of Attractive High Sum Assured Rebate'], 
            icon: '📱',
            description: 'Online term insurance plan designed for digitally savvy customers seeking high-coverage life insurance at affordable rates.'
        },
        { 
            title: 'Jeevan Amar', 
            tag: 'LIC\'s', 
            catKey: 'protect',
            goals: ['protect'],
            profiles: ['prospective', 'existing'],
            benefits: ['Two benefit options: Level Sum Assured and Increasing Sum Assured', 'Special rates for women'], 
            icon: '📜',
            description: 'A non-linked, non-participating, individual, pure risk life insurance plan that offers flexibility to choose from two benefit options.'
        },
        // Wealth Creation
        { 
            title: 'Jeevan Utsav', 
            tag: 'LIC\'s', 
            catKey: 'wealth',
            goals: ['wealth', 'retirement'],
            profiles: ['existing', 'employee', 'retired'],
            benefits: ['Guaranteed annual payout of 10% of Sum Assured starts 3-6 years after premium term', 'Guaranteed Additions during premium payment term'], 
            icon: '✨',
            description: 'A non-linked, non-participating, individual, savings, whole life insurance plan that offers a combination of protection and savings.'
        },
        { 
            title: 'Bima Jyoti', 
            tag: 'LIC\'s', 
            catKey: 'wealth',
            goals: ['wealth'],
            profiles: ['prospective', 'existing'],
            benefits: ['Guaranteed Additions at the rate of Rs. 50 per thousand Basic Sum Assured', 'Flexible policy terms from 15 to 20 years'], 
            icon: '💎',
            description: 'A non-linked, non-participating, individual, limited premium payment, life insurance savings plan with guaranteed additions.'
        },
        // Children's Future
        { 
            title: 'Amritbal', 
            tag: 'LIC\'s', 
            catKey: 'children',
            goals: ['children'],
            profiles: ['prospective', 'existing', 'nri'],
            benefits: ['Attractive guaranteed additions offered throughout the policy term', 'Maturity age options between 18-25 years'], 
            icon: '🍼',
            description: 'A non-linked, non-participating, individual, savings, life insurance plan specifically designed to meet the educational and other needs of children.'
        },
        { 
            title: 'Jeevan Tarun', 
            tag: 'LIC\'s', 
            catKey: 'children',
            goals: ['children'],
            profiles: ['existing'],
            benefits: ['Flexible Survival Benefit payment options', 'Participating plan with bonuses'], 
            icon: '👦',
            description: 'A participating non-linked limited premium payment plan which offers an attractive combination of protection and saving features for children.'
        },
        // Retirement
        { 
            title: 'Jeevan Akshay VII', 
            tag: 'LIC\'s', 
            catKey: 'retirement',
            goals: ['retirement'],
            profiles: ['prospective', 'existing', 'retired'],
            benefits: ['Immediate Annuity plan with 10 different options', 'Annuity rates are guaranteed at the inception'], 
            icon: '🏖️',
            description: 'An immediate annuity plan where the policyholder has an option to choose a type of annuity from 10 available options.'
        },
        { 
            title: 'New Pension Plus', 
            tag: 'LIC\'s', 
            catKey: 'retirement',
            goals: ['retirement'],
            profiles: ['prospective', 'nri', 'employee'],
            benefits: ['Unit Linked Pension Plan', 'Guaranteed Additions as a percentage of annual premium'], 
            icon: '📈',
            description: 'A unit linked, non-participating, individual pension plan that helps you build a corpus through investment in various funds.'
        }
    ];

    const displayPlans = showResults 
        ? allPlansData.filter(p => p.goals.includes(searchFilters.goal) || p.profiles.includes(searchFilters.profile))
        : allPlansData.filter(p => t.categories?.[p.catKey] === activeCategory);


    return (
        <div className="all-plans-page high-fidelity">
            {/* 1. Quick Search Bar (Now at the top) */}
            <div className="quick-search-bar-hifi">
                <div className="container hifi-container search-flex">
                    <div className="search-inputs stretched">
                        <div className="hifi-search-group">
                            <label>{t.searchGoalLabel}</label>
                            <select 
                                value={searchFilters.goal} 
                                onChange={(e) => setSearchFilters({...searchFilters, goal: e.target.value})}
                            >
                                <option value="">Select</option>
                                <option value="protect">{t.goals.protect}</option>
                                <option value="wealth">{t.goals.wealth}</option>
                                <option value="children">{t.goals.children}</option>
                                <option value="retirement">{t.goals.retirement}</option>
                            </select>
                        </div>
                        <div className="hifi-search-group">
                            <label>{t.searchProfileLabel}</label>
                            <select 
                                value={searchFilters.profile} 
                                onChange={(e) => setSearchFilters({...searchFilters, profile: e.target.value})}
                            >
                                <option value="">Select</option>
                                <option value="prospective">{t.profiles.prospective}</option>
                                <option value="existing">{t.profiles.existing}</option>
                                <option value="nri">{t.profiles.nri}</option>
                                <option value="agent">{t.profiles.agent}</option>
                                <option value="employee">{t.profiles.employee}</option>
                                <option value="retired">{t.profiles.retired}</option>
                            </select>
                        </div>
                        <button 
                            className="btn btn--white-outline continue-search-btn hifi-stretch-btn"
                            onClick={() => {
                                if (searchFilters.goal || searchFilters.profile) {
                                    setShowResults(true);
                                    window.scrollTo({ top: 400, behavior: 'smooth' });
                                } else {
                                    notify('Please select a goal or profile to continue.', 'warning');
                                }

                            }}
                        >
                            {t.continueBtn} &rarr;
                        </button>
                    </div>

                </div>
            </div>

            {/* 2. Hero Promo Section (Hidden if results are showing) */}
            {!showResults && (
                <div className="plans-hero-hifi">
                    <div className="container hifi-container">
                        <div className="hero-hifi-content">
                            <div className="hero-hifi-promo promo-banner-wrapper">
                                <img src="/lic_bima_sakhi_promo_banner.png" alt="Bima Sakhi - Empowering Women" />
                                <div className="promo-overlay-text">
                                    <span className="promo-badge-new">NEW LAUNCH</span>
                                    <h2>Bima Sakhi</h2>
                                    <p>Empowering her dreams with financial independence & security.</p>
                                    <ul className="promo-features-lite">
                                        <li onClick={() => notify('Our Simplified Process guides you through a 3-step digital journey without any physical paperwork.', 'info')}>Simplified Process</li>
                                        <li onClick={() => notify('Exclusive Benefits for Bima Sakhi include a 10% lower premium for women and higher sum assured rebates.', 'info')}>Exclusive Benefits</li>
                                    </ul>

                                </div>
                            </div>
                            <div className="hero-hifi-sidebar">
                                <div className="cta-box-apply">
                                    <span className="cta-label">CLICK HERE TO APPLY</span>
                                    <button className="btn btn--primary" onClick={() => notify('The application flow for Bima Sakhi is coming soon!', 'coming-soon')}>Apply Now</button>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* 3. Tailored Plans Section (Conditionally Heading update) */}
            <section className="tailored-section">
                <div className="container hifi-container">
                    {showResults ? (
                        <div className="section-header-lite results-header">
                            <button className="btn-back-link" onClick={() => setShowResults(false)}>← {t.backToOverview}</button>
                            <h2>{t.recommendedTitle}</h2>
                            <p>{t.basedOn} <strong>{searchFilters.goal ? t.goals[searchFilters.goal] : 'Insurance'}</strong></p>
                        </div>
                    ) : (
                        <div className="section-header-lite">
                            <h2>Buy LIC plans tailored for you!</h2>
                            <p>Discover insurance plans as per your needs</p>
                        </div>
                    )}


                    <div className="tailored-layout">
                        <div className="tailored-main">
                            {!showResults && (
                                <div className="category-pills-bar">
                                    <div className="category-pills">
                                        {['protect', 'wealth', 'children', 'retirement'].map(p => (
                                            <button 
                                                key={p} 
                                                className={`pill ${activeCategory === t.categories[p] ? 'active' : ''}`}
                                                onClick={() => setActiveCategory(t.categories[p])}
                                            >
                                                {t.categories[p]}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="compare-plans-cta">
                                        {compareMode ? (
                                            <div className="compare-active-actions">
                                                <span className="compare-count">{selectedComparePlans.length}/2 {t.compareActive}</span>
                                                {selectedComparePlans.length === 2 && (
                                                    <button className="btn btn--secondary btn--slim" onClick={() => setShowComparison(true)}>{t.compareNow}</button>
                                                )}
                                                <button className="btn-cancel-compare" onClick={() => { setCompareMode(false); setSelectedComparePlans([]); }}>{t.cancel}</button>
                                            </div>
                                        ) : (
                                            <button className="btn btn--secondary btn--compare" onClick={() => setCompareMode(true)}>
                                                {t.comparePlans}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}


                            <div className={`tailored-grid ${compareMode ? 'compare-mode-grid' : ''}`}>
                                {displayPlans.map((plan, idx) => {
                                    const isSelected = selectedComparePlans.find(p => p.title === plan.title);
                                    return (
                                        <div key={idx} className={`tailored-card card-hifi-elevated ${isSelected ? 'selected-for-comp' : ''}`}>
                                            <div className="tailored-card-content">
                                                <div className="card-top-meta">
                                                    <span className="card-brand">{plan.tag}</span>
                                                    <span className="card-icon-main">{plan.icon}</span>
                                                </div>
                                                <h3>{plan.title}</h3>
                                                <ul className="benefits-ticker hifi-list">
                                                    {plan.benefits.map((b, i) => (
                                                        <li key={i}>{b}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div className="card-actions-row">
                                                {compareMode ? (
                                                    <button className={`btn-compare-select ${isSelected ? 'active' : ''}`} onClick={() => toggleCompare(plan)}>
                                                        {isSelected ? '✓ Selected' : '+ Select to Compare'}
                                                    </button>
                                                ) : (
                                                    <>
                                                        <button className="btn-view-details" onClick={() => setSelectedPlan(plan)}>
                                                            {t.viewDetails}
                                                        </button>
                                                        <button className="btn-buy-online-hifi" onClick={() => handleBuy(plan)}>
                                                            {t.buyOnline} &rarr;
                                                        </button>
                                                    </>

                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <aside className="tailored-sidebar">
                            <div className="help-card">
                                <div className="help-content">
                                    <h4>Need help in finding the right policy?</h4>
                                    <p>Let our experts help you</p>
                                    <div className="expert-badge">
                                        <img src="/many rm.png" alt="LIC Expert" />
                                        <span>Our experts are all over India.</span>
                                    </div>
                                    <button className="btn btn--primary btn--full" onClick={onRequestCallback}>Request Callback</button>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {!showResults && (
                <>
                    {/* 4. Search by Category (Blue Section) */}
                    <section className="search-category-section">
                        <div className="container hifi-container">
                            <h2 className="section-title-white">Search by category</h2>
                            <div className="category-layout">
                                <div className="category-grid-hifi">
                                        { [
                                            { title: 'Insurance Plans', count: 29, filter: 'protect' },
                                            { title: 'Pension Schemes', count: 4, filter: 'retirement' },
                                            { title: 'Unit Linked Plans', count: 4, filter: 'wealth' },
                                            { title: 'Micro Insurance Plans', count: 2, filter: 'protect' },
                                            { title: 'Withdrawn Plans', count: 219, filter: 'protect' }
                                        ].map((c, idx) => (
                                            <div key={idx} className="category-card-small" onClick={() => {
                                                setSearchFilters({ ...searchFilters, goal: c.filter });
                                                setShowResults(true);
                                                window.scrollTo({ top: 400, behavior: 'smooth' });
                                            }}>
                                                <h4>{c.title}</h4>
                                                <span className="plans-count">{c.count} Plans Available</span>
                                                <button className="link-arrow">View {c.title} &rarr;</button>
                                            </div>
                                        ))}
                                        <div className="category-card-small view-all-card" onClick={() => setShowResults(false)}>
                                            <h4>View All</h4>
                                        </div>
                                    </div>

                                    <div className="online-services-panel">
                                        <h3>Other Online Services</h3>
                                        <div className="services-list">
                                            {['Retired Employees Portal', 'Agent\'s Helpline', 'Merchant Portal', 'Agency Portal', 'Online Agent Mock Test'].map((s, i) => (
                                                <a href="#" key={i} className="service-item" onClick={(e) => { e.preventDefault(); notify(`Redirecting to ${s}...`, 'info'); }}>{s}</a>
                                            ))}
                                            <button className="btn--buy-online-badge" onClick={() => setShowResults(true)}>BUY ONLINE</button>
                                        </div>

                                    </div>
                            </div>
                        </div>
                    </section>
                    
                    {/* 5. Statistics / Why LIC? */}
                    <section className="why-lic-section">
                        <div className="container hifi-container stats-grid">
                            <div className="stats-hero">
                                <h2>69 years of Trust</h2>
                                <div className="stats-row">
                                    <div className="stat-item">
                                        <span className="stat-val">1.78 Cr.</span>
                                        <span className="stat-lbl">Claims settled</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-val">₹ 2,26,669 Cr.</span>
                                        <span className="stat-lbl">Claims Amount Paid</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 6. Tools Section */}
                    <section className="tools-section-hifi">
                        <div className="container hifi-container">
                            <h2>{t.tools.title}</h2>
                            <p>{t.tools.subtitle}</p>
                            <div className="tools-grid-hifi">
                                <div className="tool-card-hifi">
                                    <span className="tool-icon">📈</span>
                                    <h4>{t.tools.coverage.title}</h4>
                                    <p>{t.tools.coverage.desc}</p>
                                    <button className="btn-tool" onClick={() => notify('The Coverage Calculator is coming soon!', 'coming-soon')}>{t.tools.coverage.btn} &rarr;</button>
                                </div>
                                <div className="tool-card-hifi">
                                    <span className="tool-icon">🧮</span>
                                    <h4>{t.tools.premium.title}</h4>
                                    <p>{t.tools.premium.desc}</p>
                                    <button className="btn-tool" onClick={() => notify('The Premium Calculator is coming soon!', 'coming-soon')}>{t.tools.premium.btn} &rarr;</button>
                                </div>

                            </div>
                        </div>
                    </section>


                    {/* 7. App Section */}
                    <section className="app-download-section">
                        <div className="container hifi-container app-flex">
                            <div className="app-text">
                                <h2>Download LIC Apps</h2>
                                <p>On the go experience for your convenience</p>
                                <div className="app-badges">
                                    <img src="/3 rm.png" alt="Get it on Google Play" />
                                    <img src="/3 rm.png" alt="Download on App Store" />
                                </div>
                            </div>
                            <div className="app-mockup">
                                <img src="/3 rm.png" alt="LIC Mobile App" />
                            </div>
                        </div>
                    </section>
                </>
            )}

            {selectedPlan && (
                <PlanDetailsModal 
                    plan={selectedPlan} 
                    onClose={() => setSelectedPlan(null)} 
                    onBuy={handleBuy}
                />
            )}

            {showComparison && (
                <PlanComparisonModal 
                    plans={selectedComparePlans} 
                    onClose={() => setShowComparison(false)} 
                    notify={notify}
                />
            )}

        </div>
    );
};

export default AllPlansPage;
