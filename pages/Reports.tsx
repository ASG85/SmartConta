import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { Download, Calendar, Filter } from 'lucide-react';
import { Button } from '../components/ui/Button';

// Mock Data for Reports
const dataByCategory = [
  { name: 'Alimentação', value: 1200, color: '#8b5cf6' },
  { name: 'Transporte', value: 450, color: '#6366f1' },
  { name: 'Lazer', value: 300, color: '#ec4899' },
  { name: 'Serviços', value: 250, color: '#10b981' },
  { name: 'Educação', value: 600, color: '#f59e0b' },
];

const dataMonthlyComparison = [
  { name: 'Jan', PF: 4000, PJ: 2400 },
  { name: 'Fev', PF: 3000, PJ: 1398 },
  { name: 'Mar', PF: 2000, PJ: 9800 },
  { name: 'Abr', PF: 2780, PJ: 3908 },
  { name: 'Mai', PF: 1890, PJ: 4800 },
  { name: 'Jun', PF: 2390, PJ: 3800 },
];

export const Reports: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Relatórios Avançados</h1>
          <p className="text-zinc-500">Análises detalhadas do seu comportamento financeiro.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar size={16} className="mr-2" /> Este Mês
          </Button>
          <Button variant="secondary" size="sm">
            <Download size={16} className="mr-2" /> Exportar PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h3 className="text-lg font-semibold text-zinc-900 mb-6">Gastos por Categoria</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dataByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `R$ ${value}`} />
                <Legend verticalAlign="middle" align="right" layout="vertical" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PF vs PJ Comparison */}
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h3 className="text-lg font-semibold text-zinc-900 mb-6">Comparativo PF x PJ</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dataMonthlyComparison}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `R$${value/1000}k`} />
                <Tooltip 
                  cursor={{ fill: '#f4f4f5' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend />
                <Bar dataKey="PF" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="PJ" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Cash Flow Table Forecast */}
      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-zinc-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-zinc-900">Previsão de Fluxo de Caixa (Próximos 3 meses)</h3>
          <Button variant="ghost" size="sm">Ver Detalhes</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50">
              <tr>
                <th className="px-6 py-3 font-medium text-zinc-500">Mês</th>
                <th className="px-6 py-3 font-medium text-zinc-500">Receita Prevista</th>
                <th className="px-6 py-3 font-medium text-zinc-500">Despesa Fixa</th>
                <th className="px-6 py-3 font-medium text-zinc-500">Faturas Cartão</th>
                <th className="px-6 py-3 font-medium text-zinc-500 text-right">Saldo Projetado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              <tr>
                <td className="px-6 py-4 font-medium text-zinc-900">Novembro 2023</td>
                <td className="px-6 py-4 text-green-600">R$ 8.500,00</td>
                <td className="px-6 py-4 text-zinc-600">R$ 3.200,00</td>
                <td className="px-6 py-4 text-zinc-600">R$ 2.100,00</td>
                <td className="px-6 py-4 text-right font-bold text-zinc-900">R$ 3.200,00</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium text-zinc-900">Dezembro 2023</td>
                <td className="px-6 py-4 text-green-600">R$ 12.000,00</td>
                <td className="px-6 py-4 text-zinc-600">R$ 3.200,00</td>
                <td className="px-6 py-4 text-zinc-600">R$ 2.800,00</td>
                <td className="px-6 py-4 text-right font-bold text-zinc-900">R$ 6.000,00</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium text-zinc-900">Janeiro 2024</td>
                <td className="px-6 py-4 text-green-600">R$ 8.000,00</td>
                <td className="px-6 py-4 text-zinc-600">R$ 3.500,00</td>
                <td className="px-6 py-4 text-zinc-600">R$ 1.500,00</td>
                <td className="px-6 py-4 text-right font-bold text-zinc-900">R$ 3.000,00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};