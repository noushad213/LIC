import React from 'react';

const QuickActions = () => {
    return (
        <section className="quick-actions">
            <div className="container">
                <div className="actions-grid">
                    {/* Card A: Direct Pay */}
                    <div className="action-card">
                        <div className="card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                        </div>
                        <h3>Direct Pay</h3>
                        <p>Pay premiums instantly without logging in.</p>
                        <a href="#" className="card-link">Pay Now &rarr;</a>
                    </div>

                    {/* Card B: Policy Status */}
                    <div className="action-card">
                        <div className="card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
                        </div>
                        <h3>Policy Status</h3>
                        <p>Check your policy details and maturity status.</p>
                        <a href="#" className="card-link">Check Status &rarr;</a>
                    </div>

                    {/* Card C: Download Center */}
                    <div className="action-card">
                        <div className="card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                        </div>
                        <h3>Download Center</h3>
                        <p>Get premium receipts, forms, and tax certificates.</p>
                        <a href="#" className="card-link">Download Forms &rarr;</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QuickActions;
