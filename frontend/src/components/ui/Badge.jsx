function Badge({ children, variant = 'accent' }) {
    const variants = {
        accent:  { background: 'var(--accent-light)', color: 'var(--accent)' },
        success: { background: 'var(--secondary-light)', color: 'var(--success)' },
        rank:    { background: 'var(--primary)', color: '#FFF' },
    };

    const s = variants[variant] || variants.accent;

    return (
        <span style={{
            background: s.background,
            color: s.color,
            fontFamily: 'var(--font-body)',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            padding: '3px 8px',
            borderRadius: 999,
        }}>
            {children}
        </span>
    );
}

export default Badge;