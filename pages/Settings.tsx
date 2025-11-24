import React, { useState } from 'react';
import { Shield, Users, Bell, Lock, FileText, UserPlus } from 'lucide-react';
import { MOCK_AUDIT_LOGS, CURRENT_USER } from '../services/mockData';
import { Button } from '../components/ui/Button';

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'members' | 'audit'>('general');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Configurações</h1>
        <p className="text-zinc-500">Gerencie preferências, segurança e equipe.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('general')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md ${activeTab === 'general' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50'}`}
            >
              <Lock size={18} /> Segurança
            </button>
            <button 
              onClick={() => setActiveTab('members')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md ${activeTab === 'members' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50'}`}
            >
              <Users size={18} /> Membros e Permissões
            </button>
            <button 
              onClick={() => setActiveTab('audit')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md ${activeTab === 'audit' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50'}`}
            >
              <FileText size={18} /> Logs de Auditoria
            </button>
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
          
          {activeTab === 'audit' && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-zinc-900">Logs de Auditoria</h2>
                <Button variant="outline" size="sm">Exportar CSV</Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-zinc-50 border-b border-zinc-200">
                    <tr>
                      <th className="px-4 py-3 font-medium text-zinc-500">Ação</th>
                      <th className="px-4 py-3 font-medium text-zinc-500">Usuário</th>
                      <th className="px-4 py-3 font-medium text-zinc-500">Alvo</th>
                      <th className="px-4 py-3 font-medium text-zinc-500">Data</th>
                      <th className="px-4 py-3 font-medium text-zinc-500">IP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {MOCK_AUDIT_LOGS.map(log => (
                      <tr key={log.id} className="hover:bg-zinc-50">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-zinc-700">{log.action}</td>
                        <td className="px-4 py-3 text-zinc-600">{log.userEmail}</td>
                        <td className="px-4 py-3 text-zinc-600">{log.target}</td>
                        <td className="px-4 py-3 text-zinc-500">{new Date(log.timestamp).toLocaleString('pt-BR')}</td>
                        <td className="px-4 py-3 text-zinc-400 text-xs">{log.ip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'members' && (
            <div className="p-6">
               <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-zinc-900">Membros do Espaço</h2>
                <Button variant="primary" size="sm">
                  <UserPlus size={16} className="mr-2" /> Convidar Membro
                </Button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-zinc-100 rounded-lg">
                  <div className="flex items-center gap-3">
                    <img src={CURRENT_USER.avatarUrl} className="w-10 h-10 rounded-full" alt="User" />
                    <div>
                      <p className="font-medium text-zinc-900">{CURRENT_USER.name} (Você)</p>
                      <p className="text-xs text-zinc-500">{CURRENT_USER.email}</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-bold">OWNER</span>
                </div>
                {/* Mock another member */}
                <div className="flex items-center justify-between p-4 border border-zinc-100 rounded-lg opacity-75">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center font-bold text-zinc-500">JS</div>
                    <div>
                      <p className="font-medium text-zinc-900">João Silva</p>
                      <p className="text-xs text-zinc-500">joao@exemplo.com</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold">MEMBER</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'general' && (
            <div className="p-6 space-y-6">
              <h2 className="text-lg font-semibold text-zinc-900">Segurança da Conta</h2>
              
              <div className="flex items-center justify-between py-4 border-b border-zinc-100">
                <div>
                  <p className="font-medium text-zinc-900">Autenticação de Dois Fatores (2FA)</p>
                  <p className="text-sm text-zinc-500">Adicione uma camada extra de segurança.</p>
                </div>
                <div className="w-11 h-6 bg-zinc-200 rounded-full relative cursor-pointer transition-colors hover:bg-zinc-300">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform"></div>
                </div>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-zinc-100">
                <div>
                  <p className="font-medium text-zinc-900">Alertas de Login</p>
                  <p className="text-sm text-zinc-500">Receba e-mails sobre novos acessos.</p>
                </div>
                <div className="w-11 h-6 bg-green-500 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform"></div>
                </div>
              </div>

              <div className="pt-4">
                 <Button variant="danger" size="sm">Deslogar de todas as sessões</Button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};