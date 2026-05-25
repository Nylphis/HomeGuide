function StatCard({ icon, value, label}) {
    return (
        <div style={{
            background: 'var(--surface)',
            borderRadius: 'var(--radius-lg)',
            padding: '16px',
            border: '1px solid var(--n100)',
            boxShadow: 'var(--shadow)',
        }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>{icon}</div>
            <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 24,
                fontWeight: 700,
                color: 'var(--text)',
            }}>
                {value}
            </div>
            <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: 11,
                color: 'var(--muted)',
                marginTop: 2,
            }}>
                {label}
            </div>
        </div>
    );
}

function DashboardStats({ sections }) {
    const totalSections = sections?.length || 0;
    const doneSections = sections?.filter(s => s.contents?.length > 0).length || 0;
    const prioritySections = sections?.filter(s => s.isPriority).length || 0;
    const totalPoints = sections?.reduce((sum, s) => sum + s.contents?.length || 0, 0) || 0;

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 12,
            marginBottom: 24, 
        }}>
            <StatCard
                icon="🏠"
                value={`${doneSections}/${totalSections}`}
                label="Sections complètes"
            />
            <StatCard
                icon="📍"
                value={totalPoints}
                label="Points au total"
            />
            <StatCard
                icon="⭐"
                value={prioritySections}
                label="Sections prioritaires"
            />
            <StatCard
                icon="👀"
                value="0"
                label="Invités cette année"
            />
        </div>
    );
}

export default DashboardStats;