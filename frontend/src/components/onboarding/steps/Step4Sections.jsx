import { useState, useEffect } from "react";
import api from '../../../api/axios.js';
import Button from '../../ui/Button.jsx';
import Input from '../../ui/Input.jsx';
import Toggle from '../../ui/Toggle.jsx';
import PhotoUpload from "../../ui/PhotoUpload.jsx";

const ROOM_TYPES = [
    { value: 'KITCHEN',  label: '🍳 Kitchen' },
    { value: 'BEDROOM',  label: '🛏️ Bedroom' },
    { value: 'BATHROOM', label: '🚿 Bathroom' },
    { value: 'LIVING',   label: '🛋️ Living' },
    { value: 'GARDEN',   label: '🌿 Garden' },
    { value: 'POOL',     label: '🏊 Pool' },
    { value: 'OTHER',    label: '⚙️ Other' },
];

function PointCard({ point, index, sectionId, onUpdate, onDelete }) {
    // État local pour chaque champs, initialisé à partir des données du backend
    const [titleEn, setTitleEn] = useState(point.titleEn || '');
    const [titleFr, setTitleFr] = useState(point.titleFr || '');
    const [descEn, setDescEn]   = useState(point.descEn || '');
    const [descFr, setDescFr]   = useState(point.descFr || '');

    // Sync si le point change depuis le parent
    useEffect(() => {
        setTitleEn(point.titleEn || '');
        setTitleFr(point.titleFr || '');
        setDescEn(point.descEn || '');
        setDescFr(point.descFr || '');
    }, [point.id]);

    const handleBlur = (field, value) => {
        onUpdate(point.id, field, value);
    };

    const handlePriorityChange = (value) => {
        onUpdate(point.id, 'isPriority', value);
    };

    return (
        <div style={{
            border: `1px solid ${point.isPriority ? 'var(--accent)' : 'var(--n200)'}`,
            borderLeft: `3px solid ${point.isPriority ? 'var(--accent)' : 'var(--n200)'}`,
            borderRadius: 'var(--radius-lg)',
            padding: '18px 20px',
            background: 'var(--surface)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            maxWidth: 860,
        }}>
            {/* En-tête du point */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}>
                <div style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    opacity: 0.68,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    fontSize: 16,
                    color: '#FFF',
                    flexShrink: 0,
                }}>
                    {index + 1}
                </div>
                <button
                    type="button"
                    onClick={() => {
                        if (window.confirm(`Supprimer ce point ?`)) {
                            onDelete(point.id);
                        }
                    }}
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

            {/* Champs titre */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
            }}>
                <div>
                    <div style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                        marginBottom: 5,
                    }}>
                        Point name (EN)
                    </div>
                    <input
                        value={titleEn}
                        onChange={e => setTitleEn(e.target.value)}
                        onBlur={e => handleBlur('titleEn', e.target.value)}
                        placeholder="ex: Pool cover key"
                        style={{
                            width: '100%',
                            padding: '10px 13px',
                            fontFamily: 'var(--font-body)',
                            fontSize: 13,
                            color: 'var(--text)',
                            background: 'var(--surface)',
                            border: '1.5px solid var(--n200)',
                            borderRadius: 'var(--radius)',
                            outline: 'none',
                        }}
                    />
                </div>
                <div>
                    <div style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                        marginBottom: 5,
                    }}>
                        Nom du point (FR)
                    </div>
                    <input
                        value={titleFr}
                        onChange={e => setTitleFr(e.target.value)}
                        onBlur={e => handleBlur('titleFr', e.target.value)}
                        placeholder="ex: Clé de la piscine"
                        style={{
                            width: '100%',
                            padding: '10px 13px',
                            fontFamily: 'var(--font-body)',
                            fontSize: 13,
                            color: 'var(--text)',
                            background: 'var(--surface)',
                            border: '1.5px solid var(--n200)',
                            borderRadius: 'var(--radius)',
                            outline: 'none',
                        }}
                    />
                </div>
            </div>

            {/* Champs description */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
            }}>
                <div>
                    <div style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                        marginBottom: 5,
                    }}>
                        Description (EN)
                    </div>
                    <textarea
                        value={descEn}
                        onChange={e => setDescEn(e.target.value)}
                        onBlur={e => handleBlur('descEn', e.target.value)}
                        placeholder="Details for your guest…"
                        rows={3}
                        style={{
                            width: '100%',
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
                </div>
                <div>
                    <div style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                        marginBottom: 5,
                    }}>
                        Desciption (FR)
                    </div>
                    <textarea
                        value={descFr}
                        onChange={e => setDescFr(e.target.value)}
                        onBlur={e => handleBlur('descFr', e.target.value)}
                        placeholder="Détails pour votre invité…"
                        rows={3}
                        style={{
                            width: '100%',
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
                </div>
            </div>

            {/* Toggle priorité */}
            <Toggle
                label="Prioritaire — les invités doivent lire ceci avant de débloquer le WiFi"
                checked={point.isPriority}
                onChange={handlePriorityChange}
            />
        </div>
    );
}

