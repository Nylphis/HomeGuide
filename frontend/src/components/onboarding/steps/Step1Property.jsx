import { useState, useEffect } from "react";
import api from '../../../api/axios.js';
import Input from '../../ui/Input.jsx';

const PROPERTY_TYPES = [
    {value: 'HOUSE',        label: 'House',     icon: '🏡'},
    {value: 'APARTMENT',    label: 'Apartment', icon: '🏢'},
];

function PropertyTypeCard({type, isSelected, onSelect}) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onClick={() => onSelect(type.value)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                height: 52,
                padding: '0 28px',
                borderRadius: 'var(--radius-lg)',
                border: `1px solid ${isSelected ? 'var(--accent)' : 'var(--n200)'}`,
                background: isSelected
                    ? 'var(--accent-light)'
                    : hovered ? 'var(--accent-light)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 15,
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                transition: 'all 0.15s',
                userSelect: 'none',
                opacity: hovered && !isSelected ? 0.75 : 1,
            }}
        >
            <span style={{ fontSize: 22 }}>{type.icon}</span>
            {type.label}
        </div>
    );
}

function Step1Property({data, onSave, saving}) {
    const [name, setName] = useState('');
    const [propertyType, setPropertyType] = useState('HOUSE');
    const [photoUrl, setPhotoUrl] = useState('');
    const [uploading, setUploading] = useState(false);

    // Préremplissage si la propriété existe déjà
    useEffect(() => {
        if (data) {
            setName(data.name || '');
            setPropertyType(data.propertyType || 'HOUSE');
            setPhotoUrl(data.photoUrl || '');
        }
    }, [data?.id]);

    // Autosave du name au blur, uniquement si la propriété existe déjà
    const handleNameBlur = async () => {
        if(!data) return;

        try {
            await api.put('/property', {name});
        }

        catch (error) {
            console.error('Erreur autosave name', error);
        }
    };

    // Autosave propertyType au clic, uniquement si la propriété existe déjà
    const handleTypeSelect = async (value) => {
        setPropertyType(value);
        if (!data) return;
        try {
            await api.put('/property', {propertyType: value});
        }  

        catch (error) {
            console.error('Erreur autosave propertyType', error);
        }
    };

    // Upload de la photo de propriété
    const handlePhotoUpload = async (e) => {
        const file = e.target.files[0];

        if (!file) return;

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('image', file);

            const res = await api.post('/upload', formData, {
                headers: {'Content-Type': 'multipart/form-data'},
            });

            const newPhotoUrl = res.data.url;
            setPhotoUrl(newPhotoUrl);

            // Autosave si la propriété existe déjà
            if (data) {
                await api.put('/property', {photoUrl: newPhotoUrl});
            }
        }

        catch (error) {
            console.error('Erreur upload photo', error);
        }

        finally {
            setUploading(false);
        }
    };

    // OnboardingPage gère POST ou PUT selon data
    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({name, propertyType, photoUrl});
    };

    return (
        <form
            id="onboarding-step-form"
            onSubmit={handleSubmit}
            style={{
                height: '100%',
                overflowY: 'auto',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
                padding: '40px 36px',
            }}
        >
            <div style={{
                background: 'var(--surface)',
                borderRadius: 'var(--radius-lg)',
                padding: '36px 40px',
                width: '100%',
                maxWidth: 820,
                display: 'flex',
                flexDirection: 'column',
                gap: 28,
                boxShadow: 'var(--shadow)',
            }}>
                {/* En-tête */}
                <div>
                    <h1 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 26,
                        fontWeight: 700,
                        color: 'var(--text)',
                        display: 'inline',
                    }}>
                        PROPERTY
                    </h1>
                    <span style={{
                        marginLeft: 16,
                        fontSize: 14,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                        verticalAlign: 'middle',
                    }}>
                        Step 1 of 7
                    </span>
                    <p style={{
                        marginTop: 8,
                        fontSize: 15,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                    }}>
                        Give your property a name and choose its type.
                    </p>
                </div>

                {/* Nom de la propriété */}
                <Input
                    label="Property name"
                    placeholder="e.g. Villa Les Mimosas"
                    value={name}
                    onChange={setName}
                    onBlur={handleNameBlur}
                    required
                />

                {/* Type de propriété */}
                <div>
                    <div style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                        marginBottom: 12,
                    }}>
                        Property type
                    </div>
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 16,
                    }}>
                        {PROPERTY_TYPES.map(type => (
                            <PropertyTypeCard
                                key={type.value}
                                type={type}
                                isSelected={propertyType === type.value}
                                onSelect={handleTypeSelect}
                            />
                        ))}
                    </div>
                </div>

                {/* Photo de la propriété */}
                {data && (
                    <div>
                        <div style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--muted)',
                            marginBottom: 12,
                        }}>
                            Property photo
                        </div>

                        {/* Aperçu ou zone de dépôt */}
                        <div style={{
                            width: '100%',
                            height: 180,
                            borderRadius: 'var(--radius-lg)',
                            border: `2px dashed ${photoUrl ? 'var(--accent)' : 'var(--n200)'}`,
                            background: photoUrl ? 'transparent' : 'var(--surface-alt)',
                            overflow: 'hidden',
                            position: 'relative',
                            cursor: 'pointer',
                        }}
                            onClick={() => document.getElementById('property-photo-input').click()}
                        >
                            {photoUrl ? (
                                <img
                                    src={photoUrl}
                                    alt="Property"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                    }}
                                />
                            ) : (
                                <div style={{
                                    width: '100%',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 8,
                                }}>
                                    <span style={{fontSize: 28, color: 'var(--n400)'}}>☁</span>
                                    <span style={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: 13,
                                        color: 'var(--muted)',
                                    }}>
                                        {uploading ? 'Uploading...' : 'Click to upload a photo'}
                                    </span>
                                </div>
                            )}

                            {/* Overlay au survol si photo existante */}
                            {photoUrl && !uploading && (
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'rgba(42,24,16,0.4)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    opacity: 0,
                                    transition: 'opacity 0.2s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.opacity = 1}
                                    onMouseLeave={e => e.currentTarget.style.opacity = 0}
                                >
                                    <span style={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: 13,
                                        fontWeight: 700,
                                        color: 'white',
                                    }}>
                                        ✎ Change photo
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Input file caché */}
                        <input
                            id="property-photo-input"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            style={{display: 'none'}}
                            onChange={handlePhotoUpload}
                        />
                    </div>
                )}
            </div>
        </form>
    );
}

export default Step1Property;