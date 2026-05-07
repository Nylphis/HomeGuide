import { useState, useEffect } from "react";
import api from '../../../api/axios.js';

const ENVIRONMENTS = [
    {value: 'CAMPAIGN', label: 'Countryside',          icon: '🏡'},
    {value: 'MOUNTAIN', label: 'Mountain',          icon: '⛰️'},
    {value: 'SEASIDE',  label: 'Seaside',           icon: '🌊'},
    {value: 'LAKE',     label: 'Lake',              icon: '🚤'},
    {value: 'CITY',     label: 'City',              icon: '🏢'},
    {value: 'VILLAGE',  label: 'Village',           icon: '🏘️'},
    {value: 'ISOLATED', label: 'Isolated location', icon: '🏝️'},
    {value: 'ISLAND',   label: 'Island',            icon: '🏝️'},
];

function EnvironmentCard({env, isSelected, onToggle}) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onClick={() => onToggle(env.value)}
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
            <span style={{ fontSize: 22 }}>{env.icon}</span>
            {env.label}
        </div>
    );
}

function Step3Environment({data, onSave, saving}) {
    const [environments, setEnvironments] = useState([]);

    // Préremplissage si la propriété existe déjà
    useEffect(() => {
        if (data?.environments) {
            setEnvironments(data.environments);
        }
    }, [data?.id]);

    // Toggle d'un environment (ajoute ou retire la sélection)
    const handleToggle = (value) => {
        setEnvironments(prev => prev.includes(value) ? prev.filter(e => e !== value) : [...prev, value]);
    };

    // Submit
    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({environments});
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
                        ENVIRONMENT
                    </h1>
                    <span style={{
                        marginLeft: 16,
                        fontSize: 14,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                        verticalAlign: 'middle',
                    }}>
                        Step 3 of 7
                    </span>
                    <p style={{
                        marginTop: 8,
                        fontSize: 15,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                    }}>
                        What environment is your home in?
                    </p>
                </div>

                {/* Cartes des environnements */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 14,
                }}>
                    {ENVIRONMENTS.map(env => (
                        <EnvironmentCard
                            key={env.value}
                            env={env}
                            isSelected={environments.includes(env.value)}
                            onToggle={handleToggle}
                        />
                    ))}
                </div>
            </div>
        </form>
    );
}

export default Step3Environment;