function SectionSidebar({ sections, selectedId, onSelect, onAdd, onDelete }) {
    return (
        <div style={{
            width: 280,
            flexShrink: 0,
            background: 'var(--surface)',
            borderRight: '1px solid var(--n100)',
            display: 'flex',
            flexDirection: 'column',
            padding: '24px 16px',
            gap: 10,
            overflowY: 'auto',
        }}>
            <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                marginBottom: 4,
            }}>
                Sections
            </div>

            {sections.map(section => {
                const isActive = section.id === selectedId;
                const pointCount = section.contents?.lenght || 0;
                const isDone = pointCount > 0;

                return (
                    <div
                        key={section.id}
                        onClick={() => onSelect(section.id)}
                        style={{
                            width: '100%',
                            minHeight: 43,
                            borderRadius: 'var(--radius-lg)',
                            border: `1px solid ${isActive ? 'var(--accent)' : 'var(--n200)'}`,
                            background: isActive ? 'var(--accent-light)' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0 12px',
                            gap: 8,
                            cursor: 'pointer',
                            transition: 'all 0.15s',
                        }}
                    >
                        <span style={{fontSize: 16}}>
                            {ROOM_TYPES.find(r => r.value === section.roomType)?.label.split(' ')[0] || '📦'}
                        </span>
                        <span style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 13,
                            color: isActive ? 'var(--accent)' : 'var(--text)',
                            fontWeight: isActive ? 700 : 400,
                            flex: 1,
                        }}>
                            {section.titleEn}
                        </span>
                        <span style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 10,
                            color: isDone ? 'var(--success)' : 'var(--muted)',
                            flexShrink: 0,
                        }}>
                            {pointCount} pt{pointCount !== 1 ? 's' : ''} {isDone ? '✓' : ''}
                        </span>
                        {/* Bouton supprimer, visible quand on passe dessus */}
                        <button
                            type="button"
                            onClick={e => {
                                e.stopPropagation();
                                if (window.confirm(`Supprimer "${section.titleEn}" ?`)) {
                                    onDelete(section.id);
                                }
                            }}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--n400)',
                                cursor: 'pointer',
                                fontSize: 14,
                                padding: '0 2px',
                                flexShrink: 0,
                            }}
                        >
                            x
                        </button>
                    </div>
                );
            })}

            <button
                type="button"
                onClick={onAdd}
                style={{
                    width: '100%',
                    height: 43,
                    borderRadius: 'var(--radius-lg)',
                    border: '1.5px dashed var(--accent)',
                    background: 'transparent',
                    color: 'var(--accent)',
                    fontFamily: 'var(--font-body)',
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'background 0.15s',
                }}
            >
                + Ajouter une section
            </button>
        </div>
    );
}

