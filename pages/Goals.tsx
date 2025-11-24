import React from 'react';
import { Plus, Target, Calendar, TrendingUp } from 'lucide-react';
import { MOCK_GOALS } from '../services/mockData';
import { Button } from '../components/ui/Button';

export const Goals: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Metas Financeiras</h1>
          <p className="text-zinc-500">Planeje seus sonhos e acompanhe o progresso.</p>
        </div>
        <Button variant="primary" size="sm">
          <Plus size={16} className="mr-2" /> Nova Meta
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_GOALS.map((goal) => {
          const percentage = (goal.currentAmount / goal.targetAmount) * 100;
          const remaining = goal.targetAmount - goal.currentAmount;
          
          return (
            <div key={goal.id} className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden flex flex-col group hover:border-zinc-300 transition-all">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-lg bg-zinc-50 flex items-center justify-center text-2xl border border-zinc-100">
                    {goal.icon}
                  </div>
                  {goal.deadline && (
                    <span className="text-xs font-medium text-zinc-500 flex items-center gap-1 bg-zinc-50 px-2 py-1 rounded-md">
                      <Calendar size={12} /> 
                      {new Date(goal.deadline).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-lg text-zinc-900 mb-1">{goal.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-sm font-semibold text-zinc-900">R$ {goal.currentAmount.toLocaleString('pt-BR')}</span>
                  <span className="text-xs text-zinc-500">de R$ {goal.targetAmount.toLocaleString('pt-BR')}</span>
                </div>

                <div className="w-full h-3 bg-zinc-100 rounded-full overflow-hidden mb-2">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${goal.color}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between text-xs text-zinc-500 mb-6">
                  <span>{percentage.toFixed(0)}% completo</span>
                  <span>Faltam R$ {remaining.toLocaleString('pt-BR')}</span>
                </div>

                <Button variant="outline" size="sm" fullWidth className="group-hover:bg-zinc-50">
                  <Plus size={14} className="mr-2" /> Adicionar Valor
                </Button>
              </div>
            </div>
          );
        })}

        {/* Empty State / Add New */}
        <button className="border-2 border-dashed border-zinc-200 rounded-xl p-6 flex flex-col items-center justify-center text-zinc-400 hover:border-zinc-400 hover:text-zinc-600 transition-colors h-full min-h-[250px]">
          <div className="w-12 h-12 bg-zinc-50 rounded-full flex items-center justify-center mb-4 text-zinc-300 group-hover:text-zinc-500">
            <Target size={24} />
          </div>
          <span className="font-medium text-sm">Criar nova meta</span>
          <span className="text-xs text-zinc-400 mt-1">Viagem, Carro, Casa...</span>
        </button>
      </div>

      {/* Projections Panel */}
      <div className="bg-zinc-900 rounded-xl p-6 text-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-lg backdrop-blur-sm">
              <TrendingUp size={24} className="text-green-400" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Projeção de Conquista</h3>
              <p className="text-zinc-400 text-sm">Com seus aportes atuais, você atingirá a meta <strong className="text-white">Viagem Japão</strong> em 4 meses.</p>
            </div>
          </div>
          <Button className="bg-white text-zinc-900 hover:bg-zinc-100 border-none shrink-0">
            Aumentar Aporte Mensal
          </Button>
        </div>
        
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </div>
    </div>
  );
};