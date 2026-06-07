import {useParams} from 'react-router-dom';
import {useEffect, useState} from 'react';
import api from '../api/axios.js';

const ENVIRONMENTS = [
    {value: 'CAMPAIGN', label: 'Countryside',       icon: '🏡'},
    {value: 'MOUNTAIN', label: 'Mountain',          icon: '⛰️'},
    {value: 'SEASIDE',  label: 'Seaside',           icon: '🌊'},
    {value: 'LAKE',     label: 'Lake',              icon: '🚤'},
    {value: 'CITY',     label: 'City',              icon: '🏢'},
    {value: 'VILLAGE',  label: 'Village',           icon: '🏘️'},
    {value: 'ISOLATED', label: 'Isolated location', icon: '🏝️'},
    {value: 'ISLAND',   label: 'Island',            icon: '🏝️'},
];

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

function PhotoPreview({ photoUrl, onOpen }) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                width: '100%',
                height: 180,
                borderRadius: 12,
                overflow: 'hidden',
                position: 'relative',
                cursor: 'pointer',
                marginBottom: 16,
            }}
        >
            {/* Aperçu photo */}
            <img
                src={photoUrl}
                alt="Photo"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                }}
            />

            {/* Overlay au survol */}
            {hovered && (
                <div
                    onClick={onOpen}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <button
                        style={{
                            background: 'rgba(196,121,74,0.9)',
                            border: 'none',
                            borderRadius: 8,
                            color: 'white',
                            fontFamily: 'var(--font-body)',
                            fontSize: 14,
                            fontWeight: 700,
                            padding: '10px 20px',
                            cursor: 'pointer',
                        }}
                    >
                        🖼️ View photo
                    </button>
                </div>
            )}
        </div>
    );
}

