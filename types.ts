export enum AccountType {
  CHECKING = 'CHECKING',
  SAVINGS = 'SAVINGS',
  INVESTMENT = 'INVESTMENT',
  BUSINESS = 'BUSINESS',
  CASH = 'CASH'
}

export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
  TRANSFER = 'TRANSFER'
}

export enum SpaceType {
  PERSONAL = 'PERSONAL',
  FAMILY = 'FAMILY',
  BUSINESS = 'BUSINESS'
}

export enum Role {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
  VIEWER = 'VIEWER'
}

export enum PlanTier {
  FREE = 'FREE',
  PRO = 'PRO',
  PREMIUM = 'PREMIUM',
  BUSINESS = 'BUSINESS'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface Space {
  id: string;
  name: string;
  type: SpaceType;
  ownerId: string;
}

export interface Account {
  id: string;
  spaceId: string;
  name: string;
  type: AccountType;
  balance: number;
  bankName?: string;
  color?: string;
}

export interface CreditCard {
  id: string;
  spaceId: string;
  name: string;
  brand: string; // Visa, Mastercard
  last4: string;
  limit: number;
  closingDay: number;
  dueDay: number;
  currentInvoiceAmount: number;
  availableLimit: number;
  color?: string;
}

export interface Transaction {
  id: string;
  spaceId: string;
  accountId?: string; // Null if paid by credit card
  creditCardId?: string; // Null if paid by account
  amount: number;
  description: string;
  category: string;
  date: string; // ISO date
  type: TransactionType;
  isRecurring: boolean;
  installmentTotal?: number;
  installmentNumber?: number;
  status: 'PENDING' | 'PAID' | 'SCHEDULED';
}

export interface Invoice {
  id: string;
  creditCardId: string;
  month: number;
  year: number;
  amount: number;
  status: 'OPEN' | 'CLOSED' | 'PAID' | 'OVERDUE';
  dueDate: string;
}

export interface Budget {
  id: string;
  spaceId: string;
  category: string;
  amount: number;
  spent: number;
  period: 'MONTHLY' | 'YEARLY';
}

export interface Goal {
  id: string;
  spaceId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
  color: string;
  icon: string; // Lucide icon name or emoji
}

export interface Plan {
  id: PlanTier;
  name: string;
  price: number;
  limits: {
    transactions: number;
    spaces: number;
    members: number;
    cards: number;
  };
  features: string[];
}

export interface AuditLog {
  id: string;
  userId: string;
  userEmail: string;
  action: string;
  target: string;
  timestamp: string;
  ip: string;
}