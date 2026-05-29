import { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import api from '../../../api/axios.js';
import Input from '../../ui/Input.jsx'

// Fix îcone Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function SuggestionItem({suggestion, isLast, onSelect}) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onMouseDown={() => onSelect(suggestion)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                padding: '10px 16px',
                fontFamily: 'var(--font-body)',
                fontSize: 13,
                color: 'var(--text)',
                background: hovered ? 'var(--accent-light)' : 'var(--surface)',
                borderBottom: isLast ? 'none' : '1px solid var(--n100)',
                cursor: 'pointer',
                transition: 'background 0.15s',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
            }}
        >
            <span style={{ fontSize: 14, flexShrink: 0 }}>📍</span>
            {suggestion.display_name}
    </div>
    );
}

// Composant interne pour recentrer la carte quand lat/lng changent
function MapUpdater({lat, lng}) {
    const map = useMap();
    useEffect(() => {
        if (lat & lng) map.setView([lat, lng], 14);
    }, [lat, lng]);
    return null;
}

function Step2Location({ data, onSave, saving }) {
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [country, setCountry] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [latitude, setLatitude] = useState(null);
    const [longitude, setLongitude] = useState(null);

    // Suggestion Nominatim (auto completion)
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const debounceRef = useRef(null);
    const isPrefilledRef = useRef(false);

    // Préremplissage si la propriété existe déjà
    useEffect(() => {
        if (data) {
            isPrefilledRef.current = true;
            setAddress(data.address || '');
            setCity(data.city || '');
            setCountry(data.country || '');
            setPostalCode(data.postalCode || '');
            setLatitude(data.latitude || null);
            setLongitude(data.longitude || null);
            setQuery([data.address, data.postalCode, data.city, data.country].filter(Boolean).join(', '));
            setSuggestions([]);
            setShowSuggestions(false);
        }
    }, [data?.id]);

    // Appel Nominatim avec debounce (délais entre chaque appel)
    useEffect(() => {

        if (isPrefilledRef.current) {
            isPrefilledRef.current = false;
            return;
        }

        if (query.length < 3) {
            setSuggestions([]);
            return;
        }

        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(async () => {
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&q=${encodeURIComponent(query)}`);
                const data = await res.json();
                setSuggestions(data);
                if (isFocused) setShowSuggestions(true);
            }

            catch (error) {
                console.error('Erreur Nominatim', error);
            }
        }, 300);

        return () => clearTimeout(debounceRef.current);
    }, [query]);

    // Sélection d'une suggestion
    const handleSelectSuggestion = async (suggestion) => {
        const houseNumber = suggestion.address?.house_number || '';
        const road = suggestion.address?.road || '';
        const newAddress = [houseNumber, road].filter(Boolean).join(' ');
        const newCity       = suggestion.address?.city
                            || suggestion.address?.town
                            || suggestion.address?.village
                            || '';
        const newCountry    = suggestion.address?.country || '';
        const newLat        = parseFloat(suggestion.lat);
        const newLng        = parseFloat(suggestion.lon);

        const postalCode = suggestion.address?.postcode || '';
        const displayQuery = [newAddress, postalCode, newCity, newCountry].filter(Boolean).join(', ');
        setQuery(displayQuery);

        setAddress(newAddress);
        setPostalCode(postalCode);
        setCity(newCity);
        setCountry(newCountry);
        setLatitude(newLat);
        setLongitude(newLng);
        setSuggestions([]);
        setShowSuggestions(false);

        // Autosave immédiat si la propriété existe déjà
        if (data) {
            try {
                await api.put('/property', {
                    address: newAddress,
                    postalCode,
                    city: newCity,
                    country: newCountry,
                    latitude: newLat,
                    longitude: newLng,
                });
            }

            catch (error) {
                console.error('Erreur autosave location', error);
            }
        }
    };

    // Submit
    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({address, postalCode, city, country, latitude, longitude});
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
            }}>
            <div style={{
                background: 'var(--surface)',
                borderRadius: 'var(--radius-lg)',
                padding: '36px 40px',
                width: '100%',
                maxWidth: 820,
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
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
                        LOCATION
                    </h1>
                    <span style={{
                        marginLeft: 16,
                        fontSize: 14,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                        verticalAlign: 'middle',
                    }}>
                        Step 2 of 7
                    </span>
                    <p style={{
                        marginTop: 8,
                        fontSize: 15,
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        color: 'var(--text)',
                    }}>
                        Where is your property located ?
                    </p>
                </div>

                {/* Champ adresse + suggestions */}
                <div style={{ position: 'relative' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        height: 52,
                        padding: '0 18px',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--accent)',
                        background: 'var(--accent-light)',
                        cursor: 'text',
                    }}
                        onClick={() => document.getElementById('address-input').focus()}
                    >
                        <span style={{ fontSize: 22, flexShrink: 0 }}>📍</span>
                        <input
                            id="address-input"
                            type="text"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            onClick={() => {setIsFocused(true); setShowSuggestions(suggestions.length > 0);}}
                            onBlur={() => {setTimeout(() => {setIsFocused(false); setShowSuggestions(false);}, 150);}}
                            placeholder="Type your address here"
                            style={{
                                flex: 1,
                                border: 'none',
                                background: 'transparent',
                                outline: 'none',
                                fontSize: 15,
                                fontFamily: 'var(--font-body)',
                                fontStyle: 'italic',
                                fontWeight: 300,
                                color: 'var(--text)',
                            }}
                        />
                    </div>

                    {/* Dropdown suggestions */}
                    {showSuggestions && suggestions.length > 0 && (
                        <div style={{
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            right: 0,
                            marginTop: 4,
                            background: 'var(--surface)',
                            border: '1px solid var(--n200)',
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: 'var(--shadow-md)',
                            zIndex: 100,
                            overflow: 'hidden',
                        }}>
                            {suggestions.map((s, i) => (
                                <SuggestionItem
                                    key={s.place_id}
                                    suggestion={s}
                                    isLast={i === suggestions.length - 1}
                                    onSelect={handleSelectSuggestion}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Carte Leaflet */}
                <div style={{
                    width: '100%',
                    height: 340,
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--accent)',
                    overflow: 'hidden',
                    position: 'relative',
                    zIndex: 0,
                }}>
                    <MapContainer
                        center={latitude && longitude ? [latitude, longitude] : [46.603354, 1.888334]}
                        zoom={latitude && longitude ? 14 : 5}
                        style={{ width: '100%', height: '100%' }}
                        zoomControl={true}
                        scrollWheelZoom={false}
                    >
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        />
                        {latitude && longitude && (
                            <Marker position={[latitude, longitude]} />
                        )}
                        <MapUpdater lat={latitude} lng={longitude} />
                    </MapContainer>
                </div>
            </div>
        </form>
    );
}

export default Step2Location;