import { Hono } from 'hono';
import { cors } from 'hono/cors';

// Type definitions for Cloudflare D1
interface D1Result<T = unknown> {
  results: T[];
  success: boolean;
  error?: string;
  meta: any;
}

interface D1PreparedStatement {
  bind(...values: any[]): D1PreparedStatement;
  first<T = unknown>(colName?: string): Promise<T | null>;
  run<T = unknown>(): Promise<D1Result<T>>;
  all<T = unknown>(): Promise<D1Result<T>>;
}

interface D1ExecResult {
  count: number;
  duration: number;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
  dump(): Promise<ArrayBuffer>;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]>;
  exec(query: string): Promise<D1ExecResult>;
}

// Definição dos tipos do Ambiente (Bindings do Cloudflare)
type Bindings = {
  DB: D1Database;
  API_KEY: string;
};

const app = new Hono<{ Bindings: Bindings }>();

// Middleware
app.use('/*', cors());

// Rota raiz
app.get('/', (c) => c.text('SmartConta 2.0 API Running'));

// --- ROTAS DE USUÁRIOS ---
app.get('/api/users/:email', async (c) => {
  const email = c.req.param('email');
  try {
    const user = await c.env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();
    if (!user) return c.json({ error: 'User not found' }, 404);
    return c.json(user);
  } catch (e) {
    return c.json({ error: 'Database error' }, 500);
  }
});

// --- ROTAS DE ESPAÇOS ---
app.get('/api/spaces/:userId', async (c) => {
  const userId = c.req.param('userId');
  // Busca espaços onde o usuário é membro ou dono
  const query = `
    SELECT s.* FROM spaces s
    JOIN space_members sm ON s.id = sm.space_id
    WHERE sm.user_id = ?
  `;
  const { results } = await c.env.DB.prepare(query).bind(userId).all();
  return c.json(results);
});

// --- ROTAS DE CONTAS ---
app.get('/api/accounts/:spaceId', async (c) => {
  const spaceId = c.req.param('spaceId');
  const { results } = await c.env.DB.prepare('SELECT * FROM accounts WHERE space_id = ?').bind(spaceId).all();
  return c.json(results);
});

// --- ROTAS DE TRANSAÇÕES ---
app.get('/api/transactions/:spaceId', async (c) => {
  const spaceId = c.req.param('spaceId');
  const { results } = await c.env.DB.prepare('SELECT * FROM transactions WHERE space_id = ? ORDER BY date DESC LIMIT 50').bind(spaceId).all();
  return c.json(results);
});

app.post('/api/transactions', async (c) => {
  const body = await c.req.json();
  const { id, space_id, account_id, amount, description, category, date, type, status } = body;
  
  try {
    await c.env.DB.prepare(`
      INSERT INTO transactions (id, space_id, account_id, amount, description, category, date, type, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(id, space_id, account_id, amount, description, category, date, type, status).run();
    
    // Atualizar saldo da conta (lógica simplificada)
    if (type === 'INCOME') {
      await c.env.DB.prepare('UPDATE accounts SET balance = balance + ? WHERE id = ?').bind(amount, account_id).run();
    } else if (type === 'EXPENSE') {
      await c.env.DB.prepare('UPDATE accounts SET balance = balance - ? WHERE id = ?').bind(amount, account_id).run();
    }

    return c.json({ success: true, id });
  } catch (e) {
    return c.json({ error: 'Failed to create transaction' }, 500);
  }
});

// --- ROTAS DE CARTÕES ---
app.get('/api/cards/:spaceId', async (c) => {
  const spaceId = c.req.param('spaceId');
  const { results } = await c.env.DB.prepare('SELECT * FROM credit_cards WHERE space_id = ?').bind(spaceId).all();
  return c.json(results);
});

// --- ROTAS DE METAS (GOALS) ---
app.get('/api/goals/:spaceId', async (c) => {
  const spaceId = c.req.param('spaceId');
  const { results } = await c.env.DB.prepare('SELECT * FROM goals WHERE space_id = ?').bind(spaceId).all();
  return c.json(results);
});

// --- ROTAS DE ORÇAMENTOS ---
app.get('/api/budgets/:spaceId', async (c) => {
  const spaceId = c.req.param('spaceId');
  const { results } = await c.env.DB.prepare('SELECT * FROM budgets WHERE space_id = ?').bind(spaceId).all();
  return c.json(results);
});

export default app;