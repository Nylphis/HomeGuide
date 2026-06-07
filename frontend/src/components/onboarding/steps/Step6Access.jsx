import { useState, useEffect } from "react";
import api from '../../../api/axios.js';
import Input from '../../ui/Input.jsx';
import PhotoUpload from "../../ui/PhotoUpload.jsx";

const ACCESS_TYPES = [
    {value: 'DOOR',     label: 'By a key',      icon: '🔑'},
    {value: 'GATE',     label: 'Intercom',      icon: '🔔'},
    {value: 'LOCKER',   label: 'Smart lock',    icon: '📱'},
    {value: 'KEYPAD',   label: 'Code keypad',   icon: '🔢'},
    {value: 'LOCKBOX',  label: 'Key lockbox',   icon: '📦'},
    {value: 'OTHER',    label: 'Other',         icon: '⚙️'},
];

function AccessCard ({type, isSelected, onToggle}) {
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

function AccessPointCard ({point, index, sectionId, onUpdate, onDelete}) {
    const [descEn, setDescEn] = useState(point.descEn || '');

    useEffect(() => {
        setDescEn(point.descEn || '');
    }, [point.id]);

    return (
        <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
        }}>
            <div style={{
                width: 26,
                height: 26,
                borderRadius: '50%',
                background: 'var(--accent)',
                opacity: 0.68,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontSize: 13,
                color: '#FFF',
                flexShrink: 0,
                marginTop: 8,
            }}>
                {index + 1}
            </div>
            <textarea
                value={descEn}
                onChange={e => setDescEn(e.target.value)}
                onBlur={e => onUpdate(sectionId, point.id, 'descEn', e.target.value)}
                placeholder="Describe how guests access your home..."
                rows={2}
                style={{
                    flex: 1,
                    padding: '10px 13px',
                    fontFamily: 'var(--font-body)',
                    fontSize: 13,
                    color: 'var(--text)',
                    background: 'var(--surface)',
                    border: '1.5px solid var(--n200)',
                    borderRadius: 'var(--radius)',
                    outline: 'none',
                    resize: 'vertical',
                }}
            />
            <button
                type="button"
                onClick={() => onDelete(sectionId, point.id)}
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--n400)',
                    cursor: 'pointer',
                    fontSize: 18,
                    lineHeight: 1,
                    marginTop: 6,
                }}
            >
                ×
            </button>
        </div>
    );
}

