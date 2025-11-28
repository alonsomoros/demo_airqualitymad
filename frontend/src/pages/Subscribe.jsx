import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MUNICIPIOS, POLLEN_TYPES, AIR_COMPOUNDS } from '../data/constants';
import { sendSubscriptionConfirmation, sendTestAlertEmail } from '../services/emailService';

// Paleta de colores "Tipo Pokemon" (Vibrantes pero legibles en dark mode)
const TYPE_COLORS = [
    '#f87171', '#fb923c', '#fbbf24', '#a3e635', '#4ade80', '#2dd4bf',
    '#22d3ee', '#60a5fa', '#818cf8', '#a78bfa', '#c084fc', '#e879f9',
    '#f472b6', '#fb7185', '#94a3b8', '#a8a29e'
];

const getColorForString = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return TYPE_COLORS[Math.abs(hash) % TYPE_COLORS.length];
};

import Modal from '../components/Modal';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';

const Subscribe = () => {
    const navigate = useNavigate();
    const { toast, showToast, hideToast } = useToast();
    const [step, setStep] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [showPrivacyModal, setShowPrivacyModal] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        municipios: [],
        polenes: [],
        airCompounds: []
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, email: e.target.value });
    };

    const toggleMunicipio = (municipio) => {
        const isSelected = formData.municipios.some(m => m.name === municipio.name);
        const newList = isSelected
            ? formData.municipios.filter(m => m.name !== municipio.name)
            : [...formData.municipios, { name: municipio.name, zone: municipio.zone }];
        setFormData({ ...formData, municipios: newList });
    };

    const toggleSelection = (field, item) => {
        const currentList = formData[field];
        const newList = currentList.includes(item)
            ? currentList.filter(i => i !== item)
            : [...currentList, item];
        setFormData({ ...formData, [field]: newList });
    };

    const filteredMunicipios = useMemo(() => {
        return MUNICIPIOS.filter(m =>
            m.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    const nextStep = () => {
        if (step === 1) {
            setShowPrivacyModal(true);
        } else {
            if (step === 2) {
                setSearchTerm(''); // Limpiar búsqueda al salir del paso de municipios
            }
            setStep(step + 1);
        }
    };

    const handlePrivacyAccept = () => {
        setShowPrivacyModal(false);
        setStep(step + 1);
    };

    const prevStep = () => {
        setSearchTerm(''); // Limpiar búsqueda al cambiar de paso
        setStep(step - 1);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            email: formData.email,
            accion: "guardar",
            config: {
                polen: formData.polenes.map(p => ({ nombrePolen: p })),
                compuestoAire: formData.airCompounds.map(c => ({ nombreCompuesto: c })),
                zones: formData.municipios
            }
        };

        console.log("Datos enviados al Backend:", payload);

        try {
            const response = await fetch(import.meta.env.VITE_AZURE_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                // Enviar correo de confirmación
                await sendSubscriptionConfirmation(formData.email, formData);
                // Ir al paso 5 en lugar de navegar
                setStep(5);
            } else {
                const errorText = await response.text();
                console.error("Error del servidor:", errorText);
                showToast("Hubo un error al procesar tu suscripción. Por favor, inténtalo de nuevo.", "error");
            }
        } catch (error) {
            console.error("Error de red:", error);
            showToast("No se pudo conectar con el servidor. Verifica tu conexión e inténtalo de nuevo.", "error");
        }
    };

    const renderOption = (item, isSelected, onClick) => {
        const color = getColorForString(item);
        return (
            <div key={item} onClick={onClick} style={{
                padding: '0.5rem 0.75rem', borderRadius: '1rem', cursor: 'pointer',
                background: isSelected ? color : 'rgba(255, 255, 255, 0.05)',
                border: `1px solid ${isSelected ? color : 'rgba(255, 255, 255, 0.1)'}`,
                color: isSelected ? '#0f172a' : 'var(--text-primary)',
                fontWeight: isSelected ? '600' : 'normal', fontSize: '0.9rem',
                transition: 'all 0.2s', display: 'flex', alignItems: 'center',
                justifyContent: 'center', textAlign: 'center',
                boxShadow: isSelected ? `0 0 10px ${color}40` : 'none'
            }}>
                {item}
            </div>
        );
    };

    return (
        <div className="container" style={{ paddingTop: '2rem' }}>
            <Modal
                isOpen={showPrivacyModal}
                onClose={() => setShowPrivacyModal(false)}
                onConfirm={handlePrivacyAccept}
                title="Privacidad de Datos"
                confirmText="Aceptar y Continuar"
            >
                <p>
                    Para continuar con el proceso de suscripción, necesitamos tu consentimiento para tratar tus datos personales (correo electrónico y preferencias de zona).
                </p>
                <ul style={{ margin: '1rem 0', paddingLeft: '1.5rem' }}>
                    <li>Tus datos solo se usarán para enviarte las alertas solicitadas.</li>
                    <li>No compartiremos tu información con terceros.</li>
                    <li>Puedes darte de baja en cualquier momento.</li>
                </ul>
                <p style={{ fontSize: '0.9rem' }}>
                    Al hacer clic en "Aceptar", confirmas que has leído y aceptas nuestra política de privacidad.
                </p>
            </Modal>

            {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}

            <div className="glass-card animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Configura tus Alertas</h2>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                    {[1, 2, 3, 4, 5].map(s => (
                        <div key={s} style={{
                            width: '10px', height: '10px', borderRadius: '50%',
                            background: step >= s ? 'var(--accent-primary)' : 'var(--glass-border)',
                            transition: 'background 0.3s'
                        }} />
                    ))}
                </div>

                <form onSubmit={handleSubmit}>
                    {step === 1 && (
                        <div className="animate-fade-in">
                            <h3>Paso 1: Tu Correo</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Donde recibirás las alertas diarias.</p>
                            <input type="email" placeholder="ejemplo@correo.com" value={formData.email}
                                onChange={handleInputChange} required autoFocus />
                            <div style={{ textAlign: 'right', marginTop: '1rem' }}>
                                <button type="button" className="btn-primary" onClick={nextStep}
                                    disabled={!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)}>
                                    Siguiente
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-fade-in">
                            <h3>Paso 2: Municipios</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Selecciona las zonas.</p>
                            <input type="text" placeholder="Buscar municipio..." value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)} style={{ marginBottom: '1rem' }} />
                            <div style={{
                                display: 'flex', flexWrap: 'wrap', gap: '0.5rem', maxHeight: '400px',
                                overflowY: 'auto', paddingRight: '0.5rem'
                            }}>
                                {filteredMunicipios.map(m => {
                                    const isSelected = formData.municipios.some(sel => sel.name === m.name);
                                    return renderOption(m.name, isSelected, () => toggleMunicipio(m));
                                })}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                                <button type="button" className="btn-secondary" onClick={prevStep}>Atrás</button>
                                <button type="button" className="btn-primary" onClick={nextStep} disabled={formData.municipios.length === 0}>
                                    Siguiente
                                </button>
                            </div>
                        </div>
                    )
                    }

                    {
                        step === 3 && (
                            <div className="animate-fade-in">
                                <h3>Paso 3: Tipos de Polen</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Selecciona tus alergias (opcional).</p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', maxHeight: '400px', overflowY: 'auto' }}>
                                    {POLLEN_TYPES.map(p => {
                                        const isSelected = formData.polenes.includes(p);
                                        return renderOption(p, isSelected, () => toggleSelection('polenes', p));
                                    })}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                                    <button type="button" className="btn-secondary" onClick={prevStep}>Atrás</button>
                                    <button type="button" className="btn-primary" onClick={nextStep}>
                                        Siguiente
                                    </button>
                                </div>
                            </div>
                        )
                    }

                    {
                        step === 4 && (
                            <div className="animate-fade-in">
                                <h3>Paso 4: Compuestos del Aire</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Selecciona los contaminantes a monitorizar (opcional).</p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', maxHeight: '400px', overflowY: 'auto' }}>
                                    {AIR_COMPOUNDS.map(c => {
                                        const isSelected = formData.airCompounds.includes(c);
                                        return renderOption(c, isSelected, () => toggleSelection('airCompounds', c));
                                    })}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                                    <button type="button" className="btn-secondary" onClick={prevStep}>Atrás</button>
                                    <button type="submit" className="btn-primary">
                                        Confirmar Suscripción
                                    </button>
                                </div>
                            </div>
                        )
                    }

                    {
                        step === 5 && (
                            <div className="animate-fade-in">
                                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                                    <h3 style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>¡Suscripción Completada!</h3>
                                    <p style={{ color: 'var(--text-secondary)' }}>
                                        Tu suscripción se ha creado exitosamente. Recibirás un correo de confirmación.
                                    </p>
                                </div>

                                <div style={{
                                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                                    border: '1px solid var(--accent-primary)',
                                    borderRadius: '12px',
                                    padding: '2rem',
                                    marginBottom: '2rem'
                                }}>
                                    <h4 style={{ marginBottom: '1rem', textAlign: 'center' }}>📧 Prueba tus Alertas</h4>
                                    <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                                        ¿Quieres ver cómo se verán las alertas que recibirás? Envía un correo de prueba basado en tus preferencias.
                                    </p>
                                    <button
                                        type="button"
                                        className="btn-primary"
                                        onClick={async () => {
                                            try {
                                                await sendTestAlertEmail(formData.email, formData);
                                                showToast('¡Correo de prueba enviado! Revisa tu bandeja de entrada.', 'success');
                                            } catch (error) {
                                                showToast('Hubo un error al enviar el correo de prueba. Inténtalo más tarde.', 'error');
                                            }
                                        }}
                                        style={{ width: '100%', padding: '1rem' }}
                                    >
                                        ✉️ Enviar Correo de Prueba
                                    </button>
                                </div>

                                <div style={{ textAlign: 'center' }}>
                                    <button
                                        type="button"
                                        className="btn-secondary"
                                        onClick={() => navigate('/')}
                                        style={{ padding: '0.8rem 2rem' }}
                                    >
                                        Volver al Inicio
                                    </button>
                                </div>
                            </div>
                        )
                    }
                </form >
            </div >
        </div >
    );
};

export default Subscribe;
