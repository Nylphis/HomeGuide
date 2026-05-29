import { useState, useEffect } from "react";
import api from '../../../api/axios.js';
import Input from '../../ui/Input.jsx';

const CONVENIENCE_TYPES = [
    {value: 'PARKING',          label: 'Private parking',   icon: '🅿️'},
    {value: 'ELEVATOR',         label: 'Private elevator',  icon: '🛗'},
    {value: 'CLEANING',         label: 'House maid',        icon: '🧹'},
    {value: 'POOL',             label: 'Pool',              icon: '🏊'},
    {value: 'BIKE',             label: 'Bike',              icon: '🚲'},
    {value: 'WIFI',             label: 'WiFi',              icon: '📶'},
    {value: 'BBQ',              label: 'BBQ',               icon: '🔥'},
    {value: 'WASHING_MACHINE',  label: 'Washing machine',   icon: '🫧'},
    {value: 'DRYER',            label: 'Dryer',             icon: '♨️'},
    {value: 'DISHWASHER',       label: 'Dishwasher',        icon: '🍽️'},
];

function ConvenienceCard({type, isSelected, onToggle}) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onClick={() => onToggle(type.value)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                height: 52,
                padding: '0 22px',
                borderRadius: 'var(--radius-lg)',
                border: `1px solid ${isSelected ? 'var(--accent)' : 'var(--n200)'}`,
                background: isSelected ? 'var(--accent-light)' : hovered ? 'var(--accent-light)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 15,
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                transition: 'all 0.15s',
                userSelect: 'none',
                opacity: hovered && !isSelected ? 0.75 : 1,
            }}
        >
            <span style={{ fontSize: 22 }}>{type.icon}</span>
            {type.label}
        </div>
    );
}

