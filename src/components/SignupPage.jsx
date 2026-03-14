import React, { useState } from 'react';

const SignupPage = ({ onSignup, onCancel, onSwitchToLogin, translations }) => {
    const t = translations?.auth || {};
    const [formData, setFormData] = useState({

        fullName: '',
        email: '',
        mobile: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        // Mock signup success
        const newUser = {
            name: formData.fullName.split(' ')[0],
            email: formData.email,
            id: 'USR' + Math.floor(Math.random() * 1000)
        };
        onSignup(newUser);
    };

    return (
        <div className="login-page-overlay">
            <div className="login-card signup-card">
                <button className="login-close" onClick={onCancel}>&times;</button>
                <div className="login-header">
                    <img src="/logo.svg" alt="LIC Logo" className="login-logo" />
                    <h2>{t.signupTitle}</h2>
                    <p>{t.signupSubtitle}</p>
                </div>


                <form onSubmit={handleSubmit} className="login-form">
                    {error && <div className="login-error">{error}</div>}
                    
                    <div className="form-group">
                        <label>{t.fullName}</label>
                        <input 
                            type="text" 
                            value={formData.fullName} 
                            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                            placeholder="Noushad"
                            required 
                        />
                    </div>


                    <div className="form-row">
                        <div className="form-group">
                            <label>{t.email}</label>
                            <input 
                                type="email" 
                                value={formData.email} 
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                placeholder="name@example.com"
                                required 
                            />
                        </div>
                    </div>


                    <div className="form-group">
                        <label>{t.mobile}</label>

                        <div className="mobile-input-wrapper">
                            <span className="country-code">+91</span>
                            <input 
                                type="tel" 
                                value={formData.mobile} 
                                onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                                placeholder="98765 43210"
                                required 
                            />
                        </div>
                    </div>

                    <div className="form-password-row">
                        <div className="form-group">
                            <label>{t.password}</label>
                            <input 
                                type="password" 
                                value={formData.password} 
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                placeholder={t.passwordPlaceholder || "••••••••"}
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <label>{t.confirm}</label>

                            <input 
                                type="password" 
                                value={formData.confirmPassword} 
                                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                                placeholder="••••••••"
                                required 
                            />
                        </div>
                    </div>

                    <div className="form-actions" style={{ marginTop: '1rem' }}>
                        <button type="submit" className="btn btn--hero" style={{ width: '100%' }}>{t.createBtn}</button>
                    </div>


                    <div className="login-footer">
                        <span>{t.hasAccount} <span onClick={onSwitchToLogin} className="text-link">{t.loginNow}</span></span>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default SignupPage;
