import React from 'react';

const UserDashboard = ({ user = { name: 'Rajesh Kumar' }, onFindPlans, onRequestCallback, notify, translations }) => {
    const t = translations?.dashboard || {};


    const activePolicies = [
        { id: 'LIC001', title: 'New Tech Term', status: 'Active', sumAssured: '₹ 50,00,000', nextPremium: '15 Oct 2026', premium: '₹ 12,500' },
        { id: 'LIC002', title: 'Jeevan Utsav', status: 'Active', sumAssured: '₹ 10,00,000', nextPremium: '02 Dec 2026', premium: '₹ 45,000' }
    ];

    const recommendations = [
        { title: 'Amritbal', benefit: 'Perfect for your daughter\'s education', icon: '🍼' },
        { title: 'New Pension Plus', benefit: 'Secure your retirement with unit-linked growth', icon: '📈' }
    ];

    const handleDownloadReceipt = (policy) => {
        const receiptHtml = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #333; line-height: 1.6; }
                    .receipt-box { max-width: 600px; margin: auto; border: 2px solid #004c8f; padding: 30px; border-radius: 12px; }
                    .header { text-align: center; border-bottom: 2px solid #eee; padding-bottom: 20px; margin-bottom: 20px; }
                    .logo { font-size: 28px; font-weight: 800; color: #004c8f; margin-bottom: 5px; }
                    .tagline { font-size: 12px; color: #666; font-style: italic; }
                    .title { font-size: 20px; color: #004c8f; margin: 20px 0; font-weight: bold; text-decoration: underline; }
                    .row { display: flex; justify-content: space-between; margin-bottom: 15px; }
                    .label { font-weight: 600; color: #555; }
                    .value { font-weight: 700; color: #000; }
                    .footer { margin-top: 40px; text-align: center; font-size: 12px; color: #888; border-top: 1px solid #eee; padding-top: 20px; }
                    .signature { margin-top: 30px; text-align: right; }
                    .stamp { color: #004c8f; border: 2px solid #004c8f; display: inline-block; padding: 5px 15px; border-radius: 5px; transform: rotate(-5deg); font-weight: bold; opacity: 0.6; }
                </style>
            </head>
            <body>
                <div class="receipt-box">
                    <div class="header">
                        <div class="logo">LIFE INSURANCE CORPORATION OF INDIA</div>
                        <div class="tagline">Yogakshemam Vahamyaham (Your welfare is our responsibility)</div>
                    </div>
                    
                    <div style="text-align: center;">
                        <div class="title">PREMIUM PAYMENT RECEIPT</div>
                    </div>

                    <div class="row">
                        <span class="label">Policy Number:</span>
                        <span class="value">${policy.id}</span>
                    </div>
                    <div class="row">
                        <span class="label">Plan Name:</span>
                        <span class="value">${policy.title}</span>
                    </div>
                    <div class="row">
                        <span class="label">Premium Amount Paid:</span>
                        <span class="value">${policy.premium}</span>
                    </div>
                    <div class="row">
                        <span class="label">Payment Date:</span>
                        <span class="value">${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
                    </div>
                    <div class="row">
                        <span class="label">Transaction ID:</span>
                        <span class="value">TXN${Math.floor(Math.random() * 900000000) + 100000000}</span>
                    </div>
                    <div class="row">
                        <span class="label">Status:</span>
                        <span class="value" style="color: #48bb78;">SUCCESSFUL</span>
                    </div>

                    <div class="signature">
                        <div class="stamp">DIGITALLY SIGNED</div>
                        <p style="margin-top: 10px; font-size: 14px;">Authorized Signatory</p>
                    </div>

                    <div class="footer">
                        <p>This is a computer-generated receipt and does not require a physical signature.</p>
                        <p>Registered Office: Yogakshema, Jeevan Bima Marg, Mumbai - 400 021.</p>
                    </div>
                </div>
            </body>
            </html>
        `;

        const blob = new Blob([receiptHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `LIC_Receipt_${policy.id}.html`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const handleViewStatement = (policy) => {
        const statementHtml = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Account Statement - ${policy.id}</title>
                <style>
                    body { font-family: 'Segoe UI', Arial, sans-serif; padding: 40px; color: #1e293b; background: #f8fafc; }
                    .container { max-width: 800px; margin: auto; background: white; padding: 50px; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
                    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 30px; margin-bottom: 40px; }
                    .brand { font-size: 32px; font-weight: 800; color: #004c8f; }
                    .title { font-size: 24px; font-weight: 700; color: #0f172a; margin-bottom: 30px; }
                    .section { margin-bottom: 40px; }
                    .section-h { font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #64748b; margin-bottom: 15px; }
                    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
                    .item { padding: 15px; background: #f1f5f9; border-radius: 10px; }
                    .lbl { font-size: 12px; color: #64748b; }
                    .val { font-size: 16px; font-weight: 600; color: #0f172a; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    th { text-align: left; padding: 12px; border-bottom: 2px solid #e2e8f0; color: #64748b; font-size: 12px; }
                    td { padding: 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
                    .footer { margin-top: 50px; text-align: center; color: #94a3b8; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <div class="brand">LIC DIGITAL</div>
                        <div style="text-align: right">
                            <div style="font-weight: 700">Account Statement</div>
                            <div style="font-size: 12px; color: #64748b">Period: FY 2025-26</div>
                        </div>
                    </div>

                    <div class="section">
                        <div class="section-h">Policy Holder Information</div>
                        <div class="grid">
                            <div class="item"><div class="lbl">Name</div><div class="val">${user.name}</div></div>
                            <div class="item"><div class="lbl">Address</div><div class="val">123, Bima Marg, Mumbai</div></div>
                        </div>
                    </div>

                    <div class="section">
                        <div class="section-h">Policy Details</div>
                        <div class="grid">
                            <div class="item"><div class="lbl">Policy Number</div><div class="val">${policy.id}</div></div>
                            <div class="item"><div class="lbl">Plan Name</div><div class="val">${policy.title}</div></div>
                            <div class="item"><div class="lbl">Sum Assured</div><div class="val">${policy.sumAssured}</div></div>
                            <div class="item"><div class="lbl">Status</div><div class="val" style="color: #10b981">ACTIVE</div></div>
                        </div>
                    </div>

                    <div class="section">
                        <div class="section-h">Recent Transactions</div>
                        <table>
                            <thead>
                                <tr><th>Date</th><th>Description</th><th>Amount</th><th>Status</th></tr>
                            </thead>
                            <tbody>
                                <tr><td>15 Mar 2025</td><td>Premium Payment</td><td>${policy.premium}</td><td>Successful</td></tr>
                                <tr><td>15 Sep 2024</td><td>Premium Payment</td><td>${policy.premium}</td><td>Successful</td></tr>
                                <tr><td>15 Mar 2024</td><td>Premium Payment</td><td>${policy.premium}</td><td>Successful</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="footer">
                        <p>This is a digitally generated statement. For any discrepancies, please contact your Relationship Manager.</p>
                        <p>© 2026 Life Insurance Corporation of India. All rights reserved.</p>
                    </div>
                </div>
            </body>
            </html>
        `;

        const blob = new Blob([statementHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    };


    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div className="container dashboard-flex">
                    <div className="user-welcome">
                        <h1>{t.welcome}, {user.name}</h1>
                        <p>Customer ID: 882944102 | Premium Paying since 2018</p>
                    </div>
                    <div className="user-profile-actions">
                        <button className="btn btn--white-outline" onClick={() => notify('Profile editing is coming soon!', 'coming-soon')}>{t.editProfile}</button>
                    </div>
                </div>

            </header>

            <main className="container dashboard-main">
                {/* 1. Quick Stats */}
                <section className="dashboard-stats">
                    <div className="stat-card-hifi">
                        <span className="stat-label">{t.activePolicies}</span>
                        <span className="stat-value">02</span>
                        <span className="stat-footer">All premiums paid till date</span>
                    </div>
                    <div className="stat-card-hifi premium-alert">
                        <span className="stat-label">{t.nextDue}</span>
                        <span className="stat-value">₹ 12,500</span>
                        <span className="stat-footer">Due on 15 Oct 2026</span>
                    </div>
                    <div className="stat-card-hifi">
                        <span className="stat-label">{t.sumAssured}</span>
                        <span className="stat-value">₹ 60 Lakhs</span>
                        <span className="stat-footer">Including bonuses</span>
                    </div>
                </section>


                <div className="dashboard-grid-layout">
                    {/* 2. My Policies */}
                    <div className="dashboard-main-col">
                        <section className="active-policies-section">
                            <div className="section-header-dash">
                                <h3>{t.policyDetails}</h3>
                                <button className="btn-text-link">View All Policies &rarr;</button>
                            </div>
                            <div className="policy-list-hifi">
                                {activePolicies.map((policy, idx) => (
                                    <div key={idx} className="policy-item-hifi">
                                        <div className="policy-info-main">
                                            <div className="policy-tag">Individual Savings</div>
                                            <h4>{policy.title}</h4>
                                            <span className="policy-id">{t.policyId}: {policy.id}</span>
                                        </div>

                                        <div className="policy-meta-grid">
                                            <div className="meta-item">
                                                <span className="meta-lbl">{t.sumAssured}</span>
                                                <span className="meta-val">{policy.sumAssured}</span>
                                            </div>
                                            <div className="meta-item">
                                                <span className="meta-lbl">Premium Amount</span>
                                                <span className="meta-val">{policy.premium}</span>
                                            </div>
                                            <div className="meta-item">
                                                <span className="meta-lbl">{t.status}</span>
                                                <span className="status-badge active">{t.active}</span>
                                            </div>
                                        </div>
                                        <div className="policy-actions">
                                            <button className="btn btn--slim btn--outline" onClick={() => handleDownloadReceipt(policy)}>Download Receipt</button>
                                            <button className="btn btn--slim btn--primary" onClick={() => handleViewStatement(policy)}>{t.statements}</button>
                                        </div>



                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* 3. Sidebar: Recommendations & Actions */}
                    <aside className="dashboard-sidebar-col">
                        <section className="recommendations-box">
                            <h3>{t.recommendations}</h3>
                            <div className="rec-list">
                                {recommendations.map((rec, i) => (
                                    <div key={i} className="rec-item">
                                        <span className="rec-icon">{rec.icon}</span>
                                        <div className="rec-text">
                                            <h5>{rec.title}</h5>
                                            <p>{rec.benefit}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="btn btn--primary btn--full" onClick={onFindPlans}>Explore More Plans</button>
                        </section>


                        <section className="quick-services">
                            <h3>{t.quickServices}</h3>
                            <div className="services-dash-grid">
                                <button className="dash-service-btn" onClick={() => notify('Redirecting to Payment Gateway...', 'info')}>
                                    <span>💳</span> {t.payNow}
                                </button>
                                <button className="dash-service-btn" onClick={() => notify('Loan Facility details are coming soon!', 'coming-soon')}>
                                    <span>📝</span> {t.loanFacility}
                                </button>

                                <button className="dash-service-btn" onClick={() => notify('Address Change request portal is coming soon!', 'coming-soon')}>
                                    <span>🏠</span> Address Change
                                </button>
                                <button className="dash-service-btn" onClick={onRequestCallback}>
                                    <span>📞</span> Contact RM
                                </button>
                            </div>

                        </section>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default UserDashboard;
