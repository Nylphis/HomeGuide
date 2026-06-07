import { useState, useEffect } from "react";
import api from '../../../api/axios.js';
import Input from '../../ui/Input.jsx';
import PhotoUpload from "../../ui/PhotoUpload.jsx";

const ACTIVITY_TYPES = [
    {value: 'RESTAURANT',   label: 'Restaurant',    icon: '🍴'},
    {value: 'MONUMENT',     label: 'Monument',      icon: '🖼️'},
    {value: 'SPORT',        label: 'Sport',         icon: '⚽'},
    {value: 'CULTURE',      label: 'Culture',       icon: '🎭'},
    {value: 'SHOPPING',     label: 'Shopping',      icon: '🛍️'},
    {value: 'NATURE',       label: 'Nature',        icon: '🌲'},
    {value: 'OTHER',        label: 'Other',         icon: '⚙️'},
];

function ActivitySidebarItem({section, isActive, onSelect, onDelete}) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onClick={() => onSelect(section.id)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 10px',
                borderRadius: 'var(--radius-lg)',
                border: `1px solid ${isActive ? 'var(--accent)' : 'transparent'}`,
                background: isActive ? 'var(--accent-light)' : hovered ? 'var(--surface-alt)' : 'transparent',
                cursor: 'pointer',
                transition: 'all 0.15s',
            }}
        >
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                overflow: 'hidden',
            }}>
                <span style={{fontSize: 16, flexShrink: 0}}>
                    {ACTIVITY_TYPES.find(t => t.value === section.roomType)?.icon || '⚙️'}
                </span>
                <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 13,
                    color: isActive ? 'var(--accent)' : 'var(--text)',
                    fontWeight: isActive ? 700 : 400,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                }}>
                    {section.titleEn}
                </span>
            </div>
            {hovered && (
                <button
                    type="button"
                    onClick={e => {e.stopPropagation(); onDelete(section.id);}}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--n400)',
                        cursor: 'pointer',
                        fontSize: 16,
                        lineHeight: 1,
                        flexShrink: 0,
                    }}
                >
                    ×
                </button>
            )}
        </div>
    );
}

function ActivitySidebar({sections, selectedId, onSelect, onAdd, onDelete}) {
    return (
        <div style={{
            width: 260,
            flexShrink: 0,
            background: 'var(--surface)',
            borderRight: '1px solid var(--n100)',
            display: 'flex',
            flexDirection: 'column',
            padding: '20px 16px',
            gap: 8,
            overflowY: 'auto',
        }}>
            <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                marginBottom: 4,
            }}>
                Activities
            </div>

            {sections.map(section => (
                <ActivitySidebarItem
                    key={section.id}
                    section={section}
                    isActive={section.id === selectedId}
                    onSelect={onSelect}
                    onDelete={onDelete}
                />
            ))}

            <button
                type="button"
                onClick={onAdd}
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
                    marginTop: 4,
                }}
            >
                + Add activity
            </button>
        </div>
    );
}

function ActivityTypeChip({type, isSelected, onSelect}) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onClick={() => onSelect(type.value)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                height: 36,
                padding: '0 16px',
                borderRadius: 999,
                border: `1px solid ${isSelected ? 'var(--accent)' : 'var(--n200)'}`,
                background: isSelected ? 'var(--accent-light)' : hovered ? 'var(--accent-light)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 13,
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                transition: 'all 0.15s',
                userSelect: 'none',
                opacity: hovered && !isSelected ? 0.75 : 1,
                whiteSpace: 'nowrap',
            }}
        >
            <span style={{ fontSize: 16 }}>{type.icon}</span>
            {type.label}
        </div>
    );
}

