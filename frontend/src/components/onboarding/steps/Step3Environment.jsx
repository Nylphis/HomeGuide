import { useState, useEffect } from "react";
import api from '../../../api/axios.js';

const ENVIRONMENTS = [
    {value: 'CAMPAIGN', label: 'Campaign', icon: '🏡'},
    {value: 'MOUNTAIN', label: 'Mountain', icon: '⛰️'},
    {value: 'SEASIDE',  label: 'Seaside', icon: '🌊'},
    {value: 'LAKE',     label: 'Lake', icon: '🚤'},
    {value: 'CITY',     label: 'City', icon: '🏢'},
    {value: 'VILLAGE',  label: 'Village', icon: '🏘️'},
    {value: 'ISOLATED', label: 'Isolated location', icon: '🏝️'},
    {value: 'ISLAND',   label: 'Island', icon: '🏝️'},
];

function Step3Environment({data, onSave, saving}) {
    const [environments, setEnvironments] = useState([]);

    // Préremplissage si la propriété existe déjà
    useEffect(() => {
        if (data?.environments) {
            setEnvironments(data.environments);
        }
    }, [data?.id]);

    // Toggle d'un environment (ajoute ou retire la sélection)
    const handleToggle = (value) => {
        setEnvironments(prev => prev.includes(value) ? prev.filter(e => e !== value) : [...prev, value]);
    };
}

export default Step3Environment;