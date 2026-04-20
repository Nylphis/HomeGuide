import { useState } from 'react';
import api  from '../api/axios.js';

function SectionForm({ sections, onSave }) {
    const [title, setTitle] = useState('');
    const [parentId, setParentId] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const data = {
                title,
                order: 0,
                parentId: parentId ? parseInt(parentId) : null
            };

            const response = await api.post('/sections', data);
            setSuccess('Section créée');
            setTitle('');
            setParentId('');
            onSave(response.data.section);
        }

        catch (error) {
            setError(error.response?.data?.error || 'Erreur serveur');
        }
    };

    return (
        <div>
            <h2>Ajouter une section</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Titre</label>
                    <input
                        type='text'
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Section parente (optionnel)</label>
                    {/* Le select affiche toutes les sections principales comme options de parent.
                    Si le propriétaire ne choisit pas de parent, la section créée sera une sections principale */}
                    <select
                        value={parentId}
                        onChange={(e) => setParentId(e.target.value)}
                    >
                        <option value=''>Aucune (section principale)</option>
                        {sections.map((section) => (
                            <option key={section.id} value={section.id}>
                                {section.title}
                            </option>
                        ))}
                    </select>
                </div>
                {error && <p>{error}</p>}
                {success && <p>{success}</p>}
                <button type='submit'>Ajouter</button>
            </form>
        </div>
    );
}

export default SectionForm;