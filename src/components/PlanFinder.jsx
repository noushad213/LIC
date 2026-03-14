import React, { useState } from 'react';
import PlanDetailsModal from './PlanDetailsModal';

const PlanFinder = ({ translations, onLoginClick, isLoggedIn, onRecommendationClick, notify }) => {

    const [step, setStep] = useState(1);
    const [showResult, setShowResult] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [data, setData] = useState({
        goal: null,
        age: '',
        budget: null
    });

    const handleGoalSelect = (goal) => {
        setData({ ...data, goal });
        setStep(2);
    };

    const handleAgeNext = () => {
        if (data.age && data.age > 0) {
            setStep(3);
        } else {
            notify('Please enter a valid age', 'warning');
        }

    };

    const handleBack = () => {
        if (showResult) {
            setShowResult(false);
            setStep(3);
        } else {
            setStep(step - 1);
        }
    };

    const handleBudgetSelect = (budget) => {
        setData({ ...data, budget });
    };

    const handleGetRecommendation = () => {
        if (!data.budget) {
            notify('Please select a budget', 'warning');
            return;
        }
        setShowResult(true);
    };


    const recommendedPlans = [
        { 
            title: 'Jeevan Anand Plus', 
            desc: `Comprehensive protection with flexible savings. Ideal for your ${data.goal?.toLowerCase()} plan.`,
            tag: 'Top Recommendation',
            icon: '💎'
        },
        { 
            title: 'Tech Term Elite', 
            desc: `High coverage pure risk protection with digitized convenience for your ${data.goal?.toLowerCase()} goal.`,
            tag: 'Most Popular',
            icon: '⚡'
        }
    ];

    return (
        <section className="plan-finder-section" id="plan-finder">
            <div className="container">
                <div className="plan-finder-card">
                    <div className="finder-header">
                        <h2>{translations.title}</h2>
                        {!showResult && <p>{translations.desc}</p>}
                    </div>
                    <div className="finder-wizard">
                        {/* Progress Indicator */}
                        <div className="finder-navigation" style={{ display: 'flex', justifyContent: step > 1 ? 'space-between' : 'flex-end', marginBottom: '2rem' }}>
                            {(step > 1 || showResult) && (
                                <button className="btn-back-minimal" onClick={handleBack} style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--brand-blue)',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem'
                                }}>
                                    &larr; {translations.prev}
                                </button>
                            )}
                            {!showResult && <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Question {step} of 3</span>}
                        </div>

                        {showResult ? (
                            <div className="finder-result-view">
                                <div className="result-badge">Personalized Recommendations</div>
                                <h3>Based on your {data.goal} goal, we recommend:</h3>
                                
                                <div className="finder-results-grid">
                                    {recommendedPlans.map((plan, idx) => (
                                        <div key={idx} className="recommended-plan-card mini">
                                            <div className="plan-icon-small">{plan.icon}</div>
                                            <div className="plan-info">
                                                <span className="mini-tag">{plan.tag}</span>
                                                <h4>{plan.title}</h4>
                                                <p>{plan.desc}</p>
                                                <button 
                                                    onClick={() => setSelectedPlan(plan)} 
                                                    className="btn btn--outline btn--slim"
                                                    style={{ marginTop: '1rem' }}
                                                >
                                                    View Details
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                                    <button 
                                        className="btn btn--primary" 
                                        style={{ padding: '0.8rem 2rem' }}
                                        onClick={() => onRecommendationClick(data.goal)}
                                    >
                                        See all plans & apply &rarr;
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* Step 1: Goal */}
                                {step === 1 && (
                                    <div className="wizard-step active">
                                        <h3>{translations.q1}</h3>
                                        <div className="goal-options">
                                            {translations.goals.map((g, idx) => (
                                                <button 
                                                    key={idx}
                                                    className={`goal-btn ${data.goal === g.value ? 'selected' : ''}`} 
                                                    onClick={() => handleGoalSelect(g.value)}
                                                >
                                                    {g.label}
                                                </button>
                                            ))}

                                        </div>
                                    </div>
                                )}

                                {/* Step 2: Age */}
                                {step === 2 && (
                                    <div className="wizard-step active">
                                        <h3>{translations.q2}</h3>
                                        <div className="age-input-group">
                                            <input 
                                                type="number" 
                                                value={data.age} 
                                                onChange={(e) => setData({...data, age: e.target.value})} 
                                                placeholder={translations.agePlaceholder} 
                                            />
                                            <button className="btn btn--primary next-step" onClick={handleAgeNext}>{translations.next} &rarr;</button>
                                        </div>
                                    </div>
                                )}

                                {/* Step 3: Budget */}
                                {step === 3 && (
                                    <div className="wizard-step active">
                                        <h3>{translations.q3}</h3>
                                        <div className="budget-options">
                                            <button className={`budget-btn ${data.budget === 'low' ? 'selected' : ''}`} onClick={() => handleBudgetSelect('low')}>₹2,000 - ₹5,000</button>
                                            <button className={`budget-btn ${data.budget === 'medium' ? 'selected' : ''}`} onClick={() => handleBudgetSelect('medium')}>₹5,000 - ₹10,000</button>
                                            <button className={`budget-btn ${data.budget === 'high' ? 'selected' : ''}`} onClick={() => handleBudgetSelect('high')}>₹10,000+</button>
                                        </div>
                                        <div style={{ marginTop: '3rem' }}>
                                            <button className="btn btn--hero" style={{ width: '100%', maxWidth: '400px' }} onClick={handleGetRecommendation}>{translations.recommend}</button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            {selectedPlan && (
                <PlanDetailsModal 
                    plan={selectedPlan} 
                    onClose={() => setSelectedPlan(null)} 
                    onBuy={(plan) => {
                        if (isLoggedIn) {
                            notify(`Redirecting to buy ${plan.title}...`, 'success');
                        } else {
                            setSelectedPlan(null);
                            onLoginClick();
                        }
                    }}

                />
            )}
        </section>
    );
};

export default PlanFinder;
