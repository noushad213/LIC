import React, { useState } from 'react';

const PayDirectPage = ({ onBack, notify }) => {

    const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success
    const [formData, setFormData] = useState({
        policyNumber: '',
        premiumAmount: '',
        email: '',
        phone: '',
        paymentType: 'Renewal Premium / Revival'
    });

    const handleNext = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const handlePayment = () => {
        // Simulate payment processing
        setStep(3);
    };

    if (step === 3) {
        return (
            <div className="pay-direct-container">
                <div className="container hifi-container success-state">
                    <div className="success-card">
                        <div className="success-icon-hifi">✓</div>
                        <h2>Payment Successful!</h2>
                        <p>Thank you for your payment. A confirmation email and SMS have been sent to you.</p>
                        <div className="receipt-preview-box">
                            <div className="receipt-row"><span>Transaction ID:</span> <strong>LIC_PAY_${Math.floor(Math.random()*1000000)}</strong></div>
                            <div className="receipt-row"><span>Amount Paid:</span> <strong>₹ {formData.premiumAmount}</strong></div>
                        </div>
                        <button className="btn btn--primary" onClick={onBack}>Return to Home</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="pay-direct-container">
            <header className="pay-direct-header">
                <div className="container hifi-container">
                    <button className="btn-back-light" onClick={onBack}>← Back</button>
                    <h1>Pay Direct (No Login Required)</h1>
                    <p>Pay your renewal premium, revival or loan interest conveniently.</p>
                </div>
            </header>

            <div className="container hifi-container pay-direct-content">
                {step === 1 ? (
                    <div className="pay-direct-card">
                        <div className="step-indicator">
                            <span className="step active">1. Customer Validation</span>
                            <span className="step">2. Payment</span>
                        </div>
                        
                        <form onSubmit={handleNext}>
                            <div className="form-group-hifi">
                                <label>Selection Premium Type</label>
                                <select 
                                    value={formData.paymentType}
                                    onChange={(e) => setFormData({...formData, paymentType: e.target.value})}
                                >
                                    <option>Renewal Premium / Revival</option>
                                    <option>Advance Premium Payment</option>
                                    <option>Loan Repayment</option>
                                    <option>Loan Interest Payment</option>
                                </select>
                            </div>

                            <div className="form-row-hifi">
                                <div className="form-group-hifi">
                                    <label>Policy Number</label>
                                    <input 
                                        type="text" 
                                        placeholder="Enter 9-digit policy number" 
                                        required 
                                        pattern="[0-9]{9}"
                                        value={formData.policyNumber}
                                        onChange={(e) => setFormData({...formData, policyNumber: e.target.value})}
                                    />
                                </div>
                                <div className="form-group-hifi">
                                    <label>Installment Premium (₹)</label>
                                    <input 
                                        type="number" 
                                        placeholder="Amount without tax" 
                                        required 
                                        value={formData.premiumAmount}
                                        onChange={(e) => setFormData({...formData, premiumAmount: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className="form-row-hifi">
                                <div className="form-group-hifi">
                                    <label>Email ID</label>
                                    <input 
                                        type="email" 
                                        placeholder="To receive receipt" 
                                        required 
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    />
                                </div>
                                <div className="form-group-hifi">
                                    <label>Mobile Number</label>
                                    <input 
                                        type="tel" 
                                        placeholder="10-digit number" 
                                        pattern="[0-9]{10}" 
                                        required 
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className="terms-checkbox">
                                <input type="checkbox" required id="agree" />
                                <label htmlFor="agree">I hereby authorize LIC to send me SMS/Email alerts for this transaction.</label>
                            </div>

                            <button type="submit" className="btn btn--primary btn--full btn-large-hifi">
                                Check Policy Details &rarr;
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="pay-direct-card">
                        <div className="step-indicator">
                            <span className="step">1. Customer Validation</span>
                            <span className="step active">2. Payment</span>
                        </div>
                        
                        <div className="payment-summary">
                            <h3>Order Summary</h3>
                            <div className="summary-line"><span>Policy Number:</span> <strong>{formData.policyNumber}</strong></div>
                            <div className="summary-line"><span>Payment Type:</span> <strong>{formData.paymentType}</strong></div>
                            <div className="summary-line total"><span>Total Payable:</span> <strong>₹ {formData.premiumAmount}</strong></div>
                        </div>

                        <div className="payment-options">
                            <h4>Select Payment Method</h4>
                            <div className="pay-methods-grid">
                                <div className="pay-method-item active" onClick={handlePayment}>
                                    <span className="pay-icon">💳</span>
                                    <span>Debit / Credit Card</span>
                                </div>
                                <div className="pay-method-item" onClick={handlePayment}>
                                    <span className="pay-icon">📱</span>
                                    <span>UPI / GPay / PhonePe</span>
                                </div>
                                <div className="pay-method-item" onClick={handlePayment}>
                                    <span className="pay-icon">🏦</span>
                                    <span>Net Banking</span>
                                </div>
                            </div>
                        </div>

                        <button className="btn btn--outline btn--full" onClick={() => setStep(1)}>Back to Validation</button>
                    </div>
                )}

                <aside className="pay-direct-sidebar">
                    <div className="info-box-hifi">
                        <h4>Secure Transaction</h4>
                        <p>Your payment information is encrypted and processed through secure payment gateways. We do not store your card details.</p>
                        <div className="badge-row-hifi">
                            <span className="pci-badge">PCI DSS Compliant</span>
                            <span className="secure-badge">256-bit SSL</span>
                        </div>
                    </div>
                    <div className="help-box-dash">
                        <h5>Payment Stuck?</h5>
                        <p>If your payment was deducted but no receipt generated, please wait 24 hours or contact support.</p>
                        <button className="btn-text-link" onClick={() => notify('Connecting to Live Support...', 'info')}>Contact Support &rarr;</button>
                    </div>

                </aside>
            </div>
        </div>
    );
};

export default PayDirectPage;
