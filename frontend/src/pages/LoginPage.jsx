import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios.js';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';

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
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
        }}>
            <div style={{
                background: 'var(--surface)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-md)',
                padding: '40px 36px',
                width: '100%',
                maxWidth: 400,
            }}>
                {/* Logo texte */}
                <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 24,
                    fontWeight: 700,
                    color: 'var(--primary)',
                    marginBottom: 8,
                }}>
                    Home<span style={{ color: 'var(--accent)' }}>Guide</span>
                </div>

                <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 13,
                    color: 'var(--muted)',
                    marginBottom: 28,
                }}>
                    Connectez-vous à votre espace propriétaire
                </p>

                <form onSubmit={handleSubmit}>
                    <Input
                        label="Email"
                        type="email"
                        placeholder="votre@email.com"
                        value={email}
                        onChange={setEmail}
                        required
                    />
                    <Input
                        label="Mot de passe"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={setPassword}
                        required
                    />

                    {error && (
                        <p style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 12,
                            color: 'var(--error)',
                            marginBottom: 16,
                        }}>
                            {error}
                        </p>
                    )}

                    <Button type="submit" style={{ width: '100%' }}>
                        Se connecter
                    </Button>
                </form>

                <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 12,
                    color: 'var(--muted)',
                    marginTop: 20,
                    textAlign: 'center',
                }}>
                    Pas encore de compte ?{' '}
                    <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                        S'inscrire
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default LoginPage;