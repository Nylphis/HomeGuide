import { useState } from "react";
import api from "../../api/axios.js";
import Badge from "../ui/Badge.jsx";

const CATEGORY_LABELS = {
    ROOM:       {label: 'Pièce',    icon:'🛋'},
    ACCESS:     {label: 'Accès',    icon:'🔑'},
    ACTIVITY:   {label: 'Activité', icon:'🗺'},
};

const ROOM_TYPE_ICONS = {
    KITCHEN:    '🍳',
    BEDROOM:    '🛏',
    BATHROOM:   '🚿',
    LIVING:     '🛋',
    GARDEN:     '🌿',
    POOL:       '🏊',
    OTHER:      '📦',
};

function SectionRow({ section, isFirst, isLast, onMoveUp, onMoveDown }) {
    const [hovered, setHovered] = useState(false);

    const categoryMeta = CATEGORY_LABELS[section.category] || CATEGORY_LABELS.ROOM;
    const icon = section.roomType ? (ROOM_TYPE_ICONS[section.roomType] || categoryMeta.icon) : categoryMeta.icon;

    const isDone = section.contents.length > 0;

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
               display: 'flex',
                alignItems: 'center',
                padding: '13px 16px',
                background: 'var(--surface)',
                borderRadius: 'var(--radius-lg)',
                border: `1.5px solid ${hovered ? 'var(--accent)' : 'var(--n100)'}`,
                marginBottom: 8,
                transition: 'all 0.2s',
                boxShadow: hovered ? 'var(--shadow-md)' : 'var(--shadow)',
                cursor: 'default',
                gap: 12, 
            }}
        >
            {/* Rank */}
            <div style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: section.isPriority ? 'var(--accent)' : 'var(--n100)',
                color: section.isPriority ? '#FFF' : 'var(--muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontSize: 12,
                fontWeight: 700,
                flexShrink: 0,
                transition: 'background 0.2s',
            }}>
                {section.rank}
            </div>

            {/* Icône */}
            <div style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-lg)',
                background: isDone ? 'var(--secondary-light)' : 'var(--n100)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                flexShrink: 0,
                transition: 'background 0.2s',
            }}>
                {icon}
            </div>

            {/* Nom + badge */}
            <div style={{ flex: 1}}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 3,
                }}>
                    <span style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 15,
                        fontWeight: 600,
                        color: 'var(--text)',
                    }}>
                        {section.titleEn}
                        {section.titleFr && (
                            <span style={{
                                fontFamily: 'var(--font-body)',
                                fontSize: 12,
                                color: 'var(--muted)',
                                fontWeight: 400,
                                marginLeft: 6,
                            }}>
                                / {section.titleFr}
                            </span>
                        )}
                    </span>
                    {section.isPriority && <Badge>Prioritaire</Badge>}
                    <Badge variant="rank">{categoryMeta.label}</Badge>
                </div>
                <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 11,
                    color: 'var(--muted)',
                }}>
                    {section.contents?.length || 0} point{(section.contents?.length || 0) !== 1 ? 's' : ''}
                </span>
            </div>

            {/* Bouton ▲▼ */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                opacity: hovered ? 1 : 0,
                transition: 'opacity 0.2s',
            }}>
                <button
                    onClick={() => onMoveUp(section.id)}
                    disabled={isFirst}
                    style={{
                        width: 22,
                        height: 22,
                        borderRadius: 4,
                        border: '1px solid var(--n200)',
                        background: 'var(--surface)',
                        color: isFirst ? 'var(--n200)' : 'var(--muted)',
                        cursor: isFirst ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 10,
                        fontWeight: 700,
                    }}>
                        ▲
                </button>
                <button
                    onClick={() => onMoveDown(section.id)}
                    disabled={isLast}
                    style={{
                        width: 22,
                        height: 22,
                        borderRadius: 4,
                        border: '1px solid var(--n200)',
                        background: 'var(--surface)',
                        color: isLast ? 'var(--n200)' : 'var(--muted)',
                        cursor: isLast ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 10,
                        fontWeight: 700,
                    }}>
                        ▼
                </button>
            </div>

            {/* Statut */}
            <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: 12,
                color: isDone ? 'var(--success)' : 'var(--muted)',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                flexShrink: 0,
            }}>
                <span style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background: isDone ? 'var(--success)' : 'var(--n200)',
                    display: 'inline-block',
                }}/>
                {isDone ? 'Complet' : 'En cours'}
            </div>
        </div>
    );
}

function RoomList({ sections, onSectionsChange }) {
    const sorted = [...sections].sort((a, b) => a.rank - b.rank);

    const updateRanks = async (updatedSections) => {
        // Mise à jour imédiate de l'UI
        onSectionsChange(updatedSections);

        // On applique chaque changement de rank en base
        try {
            await Promise.all(
                updatedSections.map(s => api.put(`/sections/${s.id}`, {rank: s.rank}))
            );
        }

        catch (error) {
            console.error('Erreur lors de la mise à jour du rank', error);
        }
    };

    const moveUp = (id) => {
        const s = [...sorted];
        const idx = s.findIndex(r => r.id === id);
        if (idx === 0) return;
        const next = s.map(r => ({...r}));
        [next[idx].rank, next[idx - 1].rank] = [next[idx - 1].rank, next[idx].rank];
        updateRanks(next);
    };

    const moveDown = (id) => {
        const s = [...sorted];
        const idx = s.findIndex(r => r.id === id);
        if (idx === s.length - 1) return;
        const next = s.map(r => ({...r}));
        [next[idx].rank, next[idx + 1].rank] = [next[idx + 1].rank, next[idx].rank];
        updateRanks(next);
    };

    if (sections.length === 0) {
        return (
            <div style={{
                textAlign: 'center',
                padding: '40px 20px',
                color: 'var(--muted)',
                fontFamily: 'var(--font-body)',
                fontSize: 13,
            }}>
                Aucune section pour le moment - commencez par créer votre guide.
            </div>
        );
    }

    return (
        <div>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
            }}>
                <div>
                    <h3 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 17,
                        color: 'var(--text)',
                        margin: '0 0 2px',
                    }}>
                        Sections du guide
                    </h3>
                    <p style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 11,
                        color: 'var(--muted)',
                        margin: 0,
                    }}>
                        Ordonnez les sections pour définir ce que vos invités verront en premier.
                    </p>
                </div>
            </div>

            {sorted.map((section, i) => (
                <SectionRow
                    key={section.id}
                    section={section}
                    isFirst={i === 0}
                    isLast={i === sorted.length - 1}
                    onMoveUp={moveUp}
                    onMoveDown={moveDown}
                />
            ))}
        </div>
    );
}

export default RoomList;