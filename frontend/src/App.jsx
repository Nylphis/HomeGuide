import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import OnboardingPage from './pages/OnboardingPage.jsx';
import GuestPage from './pages/GuestPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/g/:slug" element={<GuestPage />} />
        <Route path="*" element={<Navigate to="/login" />} />
        <Route path="/onboarding" element={<OnboardingPage/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;