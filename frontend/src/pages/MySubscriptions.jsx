import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TableClient, AzureSASCredential } from '@azure/data-tables';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';

const MySubscriptions = () => {
    const navigate = useNavigate();
    const { toast, showToast, hideToast } = useToast();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [subscriptions, setSubscriptions] = useState(null);
    const [searched, setSearched] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSubscriptions(null);
        setSearched(false);

        try {
            const sasUrl = import.meta.env.VITE_AZURE_TABLE_SAS_URL;
            if (!sasUrl) {
                throw new Error("La configuración de acceso a la tabla no está disponible.");
            }

            // Crear cliente de tabla usando la URL SAS
            const tableClient = new TableClient(sasUrl);

            // Consultar por PartitionKey (asumiendo que el email es la PartitionKey)
            // O filtrar por email si es un campo
            // Intentamos obtener la entidad directamente si el email es RowKey y PartitionKey es fijo, 
            // o hacemos una query.
            // Asumiremos query por PartitionKey == Email para ser más flexibles

            console.log(`Consultando suscripciones para: ${email}`);

            const entities = tableClient.listEntities({
                queryOptions: { filter: `PartitionKey eq '${email}'` }
            });

            let foundData = null;

            for await (const entity of entities) {
                console.log("Entidad encontrada:", entity);
                // Asumimos que la configuración está en un campo 'config' o dispersa en la entidad
                // Si viene como string JSON en 'config', lo parseamos
                if (entity.config) {
                    try {
                        foundData = typeof entity.config === 'string' ? JSON.parse(entity.config) : entity.config;
                    } catch (e) {
                        console.warn("Error parseando config:", e);
                        foundData = entity;
                    }
                } else {
                    foundData = entity;
                }
                break; // Tomamos el primero
            }

            if (foundData) {
                setSubscriptions(foundData);
                setSearched(true);
            } else {
                // Si no encontramos por PartitionKey, intentamos RowKey (por si acaso)
                const entitiesRow = tableClient.listEntities({
                    queryOptions: { filter: `RowKey eq '${email}'` }
                });

                for await (const entity of entitiesRow) {
                    if (entity.config) {
                        try {
                            foundData = typeof entity.config === 'string' ? JSON.parse(entity.config) : entity.config;
                        } catch (e) {
                            foundData = entity;
                        }
                    } else {
                        foundData = entity;
                    }
                    break;
                }

                if (foundData) {
                    setSubscriptions(foundData);
                    setSearched(true);
                } else {
                    console.log("No se encontraron datos.");
                    setSearched(true); // Marcamos como buscado pero sin resultados
                }
            }

        } catch (error) {
            console.error("Error consultando Azure Table Storage:", error);
            showToast("Error al consultar las suscripciones. Verifica la consola para más detalles.", "error");
        } finally {
            setLoading(false);
        }
    };

    const renderList = (items, emptyMsg) => {
        if (!items || items.length === 0) return <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>{emptyMsg}</p>;

        // Normalizar items (pueden venir como strings o objetos)
        const normalizedItems = items.map(item => {
            if (typeof item === 'string') return item;
            return item.name || item.nombrePolen || item.nombreCompuesto || JSON.stringify(item);
        });

        return (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {normalizedItems.map((item, idx) => (
                    <span key={idx} style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '1rem',
                        fontSize: '0.9rem'
                    }}>
                        {item}
                    </span>
                ))}
            </div>
        );
    };

    return (
        <div className="container" style={{ paddingTop: '2rem' }}>
            {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}

            <div className="glass-card animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Mis Suscripciones</h2>

                <form onSubmit={handleSubmit} style={{ marginBottom: '3rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                        <div style={{ flex: 1 }}>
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
                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={!email || loading || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
                            style={{ marginBottom: '2px' }}
                        >
                            {loading ? 'Consultando...' : 'Ver Suscripciones'}
                        </button>
                    </div>
                </form>

                {searched && subscriptions && (
                    <div className="animate-fade-in">
                        <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>
                            Suscripciones Activas para <span style={{ color: 'var(--accent-primary)' }}>{email}</span>
                        </h3>

                        <div style={{ display: 'grid', gap: '2rem' }}>
                            {/* Municipios */}
                            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: '1rem' }}>
                                <h4 style={{ marginBottom: '1rem', color: '#60a5fa' }}>📍 Zonas / Municipios</h4>
                                {renderList(subscriptions.zones || subscriptions.municipios, "No tienes zonas configuradas.")}
                            </div>

                            {/* Polen */}
                            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: '1rem' }}>
                                <h4 style={{ marginBottom: '1rem', color: '#fbbf24' }}>🌸 Alergias (Polen)</h4>
                                {renderList(subscriptions.polen || subscriptions.polenes, "No tienes alertas de polen configuradas.")}
                            </div>

                            {/* Aire */}
                            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: '1rem' }}>
                                <h4 style={{ marginBottom: '1rem', color: '#4ade80' }}>💨 Calidad del Aire</h4>
                                {renderList(subscriptions.compuestoAire || subscriptions.airCompounds, "No tienes alertas de calidad del aire configuradas.")}
                            </div>
                        </div>

                        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                            <button className="btn-secondary" onClick={() => navigate('/')}>
                                Volver al Inicio
                            </button>
                        </div>
                    </div>
                )}

                {searched && !subscriptions && (
                    <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
                        No se encontraron datos para este correo.
                    </div>
                )}
            </div>
        </div>
    );
};

export default MySubscriptions;
