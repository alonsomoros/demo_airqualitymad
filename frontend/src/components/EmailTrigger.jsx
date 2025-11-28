import React, { useState } from 'react';
import { sendTestEmail } from '../services/emailService';

const EmailTrigger = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!email) return;

        setLoading(true);
        setStatus(null);

        try {
            await sendTestEmail(email);
            setStatus('success');
            setEmail('');
        } catch (error) {
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card" style={{ marginTop: '3rem', padding: '2rem', maxWidth: '500px', margin: '3rem auto' }}>
            <h3 style={{ marginBottom: '1rem' }}>📧 Prueba de Notificaciones</h3>
            <p style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Envía un correo de prueba con datos aleatorios para verificar el sistema de alertas.
            </p>

            <form onSubmit={handleSend} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tucorreo@ejemplo.com"
                    required
                    className="form-input"
                    style={{ width: '100%', padding: '0.8rem', fontSize: '15px' }}
                />

                <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                    style={{ width: '100%', padding: '0.9rem' }}
                >
                    {loading ? '📤 Enviando...' : '✉️ Enviar Correo de Prueba'}
                </button>
            </form>

            {status === 'success' && (
                <div style={{
                    marginTop: '1rem',
                    padding: '1rem',
                    backgroundColor: 'rgba(76, 175, 80, 0.15)',
                    color: '#2e7d32',
                    borderRadius: '8px',
                    textAlign: 'center',
                    border: '1px solid rgba(76, 175, 80, 0.3)',
                    fontWeight: '500'
                }}>
                    ✅ ¡Correo enviado correctamente!
                </div>
            )}

            {status === 'error' && (
                <div style={{
                    marginTop: '1rem',
                    padding: '1rem',
                    backgroundColor: 'rgba(244, 67, 54, 0.15)',
                    color: '#c62828',
                    borderRadius: '8px',
                    textAlign: 'center',
                    border: '1px solid rgba(244, 67, 54, 0.3)',
                    fontWeight: '500'
                }}>
                    ❌ Error al enviar el correo
                </div>
            )}
        </div>
    );
};

export default EmailTrigger;
