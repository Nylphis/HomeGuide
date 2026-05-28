import {useAsyncError, useParams} from 'react-router-dom';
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

function ConstellationScreen({guide, planets, onNavigate}) {
    const [selectedPlanet, setSelectedPlanet] = useState(null);
    const [visitedIds, setVisitedIds] = useState(new Set());

    // Nombre de planetes priority
    const priorityPlanets = planets.filter(p => p.isPriority);
    const visitedPriorityCount = priorityPlanets.filter(p => visitedIds.has(p.id)).length;
    const wifiUnlocked = visitedPriorityCount >= priorityPlanets.length && priorityPlanets.length > 0;

    // Ouvre le panel et amrque la planète comme visitée
    const handlePlanetClick = (planet) => {
        setSelectedPlanet(planet);
        setVisitedIds(prev => new Set([...prev, planet.id]));
    };

    // Fond : photo de la propriété (si dispo) ou dégradé
    const backgroundStyle = guide.photoUrl 
        ? {backgroundImage: `url(${guide.photoUrl})`, backgroundSize: 'cover', backgroundPosition: 'center'}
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
                            background: i === 1 ? 'var(--accent)' : '#D9D9D9',
                            cursor: 'pointer',
                            transition: 'background 0.2s',
                        }}
                    />
                ))}
            </div>

            {/* Flèche gauche */}
            <div
                onClick={() => onNavigate(0)}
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
                onClick={() => onNavigate(2)}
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
                const size = isPriority ? 150 : 120;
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
                            fontSize: isPriority ? 64 : 40,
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
        </div>
    );
}

function WelcomeScreen({guide, onExplore}) {
    return (
        <div style={{
            background: '#2A1810',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-body)',
        }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 0,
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
                            📍 {[guide.address, guide.postalCode, guide.city, guide.country?.toUpperCase()].filter(Boolean).join(', ')}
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

    const planets = [
        ...rooms.map(r => ({type: 'ROOM', id: `room-${r.id}`, data: r, isPriority: r.isPriority, label: r.titleEn})),
        ...activities.map(a => ({type: 'ACTIVITY', id: `activity-${a.id}`, data: a, isPriority: a.isPriority, label: a.titleEn})),
        ...(accessSections.length > 0 ? [{type: 'ACCESS', id: 'access', data: accessSections, isPriority: false, label: 'Access'}] : []),
        ...(availableConveniences.length > 0 ? [{type: 'CONVENIENCE', id: 'convenience', data: availableConveniences, isPriority: false, label: 'Conveniences'}] : []),
    ];

    // Calcul les positions en cercle pour chaque planète
    const CIRCLE_RADIUS_PERCENT = 30; //rayon du cercle en % de la scène
    const angleStep = (2 * Math.PI) / planets.length;
    const planetsWithPositions = planets.map((planet, i) => {
        const angle = i * angleStep - Math.PI / 2;
        return {
            ...planet,
            x: 50 + CIRCLE_RADIUS_PERCENT * Math.cos(angle), // % horizontal
            y: 50 + CIRCLE_RADIUS_PERCENT * Math.sin(angle), // % vertical
        };
    });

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
                <p>Placeholder — à venir</p>
            )}
        </div>
    );
}

export default GuestPage;