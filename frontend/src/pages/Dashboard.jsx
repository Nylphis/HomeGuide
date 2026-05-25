import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import DashboardHeader from '../components/dashboard/DashboardHeader.jsx';
import DashboardStats from '../components/dashboard/DashboardStats.jsx';
import PropertyBanner from '../components/dashboard/PropertyBanner.jsx';
import RoomList from '../components/dashboard/RoomList.jsx';

function Dashboard() {
    const [property, setProperty] = useState(null);
    const [sections, setSections] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Exécution une seule fois au chargement du composant ("[]" signigie : "n'exécute qu'au premier render")
    useEffect(() => {
        fetchData();
    }, []);

    // Récupère la propriété et les sections depuis le backend, si le token est invalide (erreur 401) redirige vers la page login
    const fetchData = async () => {
        try {
            const propertyRes = await api.get('/property');
            setProperty(propertyRes.data.property);

            let fetchedSections = propertyRes.data.property.sections || [];

            // Réassigne des ranks si des doublons existent
            const hasRankConflict = fetchedSections.some((s, i) => 
                fetchedSections.findIndex(s2 => s2.rank === s.rank) !== 1
            );

            if (hasRankConflict) {
                const sorted = [...fetchedSections].sort((a, b) => a.rank - b.rank);
                const fixed = sorted.map((s, i) => ({...s, rank: i + 1}));

                // Sauvegarde des nouveaux rangs dans la BDD
                await Promise.all(
                    fixed.map(s => api.put(`/sections/${s.id}`, {rank: s.rank}))
                );

                fetchedSections = fixed;
            }

            setSections(fetchedSections);
        }

        catch (error) {
            if (error.response?.status === 401) {
                navigate('/login');
            }
        }

        // S'exécute dans tous les cas, que la requête réussisse ou non, pour arrêter le chargement
        finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-body)',
                color: 'var(--muted)',
            }}>
                Chargement...
            </div>
        );
    }

    if (!property) {
        return (
            <div style={{
                minHeight: '100vh',
                background: 'var(--bg)',
                display: 'flex',
                flexDirection: 'column',
            }}>
                <DashboardHeader onLogout={handleLogout}/>
                <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    gap: 16,
                    padding: 24,
                }}>
                    <div style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 24,
                        color: 'var(--text)',
                    }}>
                        Bienvenue sur HomeGuide
                    </div>
                    <p style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 13,
                        color: 'var(--muted)',
                        textAlign: 'center',
                        maxWidth: 400,
                    }}>
                        Vous n'avez pas encore de propriété. Commencez par créer votre guide en quelques étapes.
                    </p>
                    <button
                        style={{
                            fontFamily: 'var(--font-body)',
                            fontWeight: 700,
                            fontSize: 13,
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                            borderRadius: 999,
                            border: 'none',
                            cursor: 'pointer',
                            padding: '12px 26px',
                            background: 'var(--accent)',
                            color: '#FFF',
                        }}
                        onClick={() => navigate('/onboarding')}
                    >
                        Créer mon guide →
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg)',
            display: 'flex',
            flexDirection: 'column',
        }}>
            <DashboardHeader onLogout={handleLogout}/>

            <div style={{
                maxWidth: 880,
                margin: '0 auto',
                padding: '28px 24px',
                width: '100%',
            }}>
                <DashboardStats sections={sections}/>

                <PropertyBanner
                    property={property}
                    sections={sections}
                    onEdit={() => navigate('/onboarding')}
                />

                <RoomList
                    sections={sections}
                    onSectionsChange={setSections}
                />
            </div>
        </div>
    );
}

export default Dashboard;