import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import OnboardingLayout from "../components/onboarding/OnboardingLayout.jsx";
import Step1Property from "../components/onboarding/steps/Step1Property.jsx";
import Step2Location from "../components/onboarding/steps/Step2Location.jsx";
import Step3Environment from "../components/onboarding/steps/Step3Environment.jsx";
import Step4Sections from "../components/onboarding/steps/Step4Sections.jsx";
import Step5Conveniences from "../components/onboarding/steps/Step5Conveniences.jsx";
import Step6Access from "../components/onboarding/steps/Step6Access.jsx";
import Step7Activities from "../components/onboarding/steps/Step7Activities.jsx";

const STEPS = [
    { id: 1, label: 'Property', icon: '🏠'},
    { id: 2, label: 'Location', icon: '📍'},
    { id: 3, label: 'Environment', icon: '🌊'},
    { id: 4, label: 'Rooms', icon: '🛋'},
    { id: 5, label: 'Conveniences', icon: '⚙️'},
    { id: 6, label: 'Access', icon: '🔑'},
    { id: 7, label: 'Activities', icon: '🍽'},
];

function OnboardingPage() {
    const [property, setProperty] = useState(null);
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false)
    const navigate = useNavigate();

    useEffect(() => {
        fetchProperty();
    }, []);

    const fetchProperty = async () => {
        try {
            const res = await api.get('/property');
            setProperty(res.data.property);
            // Reprendre où le propriétaire en était
            setCurrentStep(res.data.property.onboardingStep || 1)
        }
        
        catch (error) {
            if (error.response?.status === 404) {
                // Pas encore de propriété donc on reste à l'étape 1 avec property = null
                setProperty(null);
                setCurrentStep(1);
            }
            else if (error.response?.status === 401) {
                navigate('/login');
            }
        }

        finally {
            setLoading(false);
        }
    };

    // Appelé par chaque étape quand le propriétaire clique sur "Suivant"
    const handleStepSave = async (stepData) => {
        setSaving(true);
        try {
            let res;
            if (property) {
                // Mise à jour si une propriété existe
                res = await api.put('/property', {
                    ...stepData,
                    onboardingStep: Math.max(property.onboardingStep || 1, currentStep + 1)
                });
            }
            else if (stepData.name) {
                // Si pas de propriété mais un nom, on crée
                res = await api.post('/property', {
                    ...stepData,
                    onboardingStep: 2
                });
            }
            else {
                // Pas de propriété et pas de nom, on avant sans sauvegarder (cas uniquement des placeholders avant les étapes réelles)
                if (currentStep === 7) {
                    navigate('/dashboard');
                }
                else {
                    setCurrentStep(prev => prev + 1)
                }
                setSaving(false);
                return;
            }

            setProperty(res.data.property);

            //Si dernière étape, retour au dashboard
            if (currentStep == 7) {
                navigate('/dashboard');
            }
            else {
                setCurrentStep(prev => prev + 1);
            }
        }

        catch (error) {
            console.error('Erreur sauvegarde étape', error);
        }

        finally {
            setSaving(false);
        }
    };

    const handleStepClick = (stepId) => {
        // Autorise la navigation vers toute étape déjà visitée ou en cours
        if (stepId <= Math.max(currentStep, property?.onboardingStep || 1)) {
            setCurrentStep(stepId);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(prev => prev - 1);
    };

    const stepProps = {data: property, onSave: handleStepSave, saving};

    const renderStep = () => {
        switch (currentStep) {
            case 1: return <Step1Property {...stepProps}/>
            case 2: return <Step2Location {...stepProps}/>
            case 3: return <Step3Environment {...stepProps}/>
            case 4: return <Step4Sections {...stepProps}/>
            case 5: return <Step5Conveniences {...stepProps}/>
            case 6: return <Step6Access {...stepProps}/>
            case 7: return <Step7Activities {...stepProps}/>
            default: return null;
        }
    };

    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-body)',
                color: 'var(--muted)',
            }}>
                Chargement...
            </div>
        );
    }

    return (
        <OnboardingLayout
            steps = {STEPS}
            currentStep = {currentStep}
            maxStep = {Math.max(currentStep, property?.onboardingStep || 1)}
            onStepClick = {handleStepClick}
            onBack = {handleBack}
            onLogout = {() => {
                localStorage.removeItem('token');
                navigate('/login');
            }}
            fullWidth = {currentStep === 4 || currentStep === 7}
        >
            {renderStep()}
        </OnboardingLayout>
    );
}

export default OnboardingPage;