import dotenv from 'dotenv';

dotenv.config();

export const env = {
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
  port: Number(process.env.PORT || 3001),
  appOrigin: process.env.APP_ORIGIN || 'http://localhost:3000',
  adminToken: process.env.ADMIN_TOKEN || 'welcome-admin-demo',
};

export const hasSupabaseConfig = Boolean(env.supabaseUrl && env.supabaseServiceRoleKey);
