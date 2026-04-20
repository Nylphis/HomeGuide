import { useState } from 'react';
import api  from '../api/axios.js';
import prisma from '../../../backend/src/prismaClient.js';

function PropertyForm({ property, onSave }) {
    // Si property existe, on pré remplit avec son nom, sinon on laisse le champs vide (pareil pour desciption)
    const [name, setName] = useState(property?.name || '');
    const [description, setDescription] = useState(property?.description || '');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showSlugWarning, setShowSlugWarning] = useState(false);

    const nameChanged = property && name !==property.name;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Si c'est une modification et que le nom a changé, on affiche l'avertissement avant de soumettre le nouveau slug
        if (nameChanged && !showSlugWarning) {
            setShowSlugWarning(true);
            return;
        }

        // Si c'est la création, on soumet directement le slug
        if (!property) {
            await submitForm(false);
        }
    };

    const submitForm = async (updateSlug) => {
        try {
            let response;

            if (property) {
                // Propriété existante : on modifie
                response = await api.put('/property', {name, description, updateSlug});
                setSuccess('Propriété mise à jour');
            }
            else {
                // Pas de propriété: on créé
                response = await api.post('/property', {name, description});
                setSuccess('Propriété créé');
            }

            // reset de l'avertissement
            setShowSlugWarning(false);

            // On met à jour le dashboard
            onSave(response.data.property);
        }

        catch (error) {
            setError(error.response?.data?.error || 'Erreur serveur');
        }
    };

    return (
        <div>
            <h2>{property ? 'Ma propriété' : 'Créer ma propriété'}</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nom</label>
                    <input
                        type='text'
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            setShowSlugWarning(false); // reset de l'avertissement
                        }}
                        required
                    />
                </div>
                <div>
                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                {/* Avertissement slug */}
                {showSlugWarning && (
                    <div>
                        <p>Attention, changer le nom peut également changer l'URL de votre bien. Souhaitez-vous :</p>
                        <button type='button' onClick={() => submitForm(false)}>
                            Garder l'ancien URL
                        </button>
                        <button type='button' onClick={() => submitForm(true)}>
                            Changer l'URL et transmettre un nouveau lien à mes invités
                        </button>
                    </div>
                )}

                {error && <p>{error}</p>}
                {success && <p>{success}</p>}

                {property && (
                    <p>URL publique : homeguide.app/v/{property.slug}</p>
                )}

                {/* On cache le bouton de submit quand l'avertissement est affiché */}
                {!showSlugWarning && (
                    <button type='submit'>
                        {property ? 'Mettre à jour' : 'Créer'}
                    </button>
                )}
            </form>
        </div>
    );
}

export default PropertyForm;