function PlanetPanel ({planet, onClose, onPhotoOpen}) {

    const [fullscreenPhoto, setFullscreenPhoto] = useState(null);
    
    // rendu des contents d'une section
    const renderContents = (contents) => (
        contents.map((c, i) => (
            <div
                key={c.id}
                style={{
                    background: 'rgba(107,94,84,0.26)',
                    borderRadius: 7,
                    padding: '10px 12px 12px',
                    position: 'relative',
                    border: c.isPriority ? '1px solid var(--accent)' : 'none',
                }}
            >
                {/* Numéro */}
                <div style={{
                    position: 'absolute',
                    top: -8,
                    left: 10,
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: c.isPriority ? 'rgba(196,121,74,0.68)' : 'rgba(107,94,84,0.19)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <span style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 12,
                        color: 'white',
                        fontWeight: 700,
                    }}>
                        {i + 1}
                    </span>
                </div>

                {/* Titre */}
                <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 15,
                    fontWeight: 700,
                    color: 'white',
                    marginTop: 14,
                    marginBottom: 6,
                }}>
                    {c.titleEn}
                </div>

                {/* Description */}
                {c.descEn && (
                    <div style={{
                        color: 'white',
                        fontSize: 10,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 400,
                        lineHeight: 1.5,
                    }}>
                        {c.descEn}
                    </div>
                )}

                {/* Adresse */}
                {c.address && (
                    <div style={{
                        color: 'rgba(255,255,255,0.7)',
                        fontSize: 10,
                        fontFamily: 'var(--font-body)',
                        marginTop: 4,
                    }}>
                        📍 {c.address}
                    </div>
                )}

                {/* Téléphone */}
                {c.phone && (
                    <div style={{
                        color: 'rgba(255,255,255,0.7)',
                        fontSize: 10,
                        fontFamily: 'var(--font-body)',
                        marginTop: 4,
                    }}>
                        📞 {c.phone}
                    </div>
                )}
            </div>
        ))
    );

    // rendu du contenu selon le type de planète
    const renderBody = () => {
        // ROOM : contents directs + children avec leurs contents
        if(planet.type === 'ROOM') {
            return (
                <>
                    {/* Contents directs */}
                    {planet.data.contents?.length > 0 && (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 12,
                            marginBottom: planet.data.children?.length > 0 ? 20 : 0,
                        }}>
                            {renderContents(planet.data.contents)}
                        </div>
                    )}

                    {/* Children (sous-sections) */}
                    {planet.data.children?.map(child => (
                        <div key={child.id} style={{ marginBottom: 16 }}>
                            <div style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 14,
                                fontWeight: 700,
                                color: 'var(--accent)',
                                marginBottom: 10,
                            }}>
                                {child.titleEn}
                            </div>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 1fr',
                                gap: 12,
                            }}>
                                {renderContents(child.contents)}
                            </div>
                        </div>
                    ))}
                </>
            );
        }

        // ACTIVITY : contents directs
        if(planet.type === 'ACTIVITY') {
            return (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                }}>
                    {renderContents(planet.data.contents)}
                </div>
            );
        }

        // ACCESS : une section par méthode d'accès (avec contents)
        if (planet.type === 'ACCESS') {
            return planet.data.map(section => (
                <div key={section.id} style={{marginBottom: 16}}>
                    <div style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 14,
                        fontWeight: 700,
                        color: 'var(--accent)',
                        marginBottom: 10,
                    }}>
                        {section.titleEn}
                    </div>

                    {/* Photo de la méthode d'accès */}
                    {section.photoUrl && (
                        <PhotoPreview
                            photoUrl={section.photoUrl}
                            onOpen={() => onPhotoOpen(section.photoUrl)}
                        />
                    )}

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 12,
                    }}>
                        {renderContents(section.contents)}
                    </div>
                </div>
            ));
        }

        // CONVENIENCE : liste des conveniences disponibles
        if (planet.type === 'CONVENIENCE') {
            return (
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 10,
                }}>
                    {planet.data.map(c => (
                        <div
                            key={c.id}
                            style={{
                                background: 'rgba(107,94,84,0.26)',
                                borderRadius: 7,
                                padding: '10px 14px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 4,
                            }}
                        >
                            <div style={{
                                color: 'white',
                                fontSize: 13,
                                fontFamily: 'var(--font-body)',
                                fontWeight: 700,
                            }}>
                                {(() => {
                                    const found = CONVENIENCE_TYPES.find(t => t.value === c.type);
                                    return c.customLabel || (found ? `${found.icon} ${found.label}` : c.type);
                                })()}
                            </div>
                            {c.note && (
                                <div style={{
                                    color: 'rgba(255,255,255,0.6)',
                                    fontSize: 11,
                                    fontFamily: 'var(--font-body)',
                                }}>
                                    {c.note}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            );
        }
    };

    return (
        <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 655,
            background: '#2A1810',
            borderRadius: 27,
            border: '1px solid var(--accent)',
            padding: '24px 22px 28px',
            zIndex: 10,
            maxHeight: '75vh',
            overflowY: 'auto',
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 20,
            }}>
                {/* Icône */}
                <div style={{
                    width: 43,
                    height: 43,
                    background: 'rgba(107,94,84,0.26)',
                    borderRadius: 7,
                    border: '1px solid var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    flexShrink: 0,
                }}>
                    {planet.type === 'ROOM' ? (
                        planet.data.roomType === 'KITCHEN' ? '🍳'
                        : planet.data.roomType === 'BEDROOM' ? '🛏️'
                        : planet.data.roomType === 'BATHROOM' ? '🚿'
                        : planet.data.roomType === 'LIVING' ? '🛋️'
                        : planet.data.roomType === 'GARDEN' ? '🌿'
                        : planet.data.roomType === 'POOL' ? '🏊'
                        : '🏠'
                    ) : planet.type === 'ACTIVITY' ? '🗺️'
                    : planet.type === 'ACCESS' ? '🔑'
                    : '🛎️'}
                </div>

                {/* Titre + badge */}
                <div style={{ flex: 1 }}>
                    <div style={{
                        color: 'white',
                        fontSize: 16,
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                    }}>
                        {planet.label}
                    </div>
                    {planet.isPriority && (
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            background: '#D0C4B4',
                            borderRadius: 999,
                            padding: '2px 8px',
                            marginTop: 3,
                        }}>
                            <span style={{
                                color: 'var(--accent)',
                                fontSize: 10,
                                fontFamily: 'var(--font-body)',
                                fontWeight: 700,
                                letterSpacing: '0.05em',
                            }}>
                                PRIORITY ROOM
                            </span>
                        </div>
                    )}
                </div>

                {/* Bouton fermer */}
                <button
                    onClick={onClose}
                    style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: 'rgba(107,94,84,0.26)',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'white',
                        fontSize: 18,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                    }}
                >
                    ×
                </button>
            </div>

            {/* Photo de la section si disponible */}
            {planet.type !== 'CONVENIENCE' && planet.type !== 'ACCESS' && planet.data.photoUrl && (
                <PhotoPreview
                    photoUrl={planet.data.photoUrl}
                    onOpen={() => onPhotoOpen(planet.data.photoUrl)}
                />
            )}

            {/* Corps du panel */}
            {renderBody()}
        </div>
    );
}

