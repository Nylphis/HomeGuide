import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios.js';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';

function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Vérif front avant d'appeler le backend
        if (password != confirm) {
            setError('Les mots de passe ne correspondent pas');
            return;
        }

        try {
            await api.post('/auth/register', { email, password });
            navigate('/login');
        }

        catch (error) {
            setError(error.response?.data?.error || 'Erreur lors de l\'inscription')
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
                    Créez votre espace propriétaire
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
                    <Input
                        label="Confirmer le mot de passe"
                        type="password"
                        placeholder="••••••••"
                        value={confirm}
                        onChange={setConfirm}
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

                    <Button type="submit">S'inscrire</Button>
                </form>

                <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 12,
                    color: 'var(--muted)',
                    marginTop: 20,
                    textAlign: 'center',
                }}>
                    Déjà un compte ?{' '}
                    <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                        Se connecter
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default RegisterPage;