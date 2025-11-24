import { Account, AccountType, CreditCard, PlanTier, Space, SpaceType, Transaction, TransactionType, User, Budget, AuditLog, Goal } from '../types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'alex.rivera@exemplo.com',
  avatarUrl: 'https://picsum.photos/200'
};

export const MOCK_SPACES: Space[] = [
  { id: 's1', name: 'Finanças Pessoais', type: SpaceType.PERSONAL, ownerId: 'u1' },
  { id: 's2', name: 'Rivera Design Studio', type: SpaceType.BUSINESS, ownerId: 'u1' },
];

export const MOCK_ACCOUNTS: Account[] = [
  { id: 'a1', spaceId: 's1', name: 'Conta Corrente Principal', type: AccountType.CHECKING, balance: 4520.50, bankName: 'Nubank', color: 'bg-purple-600' },
  { id: 'a2', spaceId: 's1', name: 'Reserva de Emergência', type: AccountType.INVESTMENT, balance: 12000.00, bankName: 'XP', color: 'bg-yellow-500' },
  { id: 'a3', spaceId: 's2', name: 'Conta Empresarial', type: AccountType.BUSINESS, balance: 8400.20, bankName: 'Inter', color: 'bg-orange-500' },
];

export const MOCK_CARDS: CreditCard[] = [
  { 
    id: 'cc1', 
    spaceId: 's1', 
    name: 'Nubank Ultravioleta', 
    brand: 'Mastercard', 
    last4: '8842', 
    limit: 20000, 
    closingDay: 25, 
    dueDay: 5, 
    currentInvoiceAmount: 3450.20, 
    availableLimit: 16549.80,
    color: 'bg-purple-800'
  },
  { 
    id: 'cc2', 
    spaceId: 's2', 
    name: 'Amex Business', 
    brand: 'American Express', 
    last4: '1002', 
    limit: 50000, 
    closingDay: 10, 
    dueDay: 20, 
    currentInvoiceAmount: 1250.00, 
    availableLimit: 48750.00,
    color: 'bg-slate-700'
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', spaceId: 's1', accountId: 'a1', amount: 3500, description: 'Projeto Freelance', category: 'Receita', date: '2023-10-01', type: TransactionType.INCOME, isRecurring: false, status: 'PAID' },
  { id: 't2', spaceId: 's1', accountId: 'a1', amount: 120, description: 'Supermercado', category: 'Alimentação', date: '2023-10-03', type: TransactionType.EXPENSE, isRecurring: false, status: 'PAID' },
  { id: 't3', spaceId: 's1', creditCardId: 'cc1', amount: 4500, description: 'MacBook Air (1/10)', category: 'Eletrônicos', date: '2023-10-05', type: TransactionType.EXPENSE, isRecurring: false, installmentTotal: 10, installmentNumber: 1, status: 'PAID' },
  { id: 't4', spaceId: 's2', accountId: 'a3', amount: 800, description: 'Aluguel Escritório', category: 'Operacional', date: '2023-10-05', type: TransactionType.EXPENSE, isRecurring: true, status: 'SCHEDULED' },
  { id: 't5', spaceId: 's1', accountId: 'a1', amount: 500, description: 'Transferência para Investimento', category: 'Transferência', date: '2023-10-06', type: TransactionType.TRANSFER, isRecurring: false, status: 'PAID' },
  { id: 't6', spaceId: 's1', accountId: 'a1', amount: 150, description: 'Jantar', category: 'Lazer', date: '2023-10-07', type: TransactionType.EXPENSE, isRecurring: false, status: 'PAID' },
];

export const MOCK_BUDGETS: Budget[] = [
  { id: 'b1', spaceId: 's1', category: 'Alimentação', amount: 1500, spent: 1250, period: 'MONTHLY' },
  { id: 'b2', spaceId: 's1', category: 'Lazer', amount: 500, spent: 550, period: 'MONTHLY' },
  { id: 'b3', spaceId: 's1', category: 'Transporte', amount: 800, spent: 300, period: 'MONTHLY' },
  { id: 'b4', spaceId: 's2', category: 'Operacional', amount: 5000, spent: 4200, period: 'MONTHLY' },
];

export const MOCK_GOALS: Goal[] = [
  { id: 'g1', spaceId: 's1', name: 'Viagem Japão', targetAmount: 25000, currentAmount: 8500, deadline: '2024-12-01', color: 'bg-pink-500', icon: '✈️' },
  { id: 'g2', spaceId: 's1', name: 'Reserva Emergência', targetAmount: 30000, currentAmount: 12000, color: 'bg-emerald-500', icon: '🛡️' },
  { id: 'g3', spaceId: 's1', name: 'Trocar Carro', targetAmount: 80000, currentAmount: 15000, deadline: '2025-06-01', color: 'bg-blue-600', icon: '🚗' },
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 'l1', userId: 'u1', userEmail: 'alex.rivera@exemplo.com', action: 'LOGIN', target: 'Sistema', timestamp: '2023-10-10T09:00:00Z', ip: '201.12.34.56' },
  { id: 'l2', userId: 'u1', userEmail: 'alex.rivera@exemplo.com', action: 'CREATE_TRANSACTION', target: 'Transação #t6', timestamp: '2023-10-10T09:15:00Z', ip: '201.12.34.56' },
  { id: 'l3', userId: 'u1', userEmail: 'alex.rivera@exemplo.com', action: 'UPDATE_BUDGET', target: 'Orçamento Alimentação', timestamp: '2023-10-09T14:20:00Z', ip: '201.12.34.56' },
];

export const PLANS = [
  {
    id: PlanTier.FREE,
    name: 'Iniciante',
    price: 0,
    limits: { transactions: 50, spaces: 1, members: 1, cards: 1 },
    features: ['Dashboard Básico', '1 Espaço', 'Importação Manual']
  },
  {
    id: PlanTier.PRO,
    name: 'Pro',
    price: 29,
    limits: { transactions: 500, spaces: 2, members: 2, cards: 3 },
    features: ['Relatórios Avançados', 'Cartões de Crédito', 'Sincronização Bancária (OFX)']
  },
  {
    id: PlanTier.BUSINESS,
    name: 'Empresarial',
    price: 89,
    limits: { transactions: 10000, spaces: 5, members: 10, cards: 10 },
    features: ['Logs de Auditoria', 'Gestão de Permissões', 'Suporte Prioritário', 'Acesso à API']
  }
];