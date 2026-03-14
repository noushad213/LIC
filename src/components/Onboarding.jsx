import React, { useState } from 'react';

const Onboarding = ({ onFinish, onClose, translations }) => {
    const t = translations?.onboarding || {};

    const [step, setStep] = useState(1);
    const [data, setData] = useState({
        goal: null,
        age: '',
        priority: null
    });

    const totalSteps = 3;

    const nextStep = () => setStep(s => s + 1);

    const handleSelectGoal = (goal) => {
        setData({ ...data, goal });
        nextStep();
    };

    const handleSelectPriority = (priority) => {
        setData({ ...data, priority });
        onFinish({ ...data, priority });
    };

    return (
        <div className="onboarding-overlay">
            <div className="onboarding-content">
                <div className="onboarding-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    {step > 1 ? (
                        <button className="onboarding-back" onClick={() => setStep(s => s - 1)} style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '1rem',
                            fontWeight: '600',
                            color: 'var(--brand-blue)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            ← {t.back}
                        </button>
                    ) : <div />}

                    <button className="onboarding-close" onClick={onClose} aria-label="Close" style={{
                        background: '#f1f5f9',
                        border: 'none',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        color: 'var(--text-secondary)',
                        transition: 'all 0.2s ease'
                    }}>&times;</button>
                </div>

                <div className="onboarding-progress">
                    <div 
                        className="progress-fill" 
                        style={{ width: `${(step / totalSteps) * 100}%` }}
                    ></div>
                </div>

                <div className="onboarding-card">
                    {step === 1 && (
                        <>
                            <h2>{t.title1}</h2>
                            <p>{t.subtitle1}</p>
                            <div className="onboarding-options">
                                <button className="onboarding-opt-btn" onClick={() => handleSelectGoal('Protection')}>
                                    <span className="opt-icon">🛡️</span>
                                    <span className="opt-label">{t.protect}</span>
                                </button>
                                <button className="onboarding-opt-btn" onClick={() => handleSelectGoal('Retirement')}>
                                    <span className="opt-icon">🌅</span>
                                    <span className="opt-label">{t.retirement}</span>
                                </button>
                                <button className="onboarding-opt-btn" onClick={() => handleSelectGoal('Education')}>
                                    <span className="opt-icon">🎓</span>
                                    <span className="opt-label">{t.education}</span>
                                </button>
                                <button className="onboarding-opt-btn" onClick={() => handleSelectGoal('Wealth')}>
                                    <span className="opt-icon">💰</span>
                                    <span className="opt-label">{t.wealth}</span>
                                </button>
                            </div>
                        </>

                    )}

                    {step === 2 && (
                        <>
                            <h2>{t.title2}</h2>
                            <p>{t.subtitle2}</p>
                            <div style={{ marginTop: '2rem' }}>
                                <input 
                                    type="number" 
                                    className="onboarding-input"
                                    value={data.age}
                                    onChange={(e) => setData({...data, age: e.target.value})}
                                    placeholder={t.agePlaceholder}
                                    style={{
                                        fontSize: '1.5rem',
                                        padding: '1rem',
                                        border: 'none',
                                        borderBottom: '2px solid var(--brand-blue)',
                                        textAlign: 'center',
                                        outline: 'none',
                                        width: '240px',
                                        color: 'var(--brand-blue)',
                                        fontWeight: '700'
                                    }}
                                />
                            </div>
                            <div className="onboarding-footer" style={{ marginTop: '4rem' }}>
                                <button 
                                    className="btn btn--hero" 
                                    onClick={nextStep}
                                    disabled={!data.age}
                                >
                                    {t.continue}
                                </button>
                            </div>
                        </>

                    )}

                    {step === 3 && (
                        <>
                            <h2>{t.title3}</h2>
                            <p>{t.subtitle3}</p>
                            <div className="onboarding-options">
                                <button className="onboarding-opt-btn" onClick={() => handleSelectPriority('Returns')}>
                                    <span className="opt-icon">📈</span>
                                    <span className="opt-label">{t.returns}</span>
                                </button>
                                <button className="onboarding-opt-btn" onClick={() => handleSelectPriority('Security')}>
                                    <span className="opt-icon">🔒</span>
                                    <span className="opt-label">{t.security}</span>
                                </button>
                            </div>
                        </>

                    )}
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