// génère un nombre aléatoire reproductible à partir d'une seed
function seededRandom(seed, index) {
    const str = `${seed}-${index}`;
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash % 1000) / 1000;
}

// calcule les positions des planètes en évitant les chevauchements
function computePlanetPositions(planets, slug) {
    const total = planets.length;

    // évite le logo en haut et la barre WiFi en bas
    const ZONE = {xMin: 25, xMax: 75, yMin: 18, yMax: 80};

    // Calcule le nombre de colonnes et lignes pour une grille équilibrée
    const cols = Math.ceil(Math.sqrt(total));
    const rows = Math.ceil(total / cols);

    const zoneW = (ZONE.xMax - ZONE.xMin) / cols;
    const zoneH = (ZONE.yMax - ZONE.yMin) / rows;

    // Trie les zones du centre vers l'extérieur
    const centerX = (cols - 1) / 2;
    const centerY = (rows - 1) / 2;
    const zoneIndices = Array.from({ length: cols * rows }, (_, i) => i)
        .sort((a, b) => {
            const aCol = a % cols, aRow = Math.floor(a / cols);
            const bCol = b % cols, bRow = Math.floor(b / cols);
            const aDist = Math.pow(aCol - centerX, 2) + Math.pow(aRow - centerY, 2);
            const bDist = Math.pow(bCol - centerX, 2) + Math.pow(bRow - centerY, 2);
            return aDist - bDist;
        });

    return planets.map((planet, i) => {
        // Taille selon le rank
        const maxSize = 160;
        const minSize = 80;
        const size = Math.round(maxSize - ((planet.rank - 1) / Math.max(total - 1, 1)) * (maxSize - minSize));

        // Zone assignée à cette planète
        const zoneIdx = zoneIndices[i];
        const col = zoneIdx % cols;
        const row = Math.floor(zoneIdx / cols);

        // Centre de la zone + légère variation aléatoire
        const zoneCenterX = ZONE.xMin + col * zoneW + zoneW / 2;
        const zoneCenterY = ZONE.yMin + row * zoneH + zoneH / 2;
        const offsetX = (seededRandom(slug, i * 7) - 0.5) * zoneW * 0.5;
        const offsetY = (seededRandom(slug, i * 13) - 0.5) * zoneH * 0.5;

        return {
            x: zoneCenterX + offsetX,
            y: zoneCenterY + offsetY,
            size,
        };
    });
}

