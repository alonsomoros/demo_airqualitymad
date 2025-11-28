import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MUNICIPIOS, POLLEN_TYPES, AIR_COMPOUNDS, getZoneForMunicipio } from '../data/constants';

// Paleta de colores "Tipo Pokemon" (Vibrantes pero legibles en dark mode)
const TYPE_COLORS = [
    '#f87171', // Red (Fire)
    '#fb923c', // Orange (Fighting)
    '#fbbf24', // Amber (Electric)
    '#a3e635', // Lime (Bug)
    '#4ade80', // Green (Grass)
    '#2dd4bf', // Teal (Ice)
    '#22d3ee', // Cyan (Water)
    '#60a5fa', // Blue (Flying)
    '#818cf8', // Indigo (Ghost)
    '#a78bfa', // Violet (Poison)
    '#c084fc', // Purple (Psychic)
    '#e879f9', // Fuchsia (Fairy)
    '#f472b6', // Pink (Psychic)
    '#fb7185', // Rose (Fire)
    '#94a3b8', // Slate (Steel)
    '#a8a29e', // Stone (Rock)
];

const getColorForString = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % TYPE_COLORS.length;
    return TYPE_COLORS[index];
};

const Subscribe = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({
        email: '',
        municipios: [], // Array de objetos { name, zone }
        polenes: [],
        airCompounds: []
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, email: e.target.value });
    };

    const toggleMunicipio = (municipio) => {
        const isSelected = formData.municipios.some(m => m.name === municipio.name);
        let newList;
        if (isSelected) {
            newList = formData.municipios.filter(m => m.name !== municipio.name);
        } else {
            newList = [...formData.municipios, { name: municipio.name, zone: municipio.zone }];
        }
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

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Datos enviados al Backend:", formData);
        alert("¡Suscripción realizada! Revisa la consola para ver el JSON enviado.");
        navigate('/');
    };

    const renderOption = (item, isSelected, onClick) => {
        const color = getColorForString(item);
        return (
            <div
                key={item}
                onClick={onClick}
                style={{
                    padding: '0.5rem 0.75rem',
                    borderRadius: '1rem', // Más redondeado tipo "chip"
                    cursor: 'pointer',
                    background: isSelected ? color : 'rgba(255, 255, 255, 0.05)',
                    border: `1px solid ${isSelected ? color : 'rgba(255, 255, 255, 0.1)'}`,
                    color: isSelected ? '#0f172a' : 'var(--text-primary)', // Texto oscuro si está seleccionado para contraste
                    fontWeight: isSelected ? '600' : 'normal',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    boxShadow: isSelected ? `0 0 10px ${color}40` : 'none'
                }}
            >
                {item}
            </div>
        );
    };

    return (
        <div className="container" style={{ paddingTop: '2rem' }}>
            <div className="glass-card animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Configura tus Alertas</h2>

                {/* Progress Indicator */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                    {[1, 2, 3, 4].map(s => (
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
                            <input
                                type="email"
                                placeholder="ejemplo@correo.com"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                                autoFocus
                            />
                            <div style={{ textAlign: 'right', marginTop: '1rem' }}>
                                <button type="button" className="btn-primary" onClick={nextStep} disabled={!formData.email}>
                                    Siguiente
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-fade-in">
                            <h3>Paso 2: Municipios</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Selecciona las zonas.</p>

                            <input
                                type="text"
                                placeholder="Buscar municipio..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ marginBottom: '1rem' }}
                            />

                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.5rem',
                                maxHeight: '400px',
                                overflowY: 'auto',
                                paddingRight: '0.5rem'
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
                    )}

                    {step === 3 && (
                        <div className="animate-fade-in">
                            <h3>Paso 3: Tipos de Polen</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Selecciona tus alergias.</p>
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.5rem',
                                maxHeight: '400px',
                                overflowY: 'auto'
                            }}>
                                {POLLEN_TYPES.map(p => {
                                    const isSelected = formData.polenes.includes(p);
                                    return renderOption(p, isSelected, () => toggleSelection('polenes', p));
                                })}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                                <button type="button" className="btn-secondary" onClick={prevStep}>Atrás</button>
                                <button type="button" className="btn-primary" onClick={nextStep} disabled={formData.polenes.length === 0}>
                                    Siguiente
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="animate-fade-in">
                            <h3>Paso 4: Compuestos del Aire</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Selecciona los contaminantes a monitorizar.</p>
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.5rem',
                                maxHeight: '400px',
                                overflowY: 'auto'
                            }}>
                                {AIR_COMPOUNDS.map(c => {
                                    const isSelected = formData.airCompounds.includes(c);
                                    return renderOption(c, isSelected, () => toggleSelection('airCompounds', c));
                                })}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                                <button type="button" className="btn-secondary" onClick={prevStep}>Atrás</button>
                                <button type="submit" className="btn-primary" disabled={formData.airCompounds.length === 0}>
                                    Confirmar Suscripción
                                </button>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default Subscribe;
