import { useState } from 'react';

function Input({ label, placeholder, value, onChange, note, multiline, type = 'text', required }) {
    const [focused, setFocused] = useState(false);

    const inputStyle = {
        width: '100%',
        padding: '10px 13px',
        fontFamily: 'var(--font-body)',
        fontSize: 13,
        color: 'var(--text)',
        background: 'var(--surface)',
        border: `1.5px solid ${focused ? 'var(--accent)' : 'var(--n200)'}`,
        borderRadius: 'var(--radius)',
        outline: 'none',
        boxSizing: 'border-box',
        transition: 'border 0.2s',
        resize: 'vertical',
    };

    return (
        <div style={{ marginBottom: 16 }}>
            {label && (
                <label style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    marginBottom: 5,
                }}>
                    {label}
                </label>
            )}

            {multiline ? (
                <textarea
                    rows={3}
                    value={value}
                    onChange={e => onChange && onChange(e.target.value)}
                    placeholder={placeholder}
                    style={inputStyle}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    required={required}
                />
            ) : (
                <input
                    type={type}
                    value={value}
                    onChange={e => onChange && onChange(e.target.value)}
                    placeholder={placeholder}
                    style={inputStyle}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    required={required}
                />
            )}

            {note && (
                <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 10,
                    color: 'var(--muted)',
                    marginTop: 3,
                }}>
                    {note}
                </div>
            )}
        </div>
    );
}

export default Input;