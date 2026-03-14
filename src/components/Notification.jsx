import React, { useEffect, useState } from 'react';
import './Notification.css';

const Notification = ({ message, type = 'info', onClose, duration = 4000 }) => {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            handleClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration]);

    const handleClose = () => {
        setIsExiting(true);
        setTimeout(onClose, 400); // Match animation duration
    };

    const getIcon = () => {
        switch (type) {
            case 'success': return '✓';
            case 'error': return '✕';
            case 'warning': return '⚠';
            case 'coming-soon': return '🚀';
            default: return 'ℹ';
        }
    };

    return (
        <div className={`notification-toast ${type} ${isExiting ? 'exit' : ''}`}>
            <div className="notification-icon">{getIcon()}</div>
            <div className="notification-content">
                <p>{message}</p>
            </div>
            <button className="notification-close" onClick={handleClose}>&times;</button>
        </div>
    );
};

export default Notification;