function ActivityPanel({section, onUpdateSection, onUpdateContent}) {
    const content = section?.contents?.[0] || null;

    const [titleEn, setTitleEn]   = useState('');
    const [roomType, setRoomType] = useState('OTHER');
    const [comment, setComment]   = useState('');
    const [keywords, setKeywords] = useState('');
    const [address, setAddress]   = useState('');
    const [phone, setPhone]       = useState('');
    const [note, setNote]         = useState('');
    const [photoUrl, setPhotoUrl] = useState(section?.photoUrl || '');

    // Sync quand la section sélectionnée change
    useEffect(() => {
        if (section) {
            setTitleEn(section.titleEn || ' ');
            setRoomType(section.roomType || 'OTHER');
            setPhotoUrl(section?.photoUrl || '');
        }
        if (content) {
            setComment(content.titleEn || '');
            setKeywords(content.descEn || '');
            setAddress(content.address || '');
            setPhone(content.phone || '');
            setNote(content.note || '');
        }
    }, [section?.id, content?.id]);

    if (!section) return (
        <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            color: 'var(--muted)',
        }}>
            Select or create an activity
        </div>
    );

    return (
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
                        ACTIVITIES
                    </h1>
                    <span style={{
                        marginLeft: 16,
                        fontSize: 14,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                        verticalAlign: 'middle',
                    }}>
                        Step 7 of 7
                    </span>
                    <p style={{
                        marginTop: 6,
                        fontSize: 15,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                    }}>
                        What can guests do near your home?
                    </p>
                </div>

                {/* Nom de l'activité */}
                <Input
                    label="Activity name"
                    placeholder="e.g. Paul Bocuse"
                    value={titleEn}
                    onChange={setTitleEn}
                    onBlur={() => onUpdateSection('titleEn', titleEn)}
                />

                {/* Photo de l'activité */}
                <div>
                    <div style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                        marginBottom: 8,
                    }}>
                        Activity photo
                    </div>
                    <PhotoUpload
                        photoUrl={photoUrl}
                        onUpload={async (url) => {
                            setPhotoUrl(url);
                            await onUpdateSection('photoUrl', url);
                        }}
                    />
                </div>

                {/* Type d'activité */}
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
                        Activity type
                    </div>
                    <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>
                        {ACTIVITY_TYPES.map(type => (
                            <ActivityTypeChip
                                key={type.value}
                                type={type}
                                isSelected={roomType === type.value}
                                onSelect={val => {
                                    setRoomType(val);
                                    onUpdateSection('roomType', val);
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Description */}
                <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                }}>
                    Description
                </div>
                <div style={{
                    border: '1px solid var(--n200)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '18px 20px',
                    background: 'var(--surface)',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 1fr',
                    gridTemplateRows: 'auto auto',
                    gap: 16,
                }}>
                    <Input
                        label="Your comment"
                        placeholder="e.g. Excellent choice!"
                        value={comment}
                        onChange={setComment}
                        onBlur={() => onUpdateContent('titleEn', comment)}
                    />
                    <Input
                        label="Keywords"
                        placeholder="e.g. Gourmet, French food..."
                        value={keywords}
                        onChange={setKeywords}
                        onBlur={() => onUpdateContent('descEn', keywords)}
                        multiline
                    />
                    <div style={{gridRow: '1 / 3'}}>
                        <Input
                            label="Address"
                            placeholder="Type the address..."
                            value={address}
                            onChange={setAddress}
                            onBlur={() => onUpdateContent('address', address)}
                            multiline
                        />
                    </div>
                    <Input
                        label="Phone number"
                        placeholder="e.g. +33 1 22 33 44 55"
                        value={phone}
                        onChange={setPhone}
                        onBlur={() => onUpdateContent('phone', phone)}
                    />
                    <Input
                        label="Other"
                        placeholder="Any other useful info..."
                        value={note}
                        onChange={setNote}
                        onBlur={() => onUpdateContent('note', note)}
                    />
                </div>
            </div>
        </div>
    );
}

function Step7Activities({data, onSave, saving}) {
    const [sections, setSections] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [loading, setLoading] = useState(true);

    const selected = sections.find(s => s.id === selectedId) || null;

    useEffect(() => {
        const fetchSections = async () => {
            try {
                const res = await api.get('/sections?category=ACTIVITY');
                setSections(res.data.sections);

                if (res.data.sections.lenght > 0) {
                    setSelectedId(res.data.sections[0].id);
                }
            }

            catch (error) {
                console.error('Erreur chargement activités', error);
            }

            finally {
                setLoading(false);
            }
        };

        fetchSections();
    }, []);

    useEffect(() => {
        if (!selected) return;
        if (!selected.contents || selected.contents.length === 0) {
            handleCreateContent();
        }
    }, [selectedId]);

    // Ajout d'une nouvelle activité
    const handleAddActivity = async () => {
        try {
            const res = await api.post('/sections', {
                category: 'ACTIVITY',
                titleEn: 'New activity',
                titleFr: 'Nouvelle activité',
                roomType: 'OTHER',
                rank: sections.length + 1,
            });
            const newSection = {...res.data.section, contents: []};
            setSections(prev => [...prev, newSection]);
            setSelectedId(newSection.id);
        }

        catch (error) {
            console.error('Erreur création activité', error);
        }
    };

    // Supprime une activité
    const handleDeleteActivity = async (id) => {
        try {
            await api.delete(`/sections/${id}`);
            const remaining = sections.filter(s => s.id !== id);
            setSections(remaining);
            setSelectedId(remaining.length > 0 ? remaining[0].id : null)
        }   

        catch (error) {
            console.error('Erreur suppression activité', error);
        }
    };

    // Met à jour un champ de la section au blur
    const handleUpdateSection = async (field, value) => {
        if (!selected) return;

        try {
            const res = await api.put(`/sections/${selected.id}`, {[field]: value});
            setSections(prev => prev.map(s => s.id === selected.id ? {...s, ...res.data.section} : s));
        }   

        catch (error) {
            console.error('Erreur mise à jour activité', error);
        }
    };

    // Crée le content unique de l'activité si inexistant
    const handleCreateContent = async () => {
        if (!selected) return;

        try {
            const res = await api.post(`/sections/${selected.id}/content`, {
                titleEn: 'activity',
                order: 0,
            });
            setSections(prev => prev.map(s => s.id === selected.id ? {...s, contents: [res.data.content]} : s));
        }

        catch (error) {
            console.error('Erreur création content activité', error);
        }
    };

    // Met à jour un champ du content au blur
    const handleUpdateContent = async (field, value) => {
        if (!selected) return;
        const content = selected.contents?.[0];
        if (!content) return;

        try {
            const res = await api.put(`/sections/${selected.id}/content/${content.id}`, {[field]: value});
            setSections(prev => prev.map(s => s.id === selected.id ? {...s, contents: [res.data.content]} : s));
        }

        catch (error) {
            console.error('Erreur mise à jour content', error);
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
                display: 'flex',
                flex: 1,
                overflow: 'hidden',
                height: '100%',
            }}
        >
            <ActivitySidebar
                sections={sections}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onAdd={handleAddActivity}
                onDelete={handleDeleteActivity}
            />
            {loading ? (
                <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-body)',
                    fontSize: 13,
                    color: 'var(--muted)',
                }}>
                    Loading...
                </div>
            ) : (
                <ActivityPanel
                    section={selected}
                    onUpdateSection={handleUpdateSection}
                    onUpdateContent={handleUpdateContent}
                />
            )}
        </form>
    );
}

export default Step7Activities;