function ConstellationScreen({guide, planets, onNavigate, showWifi = true, screenIndex = 1}) {
    const [selectedPlanet, setSelectedPlanet] = useState(null);
    const [visitedIds, setVisitedIds] = useState(new Set());
    const [fullscreenPhoto, setFullscreenPhoto] = useState(null); 

    // Nombre de planetes priority
    const priorityPlanets = planets.filter(p => p.isPriority);
    const visitedPriorityCount = priorityPlanets.filter(p => visitedIds.has(p.id)).length;
    const wifiUnlocked = priorityPlanets.length === 0 || visitedPriorityCount >= priorityPlanets.length;

    // Ouvre le panel et amrque la planète comme visitée
    const handlePlanetClick = (planet) => {
        setSelectedPlanet(planet);
        setVisitedIds(prev => new Set([...prev, planet.id]));
    };

    // Fond : photo de la propriété (si dispo) ou dégradé
    const backgroundStyle = guide.photoUrl
    ? {
        backgroundImage: `url(${guide.photoUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    }
    : {background: 'linear-gradient(135deg, #2A1810 0%, #1a1008 100%)'};
    
    return (
        <div style={{
            width: '100vw',
            minHeight: '100vh',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: 'var(--font-body)',
            ...backgroundStyle,
        }}>
            {/* Overlay sombre pour lisibilité */}
            {guide.photoUrl && (
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(20,8,0,0.75)',
                    zIndex: 0,
                }}/>
            )}

            {/* Overlay teinté */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(196,121,74,0.09)',
                pointerEvents: 'none',
                zIndex: 0,
            }} />

            {/* Logo centré */}
            <div style={{
                position: 'absolute',
                top: 21,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 2,
                whiteSpace: 'nowrap',
                fontFamily: 'var(--font-display)',
                fontSize: 64,
                fontWeight: 500,
            }}>
                <span style={{ color: 'white' }}>Home</span>
                <span style={{ color: 'var(--accent)' }}>Guide</span>
            </div>

            {/* Dots de pagination */}
            <div style={{
                position: 'absolute',
                top: 108,
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: 16,
                zIndex: 2,
            }}>
                {[0, 1, 2].map(i => (
                    <div
                        key={i}
                        onClick={() => onNavigate(i)}
                        style={{
                            width: 16,
                            height: 16,
                            borderRadius: '50%',
                            background: i === screenIndex ? 'var(--accent)' : '#D9D9D9',
                            cursor: 'pointer',
                            transition: 'background 0.2s',
                        }}
                    />
                ))}
            </div>

            {/* Flèche gauche */}
            <div
                onClick={() => screenIndex > 0 && onNavigate(screenIndex - 1)}
                style={{
                    position: 'absolute',
                    left: 24,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 2,
                    cursor: 'pointer',
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: 40,
                    userSelect: 'none',
                }}
            >
                ←
            </div>

            {/* Flèche droite */}
            <div
                onClick={() => screenIndex < 2 && onNavigate(screenIndex + 1)}
                style={{
                    position: 'absolute',
                    right: 24,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 2,
                    cursor: 'pointer',
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: 40,
                    userSelect: 'none',
                }}
            >
                →
            </div>

            {/* Planètes */}
            {planets.map(planet => {
                const isVisited = visitedIds.has(planet.id);
                const isPriority = planet.isPriority;
                const size = planet.size;
                const emoji = planet.type === 'ROOM' ? (planet.data.roomType === 'KITCHEN' ? '🍳'
                    : planet.data.roomType === 'BEDROOM' ? '🛏️'
                    : planet.data.roomType === 'BATHROOM' ? '🚿'
                    : planet.data.roomType === 'LIVING' ? '🛋️'
                    : planet.data.roomType === 'GARDEN' ? '🌿'
                    : planet.data.roomType === 'POOL' ? '🏊'
                    : '🏠')
                    : planet.type === 'ACTIVITY' ? '🗺️'
                    : planet.type === 'ACCESS' ? '🔑'
                    : '🛎️';

                return (
                    <div
                        key={planet.id}
                        onClick={() => handlePlanetClick(planet)}
                        style={{
                            position: 'absolute',
                            left: `${planet.x}%`,
                            top: `${planet.y}%`,
                            transform: 'translate(-50%, -50%)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            cursor: 'pointer',
                            zIndex: 2,
                        }}
                    >
                        {/* Cercle */}
                        <div style={{
                            position: 'relative',
                            width: size,
                            height: size,
                            borderRadius: '50%',
                            background: isVisited
                                ? 'rgba(94,139,114,0.09)'
                                : isPriority
                                ? 'rgba(196,121,74,0.09)'
                                : 'rgba(107,94,84,0.19)',
                            border: `1px solid ${isVisited ? 'var(--secondary)' : isPriority ? 'var(--accent)' : '#6B5E54'}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: Math.round(planet.size * 0.42),
                            transition: 'all 0.3s',
                        }}>
                            {emoji}

                            {/* Badge priority non visité */}
                            {isPriority && !isVisited && (
                                <div style={{
                                    position: 'absolute',
                                    top: -4,
                                    right: -4,
                                    width: 30,
                                    height: 30,
                                    background: 'var(--accent)',
                                    borderRadius: '50%',
                                    border: '1px solid var(--accent)',
                                    boxShadow: '0 0 6px 2px var(--accent)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontSize: 18,
                                    fontWeight: 900,
                                }}>
                                    !
                                </div>
                            )}

                            {/* Badge visité */}
                            {isVisited && (
                                <div style={{
                                    position: 'absolute',
                                    top: -4,
                                    right: -4,
                                    width: 30,
                                    height: 30,
                                    background: 'var(--secondary)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontSize: 16,
                                }}>
                                    ✓
                                </div>
                            )}
                        </div>

                        {/* Label */}
                        <div style={{
                            marginTop: 10,
                            color: 'white',
                            fontSize: 20,
                            fontWeight: isPriority ? 700 : 300,
                            textAlign: 'center',
                            textShadow: '0 1px 6px rgba(0,0,0,0.6)',
                        }}>
                            {planet.label}
                        </div>
                    </div>
                );
            })}

            {/* Barre WiFi */}
            {showWifi && (
                <div style={{
                    position: 'absolute',
                    bottom: 40,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 499,
                    height: 74,
                    background: wifiUnlocked ? 'rgba(94,139,114,0.35)' : 'rgba(196,121,74,0.19)',
                    borderRadius: 4,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 20px',
                    gap: 16,
                    zIndex: 3,
                    transition: 'background 0.6s',
                }}>
                    <div style={{ fontSize: 36, flexShrink: 0 }}>
                        {wifiUnlocked ? '🔓' : '🔒'}
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{
                            color: 'white',
                            fontSize: 18,
                            fontWeight: 700,
                        }}>
                            {wifiUnlocked ? `WiFi : ${guide.wifiPassword}` : 'WiFi Code'}
                        </div>
                        <div style={{
                            color: 'white',
                            fontSize: 14,
                            fontWeight: 300,
                            marginTop: 2,
                        }}>
                            {wifiUnlocked ? 'Welcome! Enjoy your stay.' : `Visit ${priorityPlanets.length} priority rooms to unlock`}
                        </div>
                    </div>

                    {/* Progress dots */}
                    {!wifiUnlocked && (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            flexShrink: 0,
                        }}>
                            {priorityPlanets.map((p, i) => (
                                <div
                                    key={p.id}
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: '50%',
                                        background: visitedIds.has(p.id) ? 'var(--accent)' : 'rgba(217,217,217,0.59)',
                                        transition: 'background 0.3s',
                                    }}
                                />
                            ))}
                        </div>
                    )}

                    {/* Compteur */}
                    <div style={{
                        color: 'white',
                        fontSize: 20,
                        fontWeight: 600,
                        marginLeft: 8,
                        flexShrink: 0,
                    }}>
                        {visitedPriorityCount}/{priorityPlanets.length}
                    </div>
                </div>
            )}
            
            {/* Panel de détail */}
            {selectedPlanet && (
                <PlanetPanel
                    planet={selectedPlanet}
                    onClose={() => setSelectedPlanet(null)}
                    onPhotoOpen={(url) => setFullscreenPhoto(url)}
                />
            )}

            {/* Affichage plein écran de la photo */}
            {fullscreenPhoto && (
                <div
                    onClick={() => setFullscreenPhoto(null)}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0,0,0,0.85)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 100,
                        cursor: 'pointer',
                    }}
                >
                    <img
                        src={fullscreenPhoto}
                        alt="Photo"
                        style={{
                            maxWidth: '90vw',
                            maxHeight: '90vh',
                            objectFit: 'contain',
                            borderRadius: 8,
                        }}
                    />
                </div>
            )}
        </div>
    );
}

