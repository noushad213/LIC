import React, { useState } from 'react';
import PlanDetailsModal from './PlanDetailsModal';

const PersonalizedHome = ({ userData, onReset, isLoggedIn, onLoginClick, notify, translations }) => {
    const t = translations?.personalizedHome || {};


    const [selectedPlan, setSelectedPlan] = useState(null);

    // Mock recommendations based on goal
    const recommendations = {
        Protection: [
            { title: 'Jeevan Amar', desc: 'Premium term plan with high coverage.', tag: 'Hacker Choice' },
            { title: 'Tech Term', desc: 'Pure risk cover with online convenience.', tag: 'Digital First' },
            { title: 'Saral Jeevan Bima', desc: 'Standard life cover for all.', tag: 'Essential' }
        ],
        Retirement: [
            { title: 'Jeevan Shanti', desc: 'Single premium deferred annuity.', tag: 'Stable Returns' },
            { title: 'Jeevan Akshay VII', desc: 'Immediate annuity plan.', tag: 'Instant Income' },
            { title: 'Pradhan Mantri Vaya Vandana', desc: 'Secure retirement for seniors.', tag: 'Govt. Backed' }
        ],
        Education: [
            { title: 'Jeevan Tarun', desc: 'Planned savings for children\'s growth.', tag: 'Education Focus' },
            { title: 'Amritbaal', desc: 'High returns for higher studies.', tag: 'Long Term' },
            { title: 'New Children\'s Money Back', desc: 'Guaranteed payouts at intervals.', tag: 'Reliable' }
        ],
        Wealth: [
            { title: 'Bima Jyoti', desc: 'High guaranteed additions for wealth.', tag: 'Growth' },
            { title: 'Jeevan Utsav', desc: 'Lifelong income with growth.', tag: 'Elite' },
            { title: 'Index Plus', desc: 'Market linked wealth creation.', tag: 'Active' }
        ]
    };

    const currentPlans = recommendations[userData.goal] || recommendations.Protection;

    const handleBuyPlan = (plan) => {
        if (isLoggedIn) {
            notify(`Redirecting to payment gateway for ${plan.title}. Premium: ₹2,621/mo`, 'success');
            setSelectedPlan(null);
        } else {
            setSelectedPlan(null);
            onLoginClick();
        }
    };


    return (
        <section className="personalized-home">
            <div className="container">
                <div className="welcome-banner">
                    <div className="banner-text">
                        <span className="user-badge">{t.profile} {userData.goal} {t.focused}</span>
                        <h2>{t.welcome}</h2>
                        <p>{t.basedOn} <strong>{userData.priority}</strong>, {t.curated}</p>
                    </div>
                    <button onClick={onReset} className="btn-reset">{t.changeGoals} &larr;</button>
                </div>


                <div className="recommendations-grid">
                    {currentPlans.map((plan, idx) => (
                        <div key={idx} className="plan-card-featured">
                            <span className="plan-tag">{plan.tag}</span>
                            <h3>{plan.title}</h3>
                            <p>{plan.desc}</p>
                            <div className="plan-stats">
                                <div className="stat">
                                    <span className="s-label">{t.maturity}</span>
                                    <span className="s-val">₹ 15 - 25 Lakhs</span>
                                </div>
                                <div className="stat">
                                    <span className="s-label">{t.premium}</span>
                                    <span className="s-val">₹ 2,499 /mo</span>
                                </div>
                            </div>
                            <button 
                                className="btn btn--hero" 
                                style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem', width: '100%' }}
                                onClick={() => setSelectedPlan(plan)}
                            >
                                {t.viewDetails}
                            </button>

                        </div>
                    ))}
                </div>

                <div className="personalized-tools">
                    <div className="tool-card">
                        <div className="tool-icon">🧮</div>
                        <div className="tool-content">
                            <h4>{userData.goal} {t.calculatorTitle}</h4>
                            <p>{t.calculatorDesc}</p>
                            <button className="btn-text-link" onClick={() => notify('The Calculator feature is coming soon!', 'coming-soon')}>{t.calculateNow} &rarr;</button>
                        </div>
                    </div>
                    <div className="tool-card">
                        <div className="tool-icon">🗺️</div>
                        <div className="tool-content">
                            <h4>{t.roadmapTitle}</h4>
                            <p>{t.roadmapDesc}</p>
                            <button className="btn-text-link" onClick={() => notify('The Policy Roadmap feature is coming soon!', 'coming-soon')}>{t.viewRoadmap} &rarr;</button>
                        </div>
                    </div>
                </div>


            </div>

            {selectedPlan && (
                <PlanDetailsModal 
                    plan={selectedPlan} 
                    onClose={() => setSelectedPlan(null)} 
                    onBuy={handleBuyPlan}
                />
            )}
        </section>
    );
};

export default PersonalizedHome;
