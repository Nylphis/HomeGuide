import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios.js';

function LoginPage() {
    const [email, setEmail] = useState('');
    // email = valeur actuelle
    // setEmail = fonction pour modifier sa valeur
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate(); // rediriger vers le dashboard

    const handleSubmit = async (e) => {
        e.preventDefault(); // empêche le rechargement de la page
        setError('');

        try {
            const response = await api.post('/auth/login', { email, password }); // appelle le backend
            localStorage.setItem('token', response.data.token); // sauvegarde le JWT en local
            navigate('/dashboard'); // redirige vers le dashboard
        }
    
        catch (error) {
            setError('Email ou mot de passe incorrect');
        }
    };

    return (
        <div>
            <h1>Connexion</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Email</label>
                    <input
                        type='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Mot de passe</label>
                    <input
                        type='password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                {error && <p>{error}</p>}
                <button type='submit'>Se connecter</button>
            </form>
            <p>Pas encore de compte ? <Link to='/register'>S'inscrire</Link></p>
        </div>
    );
}

export default LoginPage;