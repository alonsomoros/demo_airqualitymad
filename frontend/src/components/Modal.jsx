import React from 'react';

const Modal = ({ isOpen, onClose, onConfirm, title, children, confirmText = "Aceptar", cancelText = "Cancelar", isDestructive = false }) => {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            animation: 'fadeIn 0.2s ease-out'
        }}>
            <div className="glass-card" style={{
                maxWidth: '500px',
                width: '90%',
                margin: '0 1rem',
                border: '1px solid var(--glass-border)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{title}</h3>
                <div style={{ marginBottom: '2rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    {children}
                </div>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={onClose}
                    >
                        {cancelText}
                    </button>
                    <button
                        type="button"
                        className="btn-primary"
                        onClick={onConfirm}
                        style={{
                            background: isDestructive ? '#ef4444' : 'var(--accent-primary)',
                            borderColor: isDestructive ? '#ef4444' : 'var(--accent-primary)'
                        }}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Modal;
