import React, { useState } from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import FormWizard from './components/FormWizard';
import Dashboard from './components/Dashboard';
import LoadingScreen from './components/LoadingScreen';
import StickyNav from './components/StickyNav';
import { 
  calculateFHI, 
  getFHIInterpretation, 
  getMarketOutlook, 
  generateAdvice 
} from './utils/calculations';

function App() {
  const [view, setView] = useState('landing'); // landing, form, loading, dashboard
  const [step, setStep] = useState(1);
  
  const [formData, setFormData] = useState({
    income: '',
    expenses: '',
    debt: '',
    investments: '',
    netWorth: '',
    emergencyMonths: '',
    risk: 50,
    goal: '',
    goalAmount: '',
    goalMonths: ''
  });

  const handleStart = () => {
    setView('form');
    window.scrollTo(0, 0);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      window.scrollTo(0, 0);
    } else {
      setView('loading');
    }
  };

  const handleFormBack = () => {
    setStep(1);
    window.scrollTo(0, 0);
  };

  const handleLoadingComplete = () => {
    setView('dashboard');
    window.scrollTo(0, 0);
  };

  // Calculations for Dashboard
  const income = parseFloat(formData.income) || 0;
  const expenses = parseFloat(formData.expenses) || 0;
  const debt = parseFloat(formData.debt) || 0;
  const investments = parseFloat(formData.investments) || 0;
  const netWorth = parseFloat(formData.netWorth) || 0;
  const emergencyMonths = parseFloat(formData.emergencyMonths) || 0;
  const savings = income - expenses;

  const fhiScore = calculateFHI(income, debt, investments, netWorth, emergencyMonths, expenses);
  const interpretation = getFHIInterpretation(fhiScore);
  const market = getMarketOutlook();
  const advice = generateAdvice(debt, investments, emergencyMonths, income, netWorth, savings);

  return (
    <div className="app-container">
      {view === 'landing' && (
        <>
          <StickyNav onGetStarted={handleStart} />
          <LandingPage onStart={handleStart} />
        </>
      )}

      {view === 'form' && (
        <div className="app-shell">
           <header className="app-header">
            <h1>💰 AI Financial Advisor</h1>
            <p>Let's build your financial profile</p>
          </header>
          <FormWizard 
            step={step}
            formData={formData}
            onChange={handleChange}
            onSubmit={handleFormSubmit}
            onBack={handleFormBack}
          />
        </div>
      )}

      {view === 'loading' && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}

      {view === 'dashboard' && (
        <>
          <StickyNav onGetStarted={() => window.print()} /> {/* Reusing nav for print */}
          <Dashboard 
            fhiScore={fhiScore}
            interpretation={interpretation}
            income={income}
            expenses={expenses}
            debt={debt}
            investments={investments}
            netWorth={netWorth}
            emergencyMonths={emergencyMonths}
            goal={formData.goal}
            goalAmount={formData.goalAmount}
            goalMonths={formData.goalMonths}
            savings={savings}
            market={market}
            advice={advice}
          />
        </>
      )}
    </div>
  );
}

export default App;