import React, { useState } from 'react';

const Onboarding = ({ onFinish, onClose }) => {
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
                            ← Back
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
                            <h2>What's your primary life goal?</h2>
                            <p>We'll personalize your experience based on what matters most.</p>
                            <div className="onboarding-options">
                                <button className="onboarding-opt-btn" onClick={() => handleSelectGoal('Protection')}>
                                    <span className="opt-icon">🛡️</span>
                                    <span className="opt-label">Family Protection</span>
                                </button>
                                <button className="onboarding-opt-btn" onClick={() => handleSelectGoal('Retirement')}>
                                    <span className="opt-icon">🌅</span>
                                    <span className="opt-label">Peaceful Retirement</span>
                                </button>
                                <button className="onboarding-opt-btn" onClick={() => handleSelectGoal('Education')}>
                                    <span className="opt-icon">🎓</span>
                                    <span className="opt-label">Child's Future</span>
                                </button>
                                <button className="onboarding-opt-btn" onClick={() => handleSelectGoal('Wealth')}>
                                    <span className="opt-icon">💰</span>
                                    <span className="opt-label">Wealth Creation</span>
                                </button>
                            </div>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <h2>Great. How old are you?</h2>
                            <p>Age helps us calculate the most accurate benefits for you.</p>
                            <div style={{ marginTop: '2rem' }}>
                                <input 
                                    type="number" 
                                    className="onboarding-input"
                                    value={data.age}
                                    onChange={(e) => setData({...data, age: e.target.value})}
                                    placeholder="Enter age"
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
                                    Continue
                                </button>
                            </div>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <h2>Finally, what's your priority?</h2>
                            <p>Select what you value most in an insurance plan.</p>
                            <div className="onboarding-options">
                                <button className="onboarding-opt-btn" onClick={() => handleSelectPriority('Returns')}>
                                    <span className="opt-icon">📈</span>
                                    <span className="opt-label">High Returns</span>
                                </button>
                                <button className="onboarding-opt-btn" onClick={() => handleSelectPriority('Security')}>
                                    <span className="opt-icon">🔒</span>
                                    <span className="opt-label">Max Security</span>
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
