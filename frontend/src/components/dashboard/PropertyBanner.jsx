import Button from "../ui/Button.jsx";

function PropertyBanner({ property, sections, onEdit}) {
    const totalSections = sections?.length || 0;
    const doneSections = sections?.filter(s => s.contents?.length > 0).length || 0;
    const progress = totalSections > 0 ? Math.round((doneSections / totalSections) * 100) : 0;

    return (
        <div style={{
            background: 'var(--surface)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            marginBottom: 24,
            boxShadow: 'var(--shadow-md)',
        }}>
            {/* Bannière image / gradient */}
            <div style={{
                height: 170,
                position: 'relative',
                background: 'linear-gradient(135deg, #3D2518 0%, #C4794A 100%)',
            }}>
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(42,24,16,0.7) 0%, transparent 55%)',
                }}/>
                <div style={{
                    position: 'absolute',
                    bottom: 14,
                    left: 20,
                    right: 20,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                }}>
                    <div>
                        <div style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 20,
                            fontWeight: 700,
                            color: '#FFF',
                        }}>
                            {property.name}
                        </div>
                        {property.city && (
                            <div style={{
                                fontFamily: 'var(--font-body)',
                                fontSize: 12,
                                color: 'rgba(255,255,255,0.7)',
                                marginTop: 2,
                            }}>
                                {property.city}{property.country ? `, ${property.country}` : ''}
                            </div>
                        )}
                    </div>
                    <Button size="sm" variant="ghost" onClick={onEdit}>
                        ✎ Modifier
                    </Button>
                </div>
            </div>

            {/* Barre de progression + actions */}
            <div style={{
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
            }}>
                <div>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        marginBottom: 5,
                    }}>
                        <div style={{
                            height: 7,
                            background: 'var(--n100)',
                            borderRadius: 3,
                            width: 220,
                        }}>
                            <div style={{
                                width: `${progress}%`,
                                height: '100%',
                                background: 'var(--accent)',
                                borderRadius: 3,
                                transition: 'width 0.5s',
                            }}/>
                        </div>
                        <span style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 12,
                            color: 'var(--accent)',
                            fontWeight: 700,
                        }}>
                            {progress}%
                        </span>
                    </div>
                    <span style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 12,
                        color: 'var(--muted)',
                    }}>
                        {doneSections} section{doneSections !== 1 ? 's' : ''} complète{doneSections !== 1 ? 's' : ''} sur {totalSections}
                    </span>
                </div>

                <div style={{ display: 'flex', gap:10 }}>
                    <Button variant="secondary" size="sm">
                        Partager le lien
                    </Button>
                    <Button size="sm">
                        Publier
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default PropertyBanner;