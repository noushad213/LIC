import React, { useState } from 'react';

const LoginPage = ({ onLogin, onCancel, translations, onSwitchToSignup }) => {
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
                    <h2>Welcome Back</h2>
                    <p>Securely access your LIC digital account</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    {error && <div className="login-error">{error}</div>}
                    
                    <div className="form-group">
                        <label>Username</label>
                        <input 
                            type="text" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username"
                            required 
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required 
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn--hero" style={{ width: '100%' }}>Login</button>
                    </div>

                    <div className="login-footer">
                        <a href="#">Forgot password?</a>
                        <span>Don't have an account? <button onClick={onSwitchToSignup} className="btn-text-link" style={{ fontSize: '0.85rem' }}>Register Now</button></span>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
