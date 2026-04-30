import Button from '../ui/Button.jsx';

function StepPlaceholder({ stepNumber, title, description, onSave, saving }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ name: 'Propriété test'});
    };

    return (
        <form onSubmit={handleSubmit}>
            <div style={{marginBottom: 24}}>
                <h1 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 26,
                    fontWeight: 700,
                    color: 'var(--text)',
                    marginBottom: 8,
                }}>
                    {title}
                </h1>
                <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 13,
                    color: 'var(--muted)',
                }}>
                    {description}
                </p>
            </div>

            {/* Zone de contenu — sera remplacée par le vrai formulaire */}
            <div style={{
                border: '2px dashed var(--n200)',
                borderRadius: 'var(--radius-lg)',
                padding: '48px 24px',
                textAlign: 'center',
                color: 'var(--muted)',
                fontFamily: 'var(--font-body)',
                fontSize: 13,
                marginBottom: 24,
            }}>
                Étape {stepNumber} — maquette à venir
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button type="submit" disabled={saving}>
                    {saving ? 'Sauvegarde...' : 'Étape suivante →'}
                </Button>
            </div>
        </form>
    );
}

export default StepPlaceholder;