import Button from "../ui/Button.jsx";

function StepCircle({ step, currentStep, maxStep, onClick }) {
    const isDone = step.id < currentStep && maxStep.id <= maxStep;
    const isCurrent = step.id === currentStep;
    const isClickable = step.id <= maxStep;

    const circleStyle = {
        width: 32,
        height: 32,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: isDone ? 14 : isCurrent ? 16 : 12,
        fontWeight: 700,
        cursor: isClickable ? 'pointer' : 'default',
        transition: 'all 0.3s',
        flexShrink: 0,
        // Vert si terminé, orange si en cours, gris si pas commencé
        background: isDone ? 'var(--secondary)' : isCurrent ? 'var(--accent)' : 'var(--n200)',
        color: isDone || isCurrent ? '#FFF' : 'var(--n600)',
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            flexShrink: 0,
        }}
        onClick={() => isClickable && onClick(step.id)}
        >
            <div style={circleStyle}>
                {isDone ? '✓' : isCurrent ? step.icon : step.id}
            </div>
            <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: 9,
                marginTop: 4,
                fontWeight: isCurrent ? 700 : 400,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                color: isDone ? 'var(--secondary)' : isCurrent ? 'var(--accent)' : 'var(--muted)',
            }}>
                {step.label}
            </div>
        </div>
    );
}

function OnboardingLayout({
    steps,
    currentStep,
    maxStep,
    onStepClick,
    onBack,
    onLogout,
    children,
    saving,
}) {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100vh',
            background: 'var(--bg)',
            fontFamily: 'var(--font-body)',
        }}>
            {/* Header */}
            <div style={{
                background: 'var(--surface)',
                borderBottom: '1px solid var(--n100)',
                padding: '12px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
            }}>
                <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 20,
                    fontWeight: 700,
                    color: 'var(--primary)',
                }}>
                    Home<span style={{color: 'var(--accent)'}}>Guide</span>
                </div>
                <Button variant="ghost" size="sm" onClick={onLogout}>
                    Se déconnecter
                </Button>
            </div>

            {/* Stepper */}
            <div style={{
                background: 'var(--surface)',
                borderBottom: '1px solid var(--n100)',
                padding: '14px 24px',
                display: 'flex',
                alignItems: 'center',
                overflowX: 'auto',
                flexShrink: 0,
                gap: 0,
            }}>
                {steps.map((step, i) => (
                    <div
                        key={step.id}
                        style={{display: 'flex', alignItems:'center', flex: i < steps.length - 1 ? 1 : 'none'}}
                    >
                        <StepCircle
                            step={step}
                            currentStep={currentStep}
                            maxStep={maxStep}
                            onClick={onStepClick}
                        />
                        {/* Connecteur entre les étapes */}
                        {i < steps.length - 1 && (
                            <div style={{
                                flex: 1,
                                height: 2,
                                minWidth: 16,
                                marginBottom: 18,
                                background: step.id < currentStep ? 'var(--secondary)' : 'var(--n200)',
                                transition: 'background 0.3s',
                            }}/>
                        )}
                    </div>
                ))}
            </div>

            {/* Contenu de l'étape */}
            <div style={{
                background: 'var(--surface)',
                borderTop: '1px solid var(--n100)',
                padding: '16px 28px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexShrink: 0,
            }}>
                {children}
            </div>

            {/* Footer */}
            <div style={{
                background: 'var(--surface)',
                borderTop: '1px solid var(--n100)',
                padding: '16px 28px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexShrink: 0,
            }}>
                <Button variant="secondary" onClick={onBack} disabled={currentStep === 1}>
                    ← Précédent
                </Button>
                <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 11,
                    color: 'var(--muted)',
                }}>
                    Étape {currentStep} sur {steps.length}
                </span>
                {/* Le bouton suivant est géré par chaque étape via un submit de form */}
                <div id="onboarding-next-portal"/>
            </div>
        </div>
    );
}

export default OnboardingLayout;