function Step6Access ({data, onSave, saving}) {
    const [sections, setSections] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSections = async () => {
            try {
               const res = await api.get('/sections?category=ACCESS');
               setSections(res.data.sections);
            }

            catch (error) {
                console.error('Erreur chargement sections ACCESS', error);
            }

            finally {
                setLoading(false);
            }
        };
        fetchSections();
    }, []);

    // Vérifie si un type d'accès est déjà sélectionné
    const isSelected = (type) => sections.some(s => s.roomType === type);

    // Toggle (crée ou supprime la section ACCESS correspondante)
    const handleToggle = async (type) => {
        const existing = sections.find(s => s.roomType === type);

        try {
            if (existing) {
                await api.delete(`/sections/${existing.id}`);
                setSections(prev => prev.filter(s => s.id !== existing.id));
            }

            else {
                const res = await api.post('/sections', {
                    category: 'ACCESS',
                    roomType: type,
                    titleEn: ACCESS_TYPES.find(t => t.value === type).label,
                    titleFr: ACCESS_TYPES.find(t => t.value === type).label,
                    rank: sections.length +1,
                });
                setSections(prev => [...prev, {...res.data.section, contents: []}]);
            }
        }

        catch (error) {
            console.error('Erreur toggle access', error);
        }
    };

    // Ajoute un point à une section ACCESS
    const handleAddPoint = async (sectionId) => {
        try {
            const res = await api.post(`/sections/${sectionId}/content`, {
                titleEn: 'New point',
                titleFr: 'Nouveau point',
                order: sections.find(s => s.id === sectionId)?.contents?.length || 0,
            });
            setSections(prev => prev.map(s => s.id === sectionId
                ? {...s, contents: [...(s.contents || []), res.data.content]}
                : s
            ));
        }

        catch (error) {
            console.error('Erreur ajout point', error);
        }
    };

    // Met à jour un point au blur
    const handleUpdatePoint = async (sectionId, pointId, field, value) => {
        try {
            const res = await api.put(`/sections/${sectionId}/content/${pointId}`, {[field]: value});
            setSections(prev => prev.map(s => s.id === sectionId 
                ? {...s, contents: s.contents.map(c => c.id === pointId ? res.data.content : c)}
                : s
            ));
        }

        catch (error) {
            console.error('Erreur mise à jour point', error);
        }
    };

    // Supprime un point
    const handleDeletePoint = async (sectionId, pointId) => {
        try {
            await api.delete(`/sections/${sectionId}/content/${pointId}`);
            setSections(prev => prev.map(s => s.id === sectionId 
                ? {...s, contents: s.contents.filter(c => c.id !== pointId)}
                : s
            ));
        }

        catch (error) {
            console.error('Erreur suppression point', error);
        }
    };

    // Submit
    const handleSubmit = (e) => {
        e.preventDefault();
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
                        ACCESS
                    </h1>
                    <span style={{
                        marginLeft: 16,
                        fontSize: 14,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                        verticalAlign: 'middle',
                    }}>
                        Step 6 of 7
                    </span>
                    <p style={{
                        marginTop: 8,
                        fontSize: 15,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                    }}>
                        How do guests access your home?
                    </p>
                </div>

                {/* Types d'accès */}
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
                        {ACCESS_TYPES.map(type => (
                            <AccessCard
                                key={type.value}
                                type={type}
                                isSelected={isSelected(type.value)}
                                onToggle={handleToggle}
                            />
                        ))}
                    </div>
                )}

                {/* Sections ACCESS sélectionnées + leurs points */}
                {sections.map(section => (
                    <div key={section.id} style={{
                        border: '1px solid var(--n200)',
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                    }}>
                        {/* Header section */}
                        <div style={{
                            padding: '12px 16px',
                            background: 'var(--accent-light)',
                            borderBottom: '1px solid var(--n200)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                        }}>
                            <span style={{ fontSize: 18 }}>
                                {ACCESS_TYPES.find(t => t.value === section.roomType)?.icon}
                            </span>
                            <span style={{
                                fontFamily: 'var(--font-body)',
                                fontSize: 13,
                                fontWeight: 700,
                                color: 'var(--text)',
                            }}>
                                {ACCESS_TYPES.find(t => t.value === section.roomType)?.label}
                            </span>
                        </div>

                        {/* Photo de la méthode d'accès */}
                        <div style={{ marginBottom: 12 }}>
                            <PhotoUpload
                                photoUrl={section.photoUrl || ''}
                                onUpload={async (url) => {
                                    try {
                                        await api.put(`/sections/${section.id}`, { photoUrl: url });
                                        setSections(prev => prev.map(s =>
                                            s.id === section.id ? { ...s, photoUrl: url } : s
                                        ));
                                    }
                                    catch (error) {
                                        console.error('Erreur autosave photoUrl access', error);
                                    }
                                }}
                            />
                        </div>

                        {/* Points */}
                        <div style={{
                            padding: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 10,
                        }}>
                            {(section.contents || []).map((point, i) => (
                                <AccessPointCard
                                    key={point.id}
                                    point={point}
                                    index={i}
                                    sectionId={section.id}
                                    onUpdate={handleUpdatePoint}
                                    onDelete={handleDeletePoint}
                                />
                            ))}
                            <button
                                type="button"
                                onClick={() => handleAddPoint(section.id)}
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    background: 'transparent',
                                    border: '1.5px dashed var(--accent)',
                                    borderRadius: 'var(--radius-lg)',
                                    color: 'var(--accent)',
                                    fontFamily: 'var(--font-body)',
                                    fontSize: 12,
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                }}
                            >
                                + Add a point
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </form>
    );
}

export default Step6Access;
