import React from 'react';

const Stats = () => {
    return (
        <section className="stats-section">
            <div className="container container--stats">
                <div className="stats-content">
                    <span className="badge">Legacy of Trust</span>
                    <h2>69 Years of Trust & Reliability</h2>
                    <div className="stats-grid">
                        <div className="stat-item">
                            <span className="stat-value">1.78 Cr.</span>
                            <span className="stat-label">Claims settled in FY 2023-24</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">₹ 2,26,669 Cr.</span>
                            <span className="stat-label">Total sum assured</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">65.83 %</span>
                            <span className="stat-label">Market Share in First Year Premium</span>
                        </div>
                    </div>
                </div>
                <div className="stats-visual">
                    <img src="https://img.freepik.com/premium-photo/happy-indian-couple-standing-outside-their-new-house_1029679-56272.jpg" alt="Successful Indian Couple" className="floating-img" />
                </div>
            </div>
        </section>
    );
};

export default Stats;
