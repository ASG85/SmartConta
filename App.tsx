import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { CreditCards } from './pages/CreditCards';
import { Billing } from './pages/Billing';
import { Transactions } from './pages/Transactions';
import { Reports } from './pages/Reports';
import { Transfers } from './pages/Transfers';
import { Budgets } from './pages/Budgets';
import { Settings } from './pages/Settings';
import { Import } from './pages/Import';
import { Goals } from './pages/Goals';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'cards':
        return <CreditCards />;
      case 'billing':
        return <Billing />;
      case 'transactions':
        return <Transactions />;
      case 'reports':
        return <Reports />;
      case 'transfers':
        return <Transfers />;
      case 'budgets':
        return <Budgets />;
      case 'goals': // New route
        return <Goals />;
      case 'settings':
        return <Settings />;
      case 'import': 
        return <Import />; 
      case 'accounts':
        return (
          <div className="flex flex-col items-center justify-center h-96 text-center p-8 border-2 border-dashed border-zinc-200 rounded-xl">
             <div className="bg-zinc-100 p-4 rounded-full mb-4">
               <span className="text-2xl">🏦</span>
             </div>
             <h2 className="text-xl font-bold text-zinc-900">Gestão de Contas</h2>
             <p className="text-zinc-500 mt-2 max-w-md">
               Gerencie suas contas bancárias (Corrente, Investimento, Caixa). 
               Esta funcionalidade está simulada no Dashboard e em Transferências.
             </p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={currentTab} onNavigate={setCurrentTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;