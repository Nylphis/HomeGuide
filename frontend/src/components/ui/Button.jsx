import { useState } from 'react';

function Button({ children, variant = 'primary', size = 'md', onClick, disabled, type = 'button' }) {
    const [hovered, setHovered] = useState(false);

    const base = {
        fontFamily: 'var(--font-body)',
        fontWeight: 700,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        fontSize: size === 'sm' ? 11 : 13,
        borderRadius: 999,
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s',
        padding: size === 'sm' ? '7px 16px' : '12px 26px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        opacity: disabled ? 0.45 : 1,
    };

    const variants = {
        primary: {
            background: hovered ? '#B36A3D' : 'var(--accent)',
            color: '#FFF',
            boxShadow: hovered ? '0 4px 14px rgba(196,121,74,0.35)' : 'none',
        },
        secondary: {
            background: 'transparent',
            color: 'var(--primary)',
            border: '1.5px solid var(--primary)',
        },
        ghost: {
            background: hovered ? 'var(--accent-light)' : 'transparent',
            color: 'var(--accent)',
        },
    };

    return (
        <button
            type={type}
            style={{ ...base, ...variants[variant] }}
            onClick={onClick}
            disabled={disabled}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {children}
        </button>
    );
}

export default Button;