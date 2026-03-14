import React from 'react';

const PlanComparisonModal = ({ plans, onClose, notify }) => {

    if (!plans || plans.length < 2) return null;

    const plan1 = plans[0];
    const plan2 = plans[1];

    const comparisonFeatures = [
        { label: 'Primary Focus', key: 'category' },
        { label: 'Type', key: 'description', isDescription: true },
        { label: 'Key Benefits', key: 'benefits', isList: true },
        { label: 'Sum Assured Options', val1: 'Flexible', val2: 'Flexible' },
        { label: 'Entry Age', val1: '18 - 65 years', val2: '18 - 65 years' },
        { label: 'Policy Term', val1: '10 - 40 years', val2: '15 - 30 years' }
    ];

    return (
        <div className="plan-details-overlay">
            <div className="plan-details-modal comparison-modal">
                <button className="modal-close" onClick={onClose}>&times;</button>
                
                <div className="modal-header-hero comparison-header">
                    <h2>Compare Plans</h2>
                    <p>Side-by-side comparison of your selected insurance options</p>
                </div>

                <div className="modal-body">
                    <div className="comparison-table-wrapper">
                        <table className="comparison-table-hifi">
                            <thead>
                                <tr>
                                    <th className="feature-col">Feature</th>
                                    <th className="plan-col">
                                        <div className="plan-header-mini">
                                            <span className="plan-icon-mini">{plan1.icon}</span>
                                            <h4>{plan1.title}</h4>
                                        </div>
                                    </th>
                                    <th className="plan-col">
                                        <div className="plan-header-mini">
                                            <span className="plan-icon-mini">{plan2.icon}</span>
                                            <h4>{plan2.title}</h4>
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonFeatures.map((feature, idx) => (
                                    <tr key={idx}>
                                        <td className="feature-label">{feature.label}</td>
                                        <td>
                                            {feature.isList ? (
                                                <ul className="comp-list">
                                                    {plan1.benefits.map((b, i) => <li key={i}>{b}</li>)}
                                                </ul>
                                            ) : (
                                                feature.val1 || plan1[feature.key]
                                            )}
                                        </td>
                                        <td>
                                            {feature.isList ? (
                                                <ul className="comp-list">
                                                    {plan2.benefits.map((b, i) => <li key={i}>{b}</li>)}
                                                </ul>
                                            ) : (
                                                feature.val2 || plan2[feature.key]
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="comparison-actions">
                        <div className="comp-action">
                            <button className="btn btn--primary" onClick={() => notify(`Proceeding with ${plan1.title}...`, 'success')}>Select {plan1.title}</button>
                        </div>
                        <div className="comp-action">
                            <button className="btn btn--primary" onClick={() => notify(`Proceeding with ${plan2.title}...`, 'success')}>Select {plan2.title}</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default PlanComparisonModal;
