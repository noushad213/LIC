import React, { useState } from 'react';

const CallbackPage = ({ onBack, notify }) => {

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        topic: 'New Policy Enquiry',
        preferredDate: new Date().toISOString().split('T')[0],
        preferredTime: '10:00 - 12:00'
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setSubmitted(true);
        }, 1000);
    };

    if (submitted) {
        return (
            <div className="callback-page-hifi">
                <div className="container hifi-container success-state">
                    <div className="success-card">
                        <div className="success-icon-hifi animate-check">✓</div>
                        <h2>Request Submitted!</h2>
                        <p>We've received your request for a callback. Our relationship manager will contact you at your preferred time.</p>
                        <div className="request-summary">
                            <div className="summary-item">
                                <span>Topic:</span> <strong>{formData.topic}</strong>
                            </div>
                            <div className="summary-item">
                                <span>Scheduled At:</span> <strong>{formData.preferredDate} | {formData.preferredTime}</strong>
                            </div>
                        </div>
                        <button className="btn btn--primary" onClick={onBack}>Back to Home</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="callback-page-hifi">
            <header className="callback-header-dark">
                <div className="container hifi-container">
                    <button className="btn-back-light" onClick={onBack}>← Back</button>
                    <h1>Talk to our Experts</h1>
                    <p>Have questions about a policy? Request a callback and we'll help you find the right fit.</p>
                </div>
            </header>

            <div className="container hifi-container callback-content-grid">
                <div className="callback-form-card">
                    <form onSubmit={handleSubmit}>
                        <div className="form-row-hifi">
                            <div className="form-group-hifi">
                                <label>Full Name</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. Rajesh Kumar" 
                                    required 
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                />
                            </div>
                            <div className="form-group-hifi">
                                <label>Phone Number</label>
                                <div className="input-with-prefix">
                                    <span className="prefix">+91</span>
                                    <input 
                                        type="tel" 
                                        placeholder="9876543210" 
                                        pattern="[0-9]{10}" 
                                        required 
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-group-hifi">
                            <label>What would you like to discuss?</label>
                            <select 
                                value={formData.topic}
                                onChange={(e) => setFormData({...formData, topic: e.target.value})}
                            >
                                <option>New Policy Enquiry</option>
                                <option>Policy Renewal</option>
                                <option>Claim Assistance</option>
                                <option>Investment Planning</option>
                                <option>Retirement Strategy</option>
                            </select>
                        </div>

                        <div className="form-row-hifi">
                            <div className="form-group-hifi">
                                <label>Preferred Date</label>
                                <input 
                                    type="date" 
                                    min={new Date().toISOString().split('T')[0]} 
                                    value={formData.preferredDate}
                                    onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                                />
                            </div>
                            <div className="form-group-hifi">
                                <label>Preferred Time Slot</label>
                                <select 
                                    value={formData.preferredTime}
                                    onChange={(e) => setFormData({...formData, preferredTime: e.target.value})}
                                >
                                    <option>10:00 - 12:00 (Early Morning)</option>
                                    <option>12:00 - 14:00 (Afternoon)</option>
                                    <option>14:00 - 16:00 (Late Afternoon)</option>
                                    <option>16:00 - 18:00 (Evening)</option>
                                </select>
                            </div>
                        </div>

                        <button type="submit" className="btn btn--primary btn--full btn-large-hifi">
                            Request Callback &rarr;
                        </button>
                    </form>
                </div>

                <aside className="callback-sidebar-hifi">
                    <div className="trust-card-hifi">
                        <h4>Why talk to us?</h4>
                        <ul className="trust-list-hifi">
                            <li>
                                <span className="icon">🛡️</span>
                                <div>
                                    <h5>Expert Guidance</h5>
                                    <p>Get advice from certified LIC advisors across India.</p>
                                </div>
                            </li>
                            <li>
                                <span className="icon">⏱️</span>
                                <div>
                                    <h5>Quick Support</h5>
                                    <p>Our average callback time is within 15 minutes during working hours.</p>
                                </div>
                            </li>
                            <li>
                                <span className="icon">💎</span>
                                <div>
                                    <h5>Tailored Solutions</h5>
                                    <p>Plans customized based on your financial goals and family needs.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="app-promo-dash mini">
                        <p>Prefer to chat? Use our <strong>Interactive Assistant</strong> on the app.</p>
                        <button className="btn btn--slim btn--white-outline" onClick={() => notify('Opening App Store...', 'info')}>Open App</button>
                    </div>

                </aside>
            </div>
        </div>
    );
};

export default CallbackPage;
