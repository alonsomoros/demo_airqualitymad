import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../components/Modal';
import { sendUnsubscriptionConfirmation } from '../services/emailService';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';

const Unsubscribe = () => {
    const navigate = useNavigate();
    const { toast, showToast, hideToast } = useToast();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const handleConfirmDelete = async () => {
        setShowConfirmModal(false);
        setLoading(true);

        const payload = {
            email: email,
            accion: "borrar"
        };

        console.log("Solicitud de baja:", payload);

        try {
            const response = await fetch(import.meta.env.VITE_AZURE_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                // Enviar correo de confirmación
                await sendUnsubscriptionConfirmation(email);
                showToast("Tu suscripción ha sido cancelada exitosamente.", "success");
                navigate('/');
            } else {
                const errorText = await response.text();
                console.error("Error del servidor:", errorText);
                showToast("Hubo un error al cancelar tu suscripción. Por favor, inténtalo de nuevo.", "error");
            }
        } catch (error) {
            console.error("Error de red:", error);
            showToast("No se pudo conectar con el servidor. Verifica tu conexión e inténtalo de nuevo.", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowConfirmModal(true);
    };

    return (
        <div className="container" style={{ paddingTop: '2rem' }}>
            {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}

            <Modal
                isOpen={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={handleConfirmDelete}
                title="¿Estás seguro?"
                confirmText="Sí, eliminar todo"
                isDestructive={true}
            >
                <p>
                    Estás a punto de cancelar tu suscripción para <strong>{email}</strong>.
                </p>
                <p style={{ marginTop: '1rem' }}>
                    Esta acción eliminará permanentemente:
                </p>
                <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
                    <li>Tu dirección de correo de nuestra base de datos.</li>
                    <li>Todas tus configuraciones de alertas (municipios, polen, aire).</li>
                </ul>
                <p style={{ marginTop: '1rem', fontWeight: 'bold' }}>
                    Dejarás de recibir alertas inmediatamente.
                </p>
            </Modal>

            <div className="glass-card animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Cancelar Suscripción</h2>
                <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '2rem' }}>
                    Lamentamos que te vayas. Introduce tu correo electrónico para cancelar tu suscripción.
                </p>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                            Correo Electrónico
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="ejemplo@correo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoFocus
                            disabled={loading}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => navigate('/')}
                            disabled={loading}
                            style={{ flex: 1 }}
                        >
                            Volver
                        </button>
                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={!email || loading || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
                            style={{ flex: 1, background: loading ? 'var(--glass-bg)' : 'var(--accent-primary)' }}
                        >
                            {loading ? 'Procesando...' : 'Cancelar Suscripción'}
                        </button>
                    </div>
                </form>

                <p style={{
                    marginTop: '2rem',
                    padding: '1rem',
                    background: 'rgba(255, 193, 7, 0.1)',
                    border: '1px solid rgba(255, 193, 7, 0.3)',
                    borderRadius: '0.5rem',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)'
                }}>
                    ⚠️ Esta acción eliminará todas tus preferencias de suscripción y no podrás deshacerla.
                </p>
            </div>
        </div>
    );
};

export default Unsubscribe;
