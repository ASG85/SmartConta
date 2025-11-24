import React from 'react';
import { Check, Zap, Shield, Globe } from 'lucide-react';
import { PLANS, MOCK_SPACES } from '../services/mockData';
import { Button } from '../components/ui/Button';
import { PlanTier } from '../types';

export const Billing: React.FC = () => {
  const currentPlan = PlanTier.PRO; // Mock current plan

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-zinc-900 mb-2">Planos e Preços</h1>
        <p className="text-zinc-500">
          Escale sua gestão financeira com nossos planos flexíveis. 
          Faça upgrade a qualquer momento conforme suas necessidades crescem.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {PLANS.map((plan) => {
          const isCurrent = currentPlan === plan.id;
          const isPopular = plan.id === PlanTier.PRO;

          return (
            <div 
              key={plan.id} 
              className={`
                relative bg-white rounded-2xl p-8 shadow-sm flex flex-col
                ${isCurrent ? 'ring-2 ring-zinc-900' : 'border border-zinc-200'}
                ${isPopular && !isCurrent ? 'border-purple-200 shadow-md' : ''}
              `}
            >
              {isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Mais Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-zinc-900">{plan.name}</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-bold tracking-tight text-zinc-900">R$ {plan.price}</span>
                  <span className="text-zinc-500 ml-1">/mês</span>
                </div>
                <p className="mt-2 text-sm text-zinc-500">
                  {plan.id === PlanTier.FREE ? 'Para quem está começando' : 
                   plan.id === PlanTier.PRO ? 'Para power users e famílias' : 
                   'Para empresas em crescimento'}
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 shrink-0 mr-3" />
                    <span className="text-sm text-zinc-600">{feature}</span>
                  </li>
                ))}
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 shrink-0 mr-3" />
                  <span className="text-sm text-zinc-600">{plan.limits.spaces} Espaços</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 shrink-0 mr-3" />
                  <span className="text-sm text-zinc-600">Até {plan.limits.cards} Cartões</span>
                </li>
              </ul>

              <Button 
                variant={isCurrent ? 'outline' : 'primary'} 
                fullWidth 
                disabled={isCurrent}
              >
                {isCurrent ? 'Plano Atual' : 'Assinar Agora'}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Usage Limits */}
      <div className="max-w-4xl mx-auto bg-white rounded-xl border border-zinc-200 p-8">
        <h2 className="text-lg font-semibold text-zinc-900 mb-6">Uso Atual</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium text-zinc-700">Espaços</span>
              <span className="text-zinc-500">2 / 5</span>
            </div>
            <div className="w-full bg-zinc-100 rounded-full h-2">
              <div className="bg-zinc-900 h-2 rounded-full" style={{ width: '40%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium text-zinc-700">Membros</span>
              <span className="text-zinc-500">3 / 10</span>
            </div>
            <div className="w-full bg-zinc-100 rounded-full h-2">
              <div className="bg-zinc-900 h-2 rounded-full" style={{ width: '30%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium text-zinc-700">Transações</span>
              <span className="text-zinc-500">124 / 500</span>
            </div>
            <div className="w-full bg-zinc-100 rounded-full h-2">
              <div className="bg-zinc-900 h-2 rounded-full" style={{ width: '25%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};