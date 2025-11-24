import React from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { MOCK_TRANSACTIONS, MOCK_ACCOUNTS, MOCK_CARDS } from '../services/mockData';
import { TransactionType } from '../types';
import { Button } from '../components/ui/Button';

export const Transactions: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Transações</h1>
          <p className="text-zinc-500">Visualize e gerencie suas atividades financeiras.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Download size={16} className="mr-2" /> Importar CSV/OFX
          </Button>
          <Button variant="primary" size="sm">Nova Transação</Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-lg border border-zinc-200 shadow-sm">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Buscar por descrição, valor..." 
            className="w-full pl-10 pr-4 py-2 border border-zinc-200 rounded-md text-sm focus:ring-2 focus:ring-zinc-900 focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="md">
            <Filter size={16} className="mr-2" /> Filtrar
          </Button>
          <select className="px-3 py-2 border border-zinc-200 rounded-md text-sm bg-white focus:ring-2 focus:ring-zinc-900 outline-none">
            <option>Todas as Contas</option>
            {MOCK_ACCOUNTS.map(a => <option key={a.id}>{a.name}</option>)}
          </select>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-3 font-medium text-zinc-500">Data</th>
                <th className="px-6 py-3 font-medium text-zinc-500">Descrição</th>
                <th className="px-6 py-3 font-medium text-zinc-500">Categoria</th>
                <th className="px-6 py-3 font-medium text-zinc-500">Origem</th>
                <th className="px-6 py-3 font-medium text-zinc-500 text-right">Valor</th>
                <th className="px-6 py-3 font-medium text-zinc-500 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {MOCK_TRANSACTIONS.map((t) => {
                const isExpense = t.type === TransactionType.EXPENSE;
                const source = t.accountId 
                  ? MOCK_ACCOUNTS.find(a => a.id === t.accountId)?.name 
                  : MOCK_CARDS.find(c => c.id === t.creditCardId)?.name;

                return (
                  <tr key={t.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4 text-zinc-600 whitespace-nowrap">{new Date(t.date).toLocaleDateString('pt-BR')}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-zinc-900">{t.description}</div>
                      {t.installmentTotal && (
                        <div className="text-xs text-zinc-500">
                          Parcela {t.installmentNumber}/{t.installmentTotal}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-zinc-100 rounded-md text-xs font-medium text-zinc-600">
                        {t.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-zinc-600">{source || 'Desconhecido'}</td>
                    <td className={`px-6 py-4 font-medium text-right ${isExpense ? 'text-zinc-900' : 'text-green-600'}`}>
                      {isExpense ? '-' : '+'}R$ {t.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`
                        px-2 py-1 rounded-full text-xs font-medium
                        ${t.status === 'PAID' ? 'bg-green-100 text-green-700' : 
                          t.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : 
                          'bg-zinc-100 text-zinc-600'}
                      `}>
                        {t.status === 'PAID' ? 'Pago' : t.status === 'PENDING' ? 'Pendente' : 'Agendado'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {/* Pagination mock */}
        <div className="p-4 border-t border-zinc-200 bg-zinc-50 flex justify-between items-center text-xs text-zinc-500">
           <span>Mostrando 4 de 128 resultados</span>
           <div className="flex gap-2">
             <Button variant="outline" size="sm" disabled>Anterior</Button>
             <Button variant="outline" size="sm">Próximo</Button>
           </div>
        </div>
      </div>
    </div>
  );
};