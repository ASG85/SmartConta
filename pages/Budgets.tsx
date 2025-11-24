import React from 'react';
import { Plus, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MOCK_BUDGETS } from '../services/mockData';
import { Button } from '../components/ui/Button';

export const Budgets: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Orçamentos</h1>
          <p className="text-zinc-500">Defina limites e acompanhe seus gastos por categoria.</p>
        </div>
        <Button variant="primary" size="sm">
          <Plus size={16} className="mr-2" /> Novo Orçamento
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_BUDGETS.map((budget) => {
          const percentage = (budget.spent / budget.amount) * 100;
          const isOverLimit = percentage > 100;
          const isNearLimit = percentage > 85 && !isOverLimit;
          
          return (
            <div key={budget.id} className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-zinc-900">{budget.category}</h3>
                  <span className="text-xs text-zinc-500 uppercase tracking-wider">{budget.period === 'MONTHLY' ? 'Mensal' : 'Anual'}</span>
                </div>
                <div className={`p-2 rounded-full ${isOverLimit ? 'bg-red-100 text-red-600' : isNearLimit ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>
                  {isOverLimit ? <AlertTriangle size={20} /> : <CheckCircle2 size={20} />}
                </div>
              </div>

              <div className="mb-2 flex justify-between text-sm">
                <span className="text-zinc-600">Gasto: <strong>R$ {budget.spent}</strong></span>
                <span className="text-zinc-500">Limite: R$ {budget.amount}</span>
              </div>

              <div className="w-full h-3 bg-zinc-100 rounded-full overflow-hidden mb-4">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${isOverLimit ? 'bg-red-500' : isNearLimit ? 'bg-yellow-500' : 'bg-green-500'}`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
              </div>

              <div className="mt-auto flex justify-between items-center text-xs">
                <span className={`${isOverLimit ? 'text-red-600 font-bold' : 'text-zinc-500'}`}>
                  {percentage.toFixed(0)}% utilizado
                </span>
                <span className="text-zinc-400">Reinicia em 15 dias</span>
              </div>
            </div>
          );
        })}
        
        {/* Add New Placeholder */}
        <button className="border-2 border-dashed border-zinc-200 rounded-xl p-6 flex flex-col items-center justify-center text-zinc-400 hover:border-zinc-400 hover:text-zinc-600 transition-colors h-full min-h-[200px]">
          <div className="p-4 bg-zinc-50 rounded-full mb-3">
            <Plus size={24} />
          </div>
          <span className="font-medium">Criar Orçamento</span>
        </button>
      </div>
    </div>
  );
};