import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CreditCard, 
  Wallet, 
  ArrowRightLeft, 
  PieChart, 
  Settings, 
  LogOut, 
  Menu,
  X,
  Building2,
  User,
  Users,
  Target,
  Trophy // Added Trophy icon for Goals
} from 'lucide-react';
import { Space, SpaceType } from '../types';
import { MOCK_SPACES, CURRENT_USER } from '../services/mockData';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onNavigate: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onNavigate }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentSpace, setCurrentSpace] = useState<Space>(MOCK_SPACES[0]);

  const navItems = [
    { id: 'dashboard', label: 'Visão Geral', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transações', icon: ArrowRightLeft },
    { id: 'transfers', label: 'Transferências', icon: ArrowRightLeft, style: 'rotate-45' },
    { id: 'budgets', label: 'Orçamentos', icon: Target },
    { id: 'goals', label: 'Metas', icon: Trophy }, // Added Goals item
    { id: 'accounts', label: 'Contas', icon: Wallet },
    { id: 'cards', label: 'Cartões de Crédito', icon: CreditCard },
    { id: 'reports', label: 'Relatórios', icon: PieChart },
    { id: 'billing', label: 'Planos e Cobrança', icon: Building2 },
    { id: 'settings', label: 'Configurações', icon: Settings },
  ];

  const getSpaceIcon = (type: SpaceType) => {
    switch (type) {
      case SpaceType.BUSINESS: return <Building2 size={16} />;
      case SpaceType.FAMILY: return <Users size={16} />;
      default: return <User size={16} />;
    }
  };

  const getSpaceTypeLabel = (type: SpaceType) => {
    switch (type) {
      case SpaceType.BUSINESS: return 'empresarial';
      case SpaceType.FAMILY: return 'família';
      default: return 'pessoal';
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col md:flex-row font-sans text-zinc-900">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-zinc-200 p-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white">S</div>
          SmartConta
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-zinc-600">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-zinc-200 transform transition-transform duration-200 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight mb-8 text-zinc-900">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white shadow-sm">
              <span className="text-white">S</span>
            </div>
            SmartConta
          </div>

          {/* Space Selector */}
          <div className="mb-6">
            <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 block">Espaço de Trabalho</label>
            <div className="relative group">
              <button className="w-full flex items-center gap-3 p-2 rounded-md hover:bg-zinc-50 border border-zinc-200 text-left transition-colors">
                <div className="p-1.5 bg-zinc-100 rounded-md text-zinc-600">
                  {getSpaceIcon(currentSpace.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{currentSpace.name}</p>
                  <p className="text-xs text-zinc-500 capitalize">{getSpaceTypeLabel(currentSpace.type)}</p>
                </div>
              </button>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors
                    ${isActive 
                      ? 'bg-zinc-100 text-zinc-900' 
                      : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'}
                  `}
                >
                  <Icon size={18} className={`${isActive ? 'text-zinc-900' : 'text-zinc-400'} ${item.style || ''}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="pt-6 border-t border-zinc-100">
            <div className="flex items-center gap-3 p-2">
              <img 
                src={CURRENT_USER.avatarUrl} 
                alt="Profile" 
                className="w-8 h-8 rounded-full bg-zinc-200 object-cover" 
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{CURRENT_USER.name}</p>
                <p className="text-xs text-zinc-500 truncate">{CURRENT_USER.email}</p>
              </div>
              <button className="text-zinc-400 hover:text-zinc-600">
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto h-[calc(100vh-65px)] md:h-screen bg-zinc-50/50">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};