function WelcomeScreen({guide, onExplore}) {
    return (
        <div style={{
            background: guide.photoUrl ? `url(${guide.photoUrl}) center/cover no-repeat` : '#2A1810',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-body)',
            position: 'relative',
        }}>
            {/* Overlay sombre pour lisibilité */}
            {guide.photoUrl && (
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(42,24,16,0.65)',
                    zIndex: 0,
                }}/>
            )}

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 0,
                position: 'relative',
                zIndex: 1,
            }}>

                {/* Logo */}
                <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 64,
                    fontWeight: 500,
                    marginBottom: 16,
                }}>
                    <span style={{color: 'white'}}>Home</span>
                    <span style={{color: 'var(--accent)'}}>Guide</span>
                </div>

                {/* Séparateur */}
                <div style={{
                    width: 301,
                    height: 3,
                    background: 'var(--accent)',
                    marginBottom: 20,
                }}/>

                {/* Titre */}
                <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 40,
                    fontWeight: 700,
                    color: 'white',
                    lineHeight: 1.25,
                    marginBottom: 20,
                }}>
                    Welcome to<br />{guide.name}
                </div>
                
                {/* Infos propriété */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 40,
                }}>
                    {/* Type de propriété */}
                    <div style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 16,
                        fontWeight: 300,
                        color: 'rgba(255,255,255,0.7)',
                    }}>
                        {guide.propertyType === 'HOUSE' ? '🏡 House' : '🏢 Apartment'}
                    </div>

                    {/* Adresse */}
                    {guide.city && (
                        <div style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 16,
                            fontWeight: 300,
                            color: 'rgba(255,255,255,0.7)',
                        }}>
                            📍 {[guide.address, guide.postalCode, guide.city, guide.country].filter(Boolean).join(', ')}
                        </div>
                    )}

                    {/* Environnements */}
                    {guide.environments && guide.environments.length > 0 && (
                        <div style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 16,
                            fontWeight: 300,
                            color: 'rgba(255,255,255,0.7)',
                        }}>
                            {guide.environments.map(env => {
                                const found = ENVIRONMENTS.find(e => e.value === env);
                                return found ? `${found.icon} ${found.label}` : env;
                            }).join(' · ')}
                        </div>
                    )}
                </div>

                {/* Bouton CTA */}
                <button
                    onClick={onExplore}
                    style={{
                        width: 350,
                        height: 78,
                        background: 'var(--accent)',
                        borderRadius: 999,
                        border: 'none',
                        fontFamily: 'var(--font-body)',
                        fontSize: 24,
                        fontWeight: 700,
                        color: 'white',
                        cursor: 'pointer',
                        letterSpacing: '0.03em',
                    }}
                >
                    EXPLORE THE HOUSE →
                </button>
            </div>
        </div>
    );
}

