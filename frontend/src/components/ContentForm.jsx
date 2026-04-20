import { useState, useEffect, use } from 'react';
import api  from '../api/axios.js';

function ContentForm({ sectionId, contents, onSave, onDelete }) {
    const [body, setBody] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Vérifier si un contenu existe déjà pour cette langue
    const contentExists = (language) => contents.some((c) => c.lang === language);

    useEffect(() => {
        if (contentExists('fr') && !contentExists('en')) {
            setLang('en');
        }
        else if (!contentExists('fr')) {
            setLang('fr');
        }
    }, [contents]);

    const [lang, setLang] = useState(contentExists('fr') ? 'en' : 'fr');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const response = await api.post(`/sections/${sectionId}/content`, {
                body,
                lang
            });

            setSuccess(`Contenu en ${lang === 'fr' ? 'français' : 'anglais'} ajouté`);
            setBody('');
            onSave(response.data.content);
        }

        catch (error) {
            setError(error.response?.data?.error || 'Erreur serveur');
        }
    };

    if (contentExists('fr') && contentExists('en')) {
        return null;
    }

    return (
        <div>
            <h3>Ajouter du contenu</h3>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Langue</label>
                    <select
                        value={lang}
                        onChange={(e) => setLang(e.target.value)}
                    >
                        {!contentExists('fr') && <option value='fr'>Français</option>}
                        {!contentExists('en') && <option value='en'>Anglais</option>}
                    </select>
                </div>
                <div>
                    <label>Contenu</label>
                    <textarea
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        rows={4}
                        required
                    />
                </div>
                {error && <p>{error}</p>}
                {success && <p>{success}</p>}
                <button type='submit'>Ajouter</button>
            </form>
        </div>
    );
}

export default ContentForm;