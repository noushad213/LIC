import React from 'react';

const PlanDetailsModal = ({ plan, onClose, onBuy }) => {
    if (!plan) return null;

    return (
        <div className="plan-details-overlay">
            <div className="plan-details-modal">
                <button className="modal-close" onClick={onClose}>&times;</button>
                
                <div className="modal-header-hero">
                    <span className="plan-badge">{plan.tag}</span>
                    <h2>{plan.title}</h2>
                    <p className="plan-tagline">{plan.desc}</p>
                </div>

                <div className="modal-body">
                    <div className="details-grid">
                        <div className="detail-section">
                            <h4>Key Benefits</h4>
                            <ul className="benefits-list">
                                <li><strong>Maturity Benefit:</strong> Guaranteed lump sum plus accrued bonuses at the end of policy term.</li>
                                <li><strong>Death Cover:</strong> Up to 10x annual premium provided to nominees in case of any eventuality.</li>
                                <li><strong>Tax Savings:</strong> Deductions under Section 80C and tax-free maturity under Section 10(10D).</li>
                                <li><strong>Loan Facility:</strong> Avail loan against policy after 2 years of premium payment.</li>
                            </ul>
                        </div>

                        <div className="premium-summary">
                            <div className="summary-card">
                                <div className="sum-item">
                                    <span className="label">Estimated Cover</span>
                                    <span className="value">₹ 50,00,000</span>
                                </div>
                                <div className="sum-item">
                                    <span className="label">Monthly Premium</span>
                                    <span className="value">₹ 2,499</span>
                                </div>
                                <div className="sum-item total">
                                    <span className="label">Total with GST</span>
                                    <span className="value">₹ 2,621</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="how-it-works">
                        <h4>How it Works</h4>
                        <div className="timeline">
                            <div className="t-step">
                                <div className="t-dot">1</div>
                                <h5>Year 1-20</h5>
                                <p>Pay consistent monthly premiums and grow your wealth.</p>
                            </div>
                            <div className="t-step">
                                <div className="t-dot">2</div>
                                <h5>Maturity</h5>
                                <p>Get the full sum assured + all accumulated bonuses.</p>
                            </div>
                            <div className="t-step">
                                <div className="t-dot">3</div>
                                <h5>Lifetime</h5>
                                <p>Enjoy peace of mind knowing your family is protected.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn btn--outline" onClick={onClose}>Close</button>
                    <button className="btn btn--hero btn--large" onClick={() => onBuy(plan)}>Buy This Plan Now &rarr;</button>
                </div>
            </div>
        </div>
    );
};

export default PlanDetailsModal;
