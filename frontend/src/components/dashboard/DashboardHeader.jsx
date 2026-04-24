import Button from '../ui/Button.jsx';

function DashboardHeader({ onLogout }) {
    return (
        <div style={{
            background: 'var(--surface)',
            borderBottom: '1px solid var(--n100)',
            padding: '12px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
        }}>
            {/* Logo */}
            <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 20,
                fontWeight: 700,
                color: 'var(--primary)',
                letterSpacing: '-0.02em',
            }}>
                Home<span style={{ color: 'var(--accent)' }}>Guide</span>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Button variant='ghost' size='sm' onClick={onLogout}>
                    Se déconnecter
                </Button>
            </div>
        </div>
    );
}

export default DashboardHeader;