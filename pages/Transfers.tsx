import React, { useState } from 'react';
import { ArrowRight, ArrowRightLeft, History } from 'lucide-react';
import { MOCK_ACCOUNTS, MOCK_TRANSACTIONS } from '../services/mockData';
import { Button } from '../components/ui/Button';
import { TransactionType } from '../types';

export const Transfers: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [fromAccount, setFromAccount] = useState(MOCK_ACCOUNTS[0].id);
  const [toAccount, setToAccount] = useState(MOCK_ACCOUNTS[1]?.id);

  const pastTransfers = MOCK_TRANSACTIONS.filter(t => t.type === TransactionType.TRANSFER);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Transferências</h1>
        <p className="text-zinc-500">Mova dinheiro entre suas contas PF, PJ ou Família.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transfer Form */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h2 className="text-lg font-semibold text-zinc-900 mb-6 flex items-center gap-2">
            <ArrowRightLeft size={20} className="text-zinc-400" />
            Nova Transferência
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center mb-6">
            {/* From */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">De (Origem)</label>
              <select 
                value={fromAccount}
                onChange={(e) => setFromAccount(e.target.value)}
                className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg focus:ring-2 focus:ring-zinc-900 outline-none"
              >
                {MOCK_ACCOUNTS.map(acc => (
                  <option key={acc.id} value={acc.id}>{acc.name} (R$ {acc.balance})</option>
                ))}
              </select>
            </div>

            {/* Icon */}
            <div className="flex justify-center pt-6">
              <div className="p-2 bg-zinc-100 rounded-full text-zinc-400">
                <ArrowRight size={20} />
              </div>
            </div>

            {/* To */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">Para (Destino)</label>
              <select 
                value={toAccount}
                onChange={(e) => setToAccount(e.target.value)}
                className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg focus:ring-2 focus:ring-zinc-900 outline-none"
              >
                {MOCK_ACCOUNTS.map(acc => (
                  <option key={acc.id} value={acc.id} disabled={acc.id === fromAccount}>
                    {acc.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2 mb-6">
            <label className="text-sm font-medium text-zinc-700">Valor</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">R$</span>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0,00"
                className="w-full pl-10 p-3 text-lg font-semibold bg-white border border-zinc-200 rounded-lg focus:ring-2 focus:ring-zinc-900 outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button size="lg" disabled={!amount || !fromAccount || !toAccount}>
              Confirmar Transferência
            </Button>
          </div>
        </div>

        {/* History Side Panel */}
        <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200 h-fit">
          <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <History size={16} /> Histórico Recente
          </h3>
          <div className="space-y-4">
            {pastTransfers.length > 0 ? pastTransfers.map(t => (
              <div key={t.id} className="flex justify-between items-center p-3 bg-white rounded-lg border border-zinc-200 shadow-sm">
                <div>
                  <p className="font-medium text-sm text-zinc-900">{t.description}</p>
                  <p className="text-xs text-zinc-500">{new Date(t.date).toLocaleDateString('pt-BR')}</p>
                </div>
                <span className="font-semibold text-sm">R$ {t.amount}</span>
              </div>
            )) : (
              <p className="text-sm text-zinc-500 italic">Nenhuma transferência recente.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};