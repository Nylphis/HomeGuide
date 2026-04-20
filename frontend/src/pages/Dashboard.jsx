import { Children, useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios.js';
import PropertyForm from '../components/PropertyForm.jsx';
import SectionList from '../components/SectionList.jsx';
import SectionForm from '../components/SectionForm.jsx';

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
            const sectionsRes = await api.get('/sections');
            setSections(sectionsRes.data.sections);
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

    const updateSectionInTree = (sections, updated) => {
        return sections.map((section) => {
            if (section.id === updated.id) {
                // On trouve la section et on la remplace en gardant ses enfants
                return {...updated, children: section.children};
            }
            if (section.children && section.children.length > 0) {
                // On parcourt les enfants
                return {
                    ...section, children: updateSectionInTree(section.children, updated)
                };
            }
            return section;
        });
    };

    const addSectionToTree = (sections, newSection) => {
        // Si pas de parents, alors section principale
        if (!newSection.parentId) {
            return [...sections, newSection];
        }

        // Possède un parent : on la place au bon endroit dans la hiérarchie
        return sections.map((section) => {
            if (section.id === newSection.parentId) {
                return {
                    ...section, children: [...(section.children || []), newSection]
                };
            }
            if (section.children && section.children.length > 0) {
                return {
                    ...section, children: addSectionToTree(section.children, newSection)
                };
            }
            return section;
        });
    };

    if (loading) return <p>Chargement...</p>;

    return (
        <div>
            <div>
                <h1>Dashboard</h1>
                <button onClick={handleLogout}>Se déconnecter</button>
            </div>

            {/* PropertyForm reçoit la propriété actuelle et une fonction pour la mettre à jour */}
            <PropertyForm
                property={property}
                onSave={(updateProperty) => setProperty(updateProperty)}
            />

            {property && (
                <>
                    {/* SectionList reçoit les sections et des fonctions pour les modifier */}
                    <SectionList
                        sections={sections}
                        onDelete={(id) => setSections(sections.filter(s => s.id !== id))}
                        onUpdate={(updated) => setSections(updateSectionInTree(sections, updated))}
                    />
                    <SectionForm
                        sections={sections}
                        onSave={(newSection) => setSections(addSectionToTree(sections, newSection))}
                    />
                </>
            )}
        </div>
    );
}

export default Dashboard;