function GuestPage() {
    const {slug} = useParams();
    const [guide, setGuide] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [screen, setScreen] = useState(0); // 0 = accueil, 1 = constellation, 2 = placeholder

    useEffect(() => {
        api.get(`/public/${slug}`)
            .then(res => setGuide(res.data.guide))
            .catch(() => setError('Guide introuvable'))
            .finally(() => setLoading(false));
    }, [slug]);

    if (loading) return (
        <div style={{
            background: '#1a1008',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <p style={{
                color: 'rgba(255,255,255,0.5)',
                fontFamily: 'var(--font-body)',
                fontSize: '18px'
            }}>
                Chargement...
            </p>
        </div>
    );

    if (error) return (
        <div style={{
            background: '#1a1008',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <p style={{
                color: 'var(--accent)',
                fontFamily: 'var(--font-body)',
                fontSize: '18px'
            }}>
                {error}
            </p>
        </div>
    );

    // Construit la liste des planètes à partir des données du guide
    const rooms = guide.sections.filter(s => s.category === 'ROOM');
    const activities = guide.sections.filter(s => s.category === 'ACTIVITY');
    const accessSections = guide.sections.filter(s => s.category === 'ACCESS');
    const availableConveniences = guide.conveniences.filter(c => c.available);

    // Planètes écran 2
    const planets = [
        ...rooms.map((r, i) => ({
            type: 'ROOM',
            id: `room-${r.id}`,
            data: r,
            isPriority: r.contents?.some(c => !!c.isPriority) || r.children?.some(child => child.contents?.some(c => !!c.isPriority)),
            label: r.titleEn,
            rank: r.rank || i + 1
        })),
        ...(accessSections.length > 0 ? [{
            type: 'ACCESS',
            id: 'access',
            data: accessSections,
            isPriority: false,
            label: 'Access',
            rank: rooms.length + 1
        }] : []),
        ...(availableConveniences.length > 0 ? [{
            type: 'CONVENIENCE',
            id: 'convenience',
            data: availableConveniences,
            isPriority: false,
            label: 'Conveniences',
            rank: rooms.length + 2
        }] : []),
    ];

    // Planètes écran 3 (activities)
    const activityPlanets = activities.map((a, i) => ({
        type: 'ACTIVITY',
        id: `activity-${a.id}`,
        data: a,
        isPriority: false,
        label: a.titleEn,
        rank: i + 1
    }));

    // Calcul les positions en cercle pour chaque planète
    const positions = computePlanetPositions(planets, guide.slug);
    const planetsWithPositions = planets.map((planet, i) => ({
        ...planet,
        x: positions[i].x,
        y: positions[i].y,
        size: positions[i].size,
    }));

    // Positions pour les activités (écran 3)
    const activityPositions = computePlanetPositions(activityPlanets, guide.slug + '-activities');
    const activityPlanetsWithPositions = activityPlanets.map((planet, i) => ({
        ...planet,
        x: activityPositions[i].x,
        y: activityPositions[i].y,
        size: activityPositions[i].size,
    }));

    return (
        <div style={{
            background: '#1a1008',
            minHeight: '100vh',
            fontFamily: 'var(--font-body)',
            color: 'white',
        }}>
            {screen === 0 && (
                <WelcomeScreen
                    guide={guide}
                    onExplore={() => setScreen(1)}
                />
            )}
            {screen === 1 && (
                <ConstellationScreen
                    guide={guide}
                    planets={planetsWithPositions}
                    onNavigate={setScreen}
                />
            )}
            {screen === 2 && (
                <ConstellationScreen
                    guide={guide}
                    planets={activityPlanetsWithPositions}
                    onNavigate={setScreen}
                    showWifi={false}
                    screenIndex={2}
                />
            )}
        </div>
    );
}

export default GuestPage;