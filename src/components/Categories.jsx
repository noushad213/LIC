import React from 'react';

const Categories = () => {
    return (
        <section className="category-section" id="products">
            <div className="container">
                <div className="section-header">
                    <h2>Browse by Category</h2>
                    <p>Tailored solutions for every stage of your life.</p>
                </div>
                <div className="category-grid">
                    <div className="category-card">
                        <div className="cat-icon insurance"></div>
                        <h3>Life Insurance</h3>
                        <p>Protect your family's future with our comprehensive plans.</p>
                        <a href="#" className="text-link">Explore Plans &rarr;</a>
                    </div>
                    <div className="category-card">
                        <div className="cat-icon pension"></div>
                        <h3>Pension Plans</h3>
                        <p>Secure your retirement with steady income and peace of mind.</p>
                        <a href="#" className="text-link">View Schemes &rarr;</a>
                    </div>
                    <div className="category-card">
                        <div className="cat-icon investment"></div>
                        <h3>Unit Linked Plans</h3>
                        <p>Invest in market-linked schemes for wealth creation.</p>
                        <a href="#" className="text-link">Invest Now &rarr;</a>
                    </div>
                    <div className="category-card">
                        <div className="cat-icon micro"></div>
                        <h3>Micro Insurance</h3>
                        <p>Affordable insurance for low-income segments.</p>
                        <a href="#" className="text-link">Learn More &rarr;</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Categories;
