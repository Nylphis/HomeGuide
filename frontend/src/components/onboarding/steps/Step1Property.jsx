import StepPlaceholder from '../StepPlaceholder.jsx';
export default function Step1Property(props) {
    return <StepPlaceholder stepNumber={1} title="Votre propriété" description="Quel type de bien proposez-vous ?" {...props} />;
}