import React, { useState } from 'react';

const LoginPage = ({ onLogin, onCancel, translations, onSwitchToSignup }) => {
    const t = translations?.auth || {};
    const [username, setUsername] = useState('');

    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const users = {
            'noushad': { name: 'Noushad', id: 'USR001' },
            'lubaib': { name: 'Lubaib', id: 'USR002' }
        };

        if (users[username.toLowerCase()] && password === '123') {
            onLogin(users[username.toLowerCase()]);
        } else {
            setError('Invalid credentials. Please try again.');
        }
    };

    return (
        <div className="login-page-overlay">
            <div className="login-card">
                <button className="login-close" onClick={onCancel}>&times;</button>
                <div className="login-header">
                    <img src="/logo.svg" alt="LIC Logo" className="login-logo" />
                    <h2>{t.loginTitle}</h2>
                    <p>{t.loginSubtitle}</p>
                </div>


                <form onSubmit={handleSubmit} className="login-form">
                    {error && <div className="login-error">{error}</div>}
                    
                    <div className="form-group">
                        <label>{t.username}</label>
                        <input 
                            type="text" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder={t.userPlaceholder}
                            required 
                        />
                    </div>


                    <div className="form-group">
                        <label>{t.password}</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder={t.passPlaceholder}
                            required 
                        />
                    </div>


                    <div className="form-actions">
                        <button type="submit" className="btn btn--hero" style={{ width: '100%' }}>{t.loginBtn}</button>
                    </div>


                    <div className="login-footer">
                        <a href="#">{t.forgotPass}</a>
                        <span>{t.noAccount} <button onClick={onSwitchToSignup} className="btn-text-link" style={{ fontSize: '0.85rem' }}>{t.registerNow}</button></span>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default LoginPage;
