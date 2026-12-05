-- price_quotes e index_series são caches compartilhados por todos os usuários.
-- A migration 0002 liberou INSERT/UPDATE para qualquer usuário autenticado: como qualquer
-- pessoa pode criar uma conta, alguém poderia gravar cotações ou taxas falsas e alterar o
-- patrimônio exibido para todo mundo.
-- A partir daqui, só o servidor grava nesse cache, com a chave service_role (que ignora o RLS;
-- veja lib/supabase/admin.ts). Os usuários continuam podendo LER as duas tabelas.

drop policy if exists quotes_insert on public.price_quotes;
drop policy if exists quotes_update on public.price_quotes;
drop policy if exists index_series_insert on public.index_series;
drop policy if exists index_series_update on public.index_series;
