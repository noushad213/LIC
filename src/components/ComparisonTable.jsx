import React from 'react';

const ComparisonTable = ({ translations }) => {
    return (
        <section className="comparison-section">
            <div className="container">
                <div style={{textAlign: 'center', marginBottom: '3rem'}}>
                    <h2 style={{fontSize: '2.5rem'}}>{translations.title}</h2>
                    <p style={{color: 'var(--text-secondary)'}}>{translations.subtitle}</p>
                </div>

                <table className="comparison-table">
                    <thead>
                        <tr>
                            <th style={{textAlign: 'left'}}>{translations.headers[0]}</th>
                            <th className="highlight">{translations.headers[1]}</th>
                            <th>{translations.headers[2]}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {translations.rows.map((row, idx) => (
                            <tr key={idx}>
                                <td style={{textAlign: 'left', fontWeight: 600}}>{row[0]}</td>
                                <td className="check-icon">{row[1]}</td>
                                <td>{row[2]}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default ComparisonTable;