function Step5Convenience({data, onSave, saving}) {
    // Liste des conveniences existantes (depuis l'api)
    const [conveniences, setConveniences] = useState([]);

    // Conveniences custom (OTHER)
    const [customForms, setCustomForms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [wifiPassword, setWifiPassword] = useState(data?.wifiPassword || '');

    useEffect(() => {
        const fetchConvenience = async () => {
            try {
                const res = await api.get('/conveniences');
                setConveniences(res.data.conveniences);
            }

            catch (error) {
                console.error('Erreur chargement conveniences', error);
            }

            finally {
                setLoading(false);
            }
        };
        fetchConvenience();
    }, []);

    // Vérifie si un type prédéfini est déjà sélectionné
    const isSelected = (type) => conveniences.some(c => c.type === type);

    // Toggle d'un type prédéfini (POST si absent, DELETE si présent)
    const handleToggle = async (type) => {
        const existing = conveniences.find(c => c.type === type);

        try {
            if (existing) {
                await api.delete(`/conveniences/${existing.id}`);
                setConveniences(prev => prev.filter(c => c.id !== existing.id));
            }

            else {
                const res = await api.post('/conveniences', {type, available: true});
                setConveniences(prev => [...prev, res.data.convenience]);
            }
        }

        catch (error) {
            console.error('Erreur toggle convenience', error);
        }
    };

    // Ajoute un formulaire custom vide
    const handleAddCustom = () => {
        setCustomForms(prev => [...prev, {customLabel: '', note: ''}]);
    };

    // Met à jour un champs d'un formulaire custom
    const handleCustomChange = (index, field, value) => {
        setCustomForms(prev => prev.map((f, i) => i === index ? {...f, [field]: value} : f));
    };

    // Supprime un formulaire custom non encore sauvegardé
    const handleRemoveCustomForm = (index) => {
        setCustomForms(prev => prev.filter((_, i) => i !== index));
    };

    // Supprime une convenience OTHER déjà sauvegardée
    const handleDeleteOther = async (id) => {
        try {
            await api.delete(`/conveniences/${id}`);
            setConveniences(prev => prev.filter(c => c.id !== id));
        }

        catch (error) {
            console.error('Erreur suppression convenience OTHER', error);
        }
    };

    // Autosave du mot de passe WiFi
    const handleWifiPasswordBlur = async () => {
        try {
            await api.put('/property', {wifiPassword});
        }
        catch (error) {
            console.error('Erreur autosave wifiPassword', error);
        }
    };

    // Submit (sauvegarde les formulaires custom puis passe à l'étape suivante)
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            for (const form of customForms) {
                if (form.customLabel.trim()) {
                    await api.post('/conveniences', {
                        type: 'OTHER',
                        available: true,
                        customLabel: form.customLabel.trim(),
                        note: form.note.trim() || null,
                    });
                }
            }
        }

        catch (error) {
            console.error('Erreur sauvegarde conveniences custom', error);
        }

        onSave({});
    };

    return (
        <form
            id="onboarding-step-form"
            onSubmit={handleSubmit}
            style={{
                height: '100%',
                overflowY: 'auto',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
                padding: '40px 36px',
            }}
        >
            <div style={{
                background: 'var(--surface)',
                borderRadius: 'var(--radius-lg)',
                padding: '36px 40px',
                width: '100%',
                maxWidth: 820,
                display: 'flex',
                flexDirection: 'column',
                gap: 28,
                boxShadow: 'var(--shadow)',
            }}>
                {/* En-tête */}
                <div>
                    <h1 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 26,
                        fontWeight: 700,
                        color: 'var(--text)',
                        display: 'inline',
                    }}>
                        CONVENIENCES
                    </h1>
                    <span style={{
                        marginLeft: 16,
                        fontSize: 14,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                        verticalAlign: 'middle',
                    }}>
                        Step 5 of 7
                    </span>
                    <p style={{
                        marginTop: 8,
                        fontSize: 15,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                    }}>
                        What conveniences do you have?
                    </p>
                </div>

                {/* Types prédéfinis */}
                {loading ? (
                    <div style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 13,
                        color: 'var(--muted)',
                    }}>
                        Loading...
                    </div>
                ) : (
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 16,
                    }}>
                        {CONVENIENCE_TYPES.map(type => (
                            <ConvenienceCard
                                key={type.value}
                                type={type}
                                isSelected={isSelected(type.value)}
                                onToggle={handleToggle}
                            />
                        ))}
                    </div>
                )}

                {/* Champ mot de passe WiFi si WIFI est sélectionné */}
                {isSelected('WIFI') && (
                    <div>
                        <Input
                            label="WiFi password"
                            placeholder="e.g. MyPassword123"
                            value={wifiPassword}
                            onChange={setWifiPassword}
                            onBlur={handleWifiPasswordBlur}
                        />
                    </div>
                )}

                {/* Conveniences OTHER déjà sauvegardées */}
                {conveniences.filter(c => c.type === 'OTHER').map(c => (
                    <div key={c.id} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--accent)',
                        background: 'var(--accent-light)',
                    }}>
                        <div>
                            <div style={{
                                fontFamily: 'var(--font-body)',
                                fontSize: 13,
                                fontWeight: 700,
                                color: 'var(--text)',
                            }}>
                                {c.customLabel || 'Custom'}
                            </div>
                            {c.note && (
                                <div style={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: 11,
                                    color: 'var(--muted)',
                                    marginTop: 2,
                                }}>
                                    {c.note}
                                </div>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() => handleDeleteOther(c.id)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--n400)',
                                cursor: 'pointer',
                                fontSize: 18,
                                lineHeight: 1,
                            }}
                        >
                            x
                        </button>
                    </div>
                ))}

                {/* Formulaires custom en cours de création */}
                {customForms.map((form, index) => (
                    <div key={index} style={{
                        padding: '16px',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--n200)',
                        background: 'var(--surface-alt)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 8,
                        }}>
                            <span style={{
                                fontFamily: 'var(--font-body)',
                                fontSize: 10,
                                fontWeight: 700,
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                color: 'var(--muted)',
                            }}>
                                Custom convenience
                            </span>
                            <button
                                type="button"
                                onClick={() => handleRemoveCustomForm(index)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--n400)',
                                    cursor: 'pointer',
                                    fontSize: 18,
                                    lineHeight: 1,
                                }}
                            >
                                ×
                            </button>
                        </div>
                        <Input
                            label="Label"
                            placeholder="e.g. Sauna, Jacuzzi..."
                            value={form.customLabel}
                            onChange={v => handleCustomChange(index, 'customLabel', v)}
                        />
                        <Input
                            label="Note (optional)"
                            placeholder="Additional details..."
                            value={form.note}
                            onChange={v => handleCustomChange(index, 'note', v)}
                            multiline
                        />
                    </div>
                ))}

                {/* Bouton ajouter custom */}
                <button
                    type="button"
                    onClick={handleAddCustom}
                    style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 12,
                        fontWeight: 700,
                        color: 'var(--accent)',
                        background: 'transparent',
                        border: '1.5px dashed var(--accent)',
                        borderRadius: 'var(--radius-lg)',
                        padding: '10px 16px',
                        cursor: 'pointer',
                        width: '100%',
                    }}
                >
                    + Add a custom convenience
                </button>
            </div>
        </form>
    );
};

export default Step5Convenience;