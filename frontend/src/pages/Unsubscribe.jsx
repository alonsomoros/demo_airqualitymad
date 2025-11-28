import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Unsubscribe = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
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
                alert("Tu suscripción ha sido cancelada exitosamente.");
                navigate('/');
            } else {
                const errorText = await response.text();
                console.error("Error del servidor:", errorText);
                alert("Hubo un error al cancelar tu suscripción. Por favor, inténtalo de nuevo.");
            }
        } catch (error) {
            console.error("Error de red:", error);
            alert("No se pudo conectar con el servidor. Verifica tu conexión e inténtalo de nuevo.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ paddingTop: '2rem' }}>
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
                            disabled={!email || loading}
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
