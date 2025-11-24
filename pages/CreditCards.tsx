import React, { useState } from 'react';
import { CreditCard as CardIcon, Plus, Calendar, AlertCircle, ShoppingBag } from 'lucide-react';
import { MOCK_CARDS } from '../services/mockData';
import { Button } from '../components/ui/Button';

export const CreditCards: React.FC = () => {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Cartões de Crédito</h1>
          <p className="text-zinc-500">Gerencie limites, faturas e parcelamentos.</p>
        </div>
        <Button variant="primary" size="sm">
          <Plus size={16} className="mr-2" /> Novo Cartão
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_CARDS.map((card) => {
          const usedPercentage = ((card.limit - card.availableLimit) / card.limit) * 100;
          const isHighUsage = usedPercentage > 80;

          return (
            <div key={card.id} className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden flex flex-col">
              {/* Card Visual Header */}
              <div className={`p-6 ${card.color || 'bg-zinc-800'} text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 p-32 bg-white opacity-5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <CardIcon size={24} className="opacity-80" />
                  <span className="font-mono text-lg font-bold tracking-widest">{card.brand}</span>
                </div>
                <div className="relative z-10">
                  <div className="text-xs opacity-70 mb-1">Número do Cartão</div>
                  <div className="font-mono text-xl tracking-widest flex items-center gap-2">
                    <span>••••</span><span>••••</span><span>••••</span><span>{card.last4}</span>
                  </div>
                  <div className="flex justify-between mt-4">
                     <div>
                       <div className="text-xs opacity-70">Nome</div>
                       <div className="font-medium text-sm">{card.name}</div>
                     </div>
                     <div className="text-right">
                       <div className="text-xs opacity-70">Limite</div>
                       <div className="font-medium text-sm">R$ {card.limit.toLocaleString('pt-BR')}</div>
                     </div>
                  </div>
                </div>
              </div>

              {/* Card Details Body */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-zinc-500">Limite Disponível</span>
                    <span className="font-semibold text-zinc-900">R$ {card.availableLimit.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${isHighUsage ? 'bg-red-500' : 'bg-green-500'} transition-all duration-500`} 
                      style={{ width: `${usedPercentage}%` }}
                    ></div>
                  </div>
                  {isHighUsage && (
                    <div className="mt-2 flex items-center text-xs text-red-600">
                      <AlertCircle size={12} className="mr-1" /> Alta utilização ({usedPercentage.toFixed(0)}%)
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-t border-zinc-100">
                  <div>
                    <span className="text-xs text-zinc-500 uppercase tracking-wider block mb-1">Fatura Atual</span>
                    <span className="text-lg font-bold text-zinc-900">R$ {card.currentInvoiceAmount.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider block mb-1">Vencimento</span>
                    <span className="text-sm font-medium text-zinc-700 flex items-center justify-end gap-1">
                      <Calendar size={14} /> Dia {card.dueDay}
                    </span>
                  </div>
                </div>

                <div className="mt-auto pt-4 flex gap-2">
                  <Button variant="outline" size="sm" fullWidth>Detalhes</Button>
                  <Button variant="secondary" size="sm" fullWidth>Pagar Fatura</Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature Highlight: Installments Preview */}
      <div className="mt-8 bg-zinc-50 rounded-xl p-6 border border-zinc-200 border-dashed">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white border border-zinc-200 rounded-lg">
             <ShoppingBag className="text-zinc-600" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-medium text-zinc-900">Parcelas Futuras</h3>
            <p className="text-sm text-zinc-500 mt-1 max-w-2xl">
              O SmartConta projeta automaticamente suas despesas futuras com cartão baseadas em compras parceladas.
              Você tem <span className="font-semibold text-zinc-900">R$ 1.250,00</span> agendados para o próximo mês em todos os cartões.
            </p>
            <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="min-w-[140px] p-3 bg-white border border-zinc-200 rounded-md">
                   <div className="text-xs text-zinc-500 uppercase mb-1">Nov 2023</div>
                   <div className="font-bold text-zinc-900">R$ 1.250,00</div>
                   <div className="text-xs text-zinc-400 mt-1">3 itens</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};