function SectionPanel({
    section,
    onUpdateSection,
    onAddPoint,
    onUpdatePoint,
    onDeletePoint,
    onNext,
    saving,
}) {
    const [titleEn, setTitleEn] = useState(section?.titleEn || '');
    const [titleFr, setTitleFr] = useState(section?.titleFr || '');
    const [photoUrl, setPhotoUrl] = useState(section?.photoUrl || ''); 

    // Sync quand on change de section dans la sidebar
    useEffect(() => {
        setTitleEn(section?.titleEn || '');
        setTitleFr(section?.titleFr || '');
        setPhotoUrl(section?.photoUrl || '');
    }, [section?.id]);

    if (!section) {
        return (
            <form
            id="onboarding-step-form"
            onSubmit={e => { e.preventDefault(); onNext(); }}
            style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 16
            }}>
            <span style={{fontSize: 32}}>🛋</span>
            <span style={{
                color: 'var(--muted)',
                fontFamily: 'var(--font-body)',
                fontSize: 13
            }}>
                Sélectionnez une section ou créez-en une nouvelle.
            </span>
        </form>
        );
    }

    return (
        <form
            id="onboarding-step-form"
            onSubmit={e => {e.preventDefault(); console.log('form submitted'); onNext(); }}
            style={{
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                overflow: 'hidden'
            }}>

            {/* Zone scrollable */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '28px 36px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}>
                <div style={{
                    width: '100%',
                    maxWidth: 820,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 20,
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
                            ROOMS & POINTS
                        </h1>
                        <span style={{
                            marginLeft: 16,
                            fontSize: 14,
                            fontFamily: 'var(--font-body)',
                            fontWeight: 300,
                            color: 'var(--muted)',
                            verticalAlign: 'middle',
                        }}>
                            Step 4 of 7
                        </span>
                        <p style={{
                            marginTop: 6,
                            fontSize: 13,
                            fontFamily: 'var(--font-body)',
                            fontWeight: 300,
                            color: 'var(--muted)',
                        }}>
                            Décrivez chaque section et ajouter les points que vos invités doivent connaître.
                        </p>
                    </div>

                    {/* Photo */}
                    <div style={{ maxWidth: 620 }}>
                        <div style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--muted)',
                            marginBottom: 8,
                        }}>
                            Section photo
                        </div>
                        <PhotoUpload
                            photoUrl={photoUrl}
                            onUpload={async (url) => {
                                setPhotoUrl(url);
                                await onUpdateSection('photoUrl', url);
                            }}
                        />
                    </div>

                    {/* Type de room */}
                    <div>
                        <div style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--muted)',
                            marginBottom: 10,
                        }}>
                            Type de section
                        </div>
                        <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 8
                            }}>
                                {ROOM_TYPES.map(type => {
                                    const isSelected = section.roomType === type.value;
                                    return (
                                        <div
                                            key={type.value}
                                            onClick={() => onUpdateSection('roomType', type.value)}
                                            style={{
                                                padding: '6px 14px',
                                                borderRadius: 999,
                                                border: `1.5px solid ${isSelected ? 'var(--accent)' : 'var(--n200)'}`,
                                                background: isSelected ? 'var(--accent-light)' : 'transparent',
                                                fontFamily: 'var(--font-body)',
                                                fontSize: 12,
                                                fontWeight: isSelected ? 700 : 400,
                                                color: isSelected ? 'var(--accent)' : 'var(--muted)',
                                                cursor: 'pointer',
                                                transition: 'all 0.15s',
                                            }}
                                        >
                                            {type.label}
                                        </div>
                                    );
                                })}
                            </div>
                    </div>

                    {/* Noms bilingues */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 16,
                        maxWidth: 620
                    }}>
                        <Input
                            label="Room name (EN)"
                            placeholder="ex: Living Room"
                            value={titleEn}
                            onChange={setTitleEn}
                            onBlur={() => onUpdateSection('titleEn', titleEn)}
                        />
                        <Input
                            label="Nom de la pièce (FR)"
                            placeholder="ex: Salon"
                            value={titleFr}
                            onChange={setTitleFr}
                            onBlur={() => onUpdateSection('titleFr', titleFr)}
                        />
                    </div>

                    {/* Points */}
                    <div>
                        <div style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--muted)',
                            marginBottom: 12,
                        }}>
                            Points dans cette section
                        </div>

                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 12
                        }}>
                            {(section.contents || []).map((point, i) => (
                                <PointCard
                                    key={point.id}
                                    point={point}
                                    index={i}
                                    sectionId={section.id}
                                    onUpdate={onUpdatePoint}
                                    onDelete={onDeletePoint}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={onAddPoint}
                            style={{
                                width: '100%',
                                maxWidth: 620,
                                marginTop: 12,
                                padding: '10px',
                                background: 'transparent',
                                border: '1.5px dashed var(--accent)',
                                borderRadius: 'var(--radius-lg)',
                                color: 'var(--accent)',
                                fontFamily: 'var(--font-body)',
                                fontSize: 13,
                                fontWeight: 700,
                                cursor: 'pointer',
                            }}
                        >
                            + Ajouter un point
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}

function Step4Sections({ data, onSave, saving}) {
    const [sections, setSections] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [loading, setLoading] = useState(true);

    const selected = sections.find(s => s.id === selectedId) || null;

    useEffect(() => {
        fetchSections();
    }, []);

    const fetchSections = async () => {
        try {
            const res = await api.get('/sections?category=ROOM');
            setSections(res.data.sections);
            // Sélection la première room automatiquement si elle existe
            if (res.data.sections.lenght > 0){
                setSelectedId(res.data.sections[0].id);
            }
        }

        catch (error) {
            console.error('Erreur chargement sections', error);
        }

        finally {
            setLoading(false);
        }
    };

    const handleAddRoom = async () => {
        try {
            const res = await api.post('/sections', {
                titleEn: 'New room',
                titleFr: 'Nouvelle pièce',
                category: 'ROOM',
                roomType: 'OTHER',
                rank: sections.length + 1,
            });
            const newSection = res.data.section;
            setSections(prev => [...prev, newSection]);
            setSelectedId(newSection.id);

        }

        catch (error) {
            console.error('Erreur création room', error);
        }
    };

    const handleUpdateSection = async (field, value) => {
        if (!selected) return;

        try {
            const res = await api.put(`/sections/${selected.id}`, {
                [field]: value
            });
            setSections(prev =>
                prev.map(s => s.id === selected.id ? { ...s, ...res.data.section } : s)
            );
        }

        catch (error) {
            console.error('Erreur mise à jour section', error);
        }
    };

    const handleDeleteSection = async (id) => {
        try {
            await api.delete(`/sections/${id}`);
            const remaining = sections.filter(s => s.id !== id);
            setSections(remaining);
            setSelectedId(remaining.length > 0 ? remaining[0].id : null);
        }

        catch (error) {
            console.error('Erreur suppression section', error);
        }
    };

    const handleAddPoint = async () => {
        if (!selected) return;

        try {
            const res = await api.post(`/sections/${selected.id}/content`, {
                titleEn: 'New point',
                titleFr: 'Nouveau point',
                order: selected.contents?.length || 0,
            });
            setSections(prev => 
                prev.map(s => s.id === selected.id ? { ...s, contents: [...(s.contents || []), res.data.content] } : s )
            );
        }

        catch (error) {
            console.error('Erreur création point', error);
        }
    };

    const handleUpdatePoint = async (pointId, field, value) => {
        if(!selected) return;

        try {
            const res = await api.put(`/sections/${selected.id}/content/${pointId}`,{ [field]: value });
            setSections(prev => prev.map(s =>
                s.id == selected.id ? { ...s, contents: s.contents.map(c => c.id === pointId ? res.data.content : c )} : s
            ));
        }
        
        catch (error) {
            console.error('Erreur mise à jour point', error);
        }
    };

    const handleDeletePoint = async (pointId) => {
        if (!selected) return;

        try {
            await api.delete(`/sections/${selected.id}/content/${pointId}`);
            setSections(prev => prev.map(s =>
                s.id === selected.id ? {...s, contents: s.contents.filter(c => c.id !== pointId)}: s
            ));
        }

        catch (error) {
            console.error('Erreur suppression point', error);
        }
    };

    return (
        <div style={{
            display: 'flex',
            flex: 1,
            overflow: 'hidden',
            height: '100%',
        }}>
            <SectionSidebar
                sections={sections}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onAdd={handleAddRoom}
                onDelete={handleDeleteSection}
            />
            <SectionPanel
                section={selected}
                onUpdateSection={handleUpdateSection}
                onAddPoint={handleAddPoint}
                onUpdatePoint={handleUpdatePoint}
                onDeletePoint={handleDeletePoint}
                onNext={() => onSave({})}
                saving={saving}
            />
        </div>
    );
}

export default Step4Sections;