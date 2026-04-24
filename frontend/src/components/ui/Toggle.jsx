function Toggle({ label, checked, onChange }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
                onClick={() => onChange && onChange(!checked)}
                style={{
                    width: 40,
                    height: 22,
                    borderRadius: 11,
                    background: checked ? 'var(--accent)' : 'var(--n200)',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'background 0.25s',
                    flexShrink: 0,
                }}
            >
                <div style={{
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    background: '#FFF',
                    position: 'absolute',
                    top: 3,
                    left: checked ? 21 : 3,
                    transition: 'left 0.25s',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                }} />
            </div>
            {label && (
                <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 12,
                    color: 'var(--text)',
                }}>
                    {label}
                </span>
            )}
        </div>
    );
}

export default Toggle;