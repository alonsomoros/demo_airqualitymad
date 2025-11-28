import React from 'react';

const Toast = ({ message, type = 'info', onClose }) => {
    const styles = {
        success: {
            background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
            icon: '✅'
        },
        error: {
            background: 'linear-gradient(135deg, #ff6b6b 0%, #c92a2a 100%)',
            icon: '❌'
        },
        info: {
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            icon: 'ℹ️'
        },
        warning: {
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            icon: '⚠️'
        }
    };

    const currentStyle = styles[type] || styles.info;

    return (
        <div style={{
            position: 'fixed',
            top: '2rem',
            right: '2rem',
            zIndex: 9999,
            minWidth: '300px',
            maxWidth: '500px',
            background: currentStyle.background,
            borderRadius: '12px',
            padding: '1.5rem',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            color: 'white',
            animation: 'slideIn 0.3s ease-out',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '1rem'
        }}>
            <div style={{ fontSize: '1.5rem', flexShrink: 0 }}>
                {currentStyle.icon}
            </div>
            <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: '1rem', lineHeight: '1.5' }}>
                    {message}
                </p>
            </div>
            <button
                onClick={onClose}
                style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1rem',
                    flexShrink: 0,
                    transition: 'background 0.2s'
                }}
                onMouseEnter={e => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
                onMouseLeave={e => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
            >
                ×
            </button>
            <style>{`
                @keyframes slideIn {
                    from {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `}</style>
        </div>
    );
};

export default Toast;
