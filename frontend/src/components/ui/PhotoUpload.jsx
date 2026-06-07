import { useState, useRef } from 'react';
import api from '../../api/axios.js';

function PhotoUpload({ photoUrl, onUpload }) {
    const [uploading, setUploading] = useState(false);
    const inputRef = useRef(null);

    // Déclenche l'input file caché
    const handleClick = () => {
        inputRef.current.click();
    };

    // Upload vers /api/upload et retourne l'URL au parent
    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('image', file);

            const res = await api.post('/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            onUpload(res.data.url);
        }
        catch (error) {
            console.error('Erreur upload photo', error);
        }
        finally {
            setUploading(false);
        }
    };

    return (
        <div>
            {/* Zone de dépôt / aperçu */}
            <div
                onClick={handleClick}
                style={{
                    width: '100%',
                    height: 160,
                    borderRadius: 'var(--radius-lg)',
                    border: `2px dashed ${photoUrl ? 'var(--accent)' : 'var(--n200)'}`,
                    background: photoUrl ? 'transparent' : 'var(--surface-alt)',
                    overflow: 'hidden',
                    position: 'relative',
                    cursor: 'pointer',
                }}
            >
                {photoUrl ? (
                    <img
                        src={photoUrl}
                        alt="Section"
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
                        <span style={{ fontSize: 28, color: 'var(--n400)' }}>☁</span>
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
                    <div
                        style={{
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
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                style={{ display: 'none' }}
                onChange={handleFileChange}
            />
        </div>
    );
}

export default PhotoUpload;