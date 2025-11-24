import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Calendar, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_ACCOUNTS, MOCK_CARDS } from '../services/mockData';
import { Button } from '../components/ui/Button';

const data = [
  { name: 'Jan', income: 4000, expense: 2400 },
  { name: 'Fev', income: 3000, expense: 1398 },
  { name: 'Mar', income: 2000, expense: 9800 },
  { name: 'Abr', income: 2780, expense: 3908 },
  { name: 'Mai', income: 1890, expense: 4800 },
  { name: 'Jun', income: 2390, expense: 3800 },
  { name: 'Jul', income: 3490, expense: 4300 },
];

export const Dashboard: React.FC = () => {
  const totalBalance = MOCK_ACCOUNTS.reduce((acc, curr) => acc + curr.balance, 0);
  const totalCardDebt = MOCK_CARDS.reduce((acc, curr) => acc + curr.currentInvoiceAmount, 0);
  const monthlyBurn = 4200; // Mocked average monthly expense
  const runwayMonths = (totalBalance / monthlyBurn).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Visão Geral</h1>
          <p className="text-zinc-500">Bem-vindo de volta, aqui está seu resumo financeiro.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="secondary" size="sm">Exportar Relatório</Button>
           <Button variant="primary" size="sm">Nova Transação</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-zinc-500 text-sm font-medium">Saldo Total</span>
            <div className="p-2 bg-green-50 rounded-lg text-green-600">
              <DollarSign size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900">R$ {totalBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
          <div className="mt-2 text-xs text-green-600 font-medium flex items-center">
            <TrendingUp size={12} className="mr-1" /> +12.5% vs mês anterior
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-zinc-500 text-sm font-medium">Faturas de Cartão</span>
            <div className="p-2 bg-red-50 rounded-lg text-red-600">
              <CreditCardIcon size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900">R$ {totalCardDebt.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
          <div className="mt-2 text-xs text-zinc-500 font-medium flex items-center">
             Vence em 7 dias
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-zinc-500 text-sm font-medium">Runway (Sobrevivência)</span>
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Calendar size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900">{runwayMonths} Meses</div>
          <div className="mt-2 text-xs text-zinc-500 font-medium">
             Baseado na queima de R$ {monthlyBurn}/mês
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-zinc-500 text-sm font-medium">Resultado Líquido (Out)</span>
            <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
              <TrendingUp size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900">R$ 2.450,00</div>
          <div className="mt-2 text-xs text-red-600 font-medium flex items-center">
            <TrendingDown size={12} className="mr-1" /> -5% vs mês anterior
          </div>
        </div>
      </div>

      {/* Charts & AI Insight */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h3 className="text-lg font-semibold text-zinc-900 mb-6">Fluxo de Caixa</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} tickFormatter={(value) => `R$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e4e4e7', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                  formatter={(value: number) => [`R$ ${value}`, 'Valor']}
                />
                <Area type="monotone" dataKey="income" name="Receita" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" name="Despesa" stroke="#ef4444" strokeWidth={2} fillOpacity={0} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm flex flex-col">
          <h3 className="text-lg font-semibold text-zinc-900 mb-4 flex items-center gap-2">
            <span className="text-purple-600">✨</span> Insight Inteligente
          </h3>
          <div className="flex-1 bg-zinc-50 rounded-lg p-4 border border-zinc-100 mb-4">
             <p className="text-sm text-zinc-600 leading-relaxed">
               Com base nos seus hábitos, você está projetado para exceder seu orçamento de <strong>Alimentação</strong> em <strong>15%</strong> este mês.
               Considere reduzir refeições fora para manter seu runway de 4.2 meses.
             </p>
             <div className="mt-4 pt-4 border-t border-zinc-200">
                <p className="text-xs font-semibold text-zinc-500 uppercase mb-2">Próximas Contas</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Adobe Creative Cloud</span>
                    <span className="font-medium">R$ 54,99</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Fatura AWS</span>
                    <span className="font-medium">R$ 124,50</span>
                  </div>
                </div>
             </div>
          </div>
          <Button variant="outline" size="sm" fullWidth>Ver Todos os Insights</Button>
        </div>
      </div>
    </div>
  );
};

// Helper icon
const CreditCardIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect>
    <line x1="2" y1="10" x2="22" y2="10"></line>
  </svg>
);