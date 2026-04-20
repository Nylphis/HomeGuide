import { useState } from 'react';
import api  from '../api/axios.js';

// Affiche une section individuelle avec deux modes : Affichage et Edition
// SectionItem est récursif pour afficher les sous-sections
function SectionItem({ section, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(section.title);
    const [error, setError] = useState('');

    const handleUpdate = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await api.put(`/sections/${section.id}`, {
                title,
                order: section.order
            });
            onUpdate(response.data.section);
            setIsEditing(false);
        }
        
        catch (error) {
            setError(error.response?.data?.error || 'Erreur serveur');
        }
    };

    const handleDelete = async () => {
        if (!window.confirm(`Supprimer la section "${section.title}" ?`)) return;

        try {
            await api.delete(`/sections/${section.id}`);
            onDelete(section.id);
        }

        catch (error) {
            setError(error.response?.data?.error || 'Erreur serveur');
        }
    };

    return (
        <div>
            {isEditing ? (
                <form onSubmit={handleUpdate}>
                    <input
                        type='text'
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                    <button type='submit'>Sauvegarder</button>
                    <button type='button' onClick={() => setIsEditing(false)}>Annuler</button>
                    {error && <p>{error}</p>}
                </form>
            ) : (
                <div>
                    <span>{section.title}</span>
                    <button onClick={() => setIsEditing(true)}>Modifier</button>
                    <button onClick={handleDelete}>Supprimer</button>
                </div>
            )}

            {/* Sous-sections */}
            {section.children && section.children.length > 0 && (
                <div style={{ marginLeft: '20px' }}>
                    {section.children.map((child) => (
                        <SectionItem
                            key={child.id}
                            section={child}
                            onDelete={onDelete}
                            onUpdate={onUpdate}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

// Affiche la liste complète en mappant sur les sections
function SectionList({ sections, onDelete, onUpdate }) {
    if (sections.lengh === 0) {
        return <p>Aucune section pour le moment</p>
    }

    return (
        <div>
            <h2>Mes sections</h2>
            {sections.map((section) => (
                <SectionItem
                    key={section.id}
                    section={section}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                />
            ))}
        </div>
    );
}

export default SectionList;