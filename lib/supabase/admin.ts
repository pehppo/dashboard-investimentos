import "server-only";

import { createClient } from "@supabase/supabase-js";

// Cliente com a chave service_role, que ignora o RLS. Uso restrito: gravar o cache de dados
// públicos de mercado (price_quotes e index_series), que os usuários não podem alterar.
// O import "server-only" faz o build falhar se este arquivo for parar no código do navegador.
// Sem a chave configurada, devolve null: o app continua funcionando com o cache que já existe.
export function createAdminClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) return null;

  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
