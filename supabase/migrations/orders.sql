-- ============================================================
-- Pedidos da loja — Allan Miranda, Mirandadeveloper.
-- Tabela `orders`: todo pedido feito na loja fica registrado aqui,
-- vinculado ao usuário autenticado que comprou (user_id), ANTES de
-- abrir o WhatsApp. O Allan cruza o nº do pedido da mensagem com
-- esta tabela.
--
-- COMO APLICAR (o site NÃO cria a tabela sozinho — precisa do Allan
-- ou de quem tem acesso ao painel do Supabase):
--   1. Abrir o painel do Supabase → SQL Editor → New query.
--   2. Colar este arquivo inteiro e rodar (Run).
--   3. Conferir em Table Editor que a tabela `orders` apareceu.
--   4. Só então o checkout grava pedidos; ANTES disso, o checkout
--      mostra erro e NÃO abre o WhatsApp (fail safe — o cliente não
--      perde o carrinho e tenta de novo depois).
-- Nenhuma chave nova é necessária: o site usa o anonKey que já está
-- em config/site.js; o RLS abaixo protege os dados.
-- ============================================================

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  -- Dono do pedido: o id do usuário autenticado (auth.users). O RLS
  -- garante que o cliente só consiga gravar pedidos com o PRÓPRIO id.
  user_id uuid not null references auth.users (id) on delete cascade,
  customer_name text not null default 'Cliente da loja',
  customer_email text not null default '',
  -- Itens COM os preços do catálogo no momento da compra (jsonb):
  -- [{ id, title, kind, priceValue, billing }]. Os preços são
  -- copiados do catálogo confiável (store.js) pelo site — se o preço
  -- mudar depois, o pedido guarda o valor que valia na hora.
  items jsonb not null default '[]'::jsonb,
  total_one_off numeric(10, 2) not null default 0,
  total_monthly numeric(10, 2) not null default 0,
  priority_item_id text,
  priority_item_title text,
  note text not null default '',
  -- Status do pedido: o cliente cria como 'pending' (aguardando).
  -- O Allan muda o status no painel do Supabase (ou na fase 2, pelo
  -- bot Jarvis) conforme negocia no WhatsApp.
  status text not null default 'pending'
    check (status in ('pending', 'negotiating', 'confirmed', 'paid', 'delivered', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_user_id_idx on public.orders (user_id);
create index if not exists orders_created_at_idx on public.orders (created_at desc);

-- ============================================================
-- Row Level Security (RLS) — a parte que protege os pedidos.
-- ============================================================
alter table public.orders enable row level security;

-- O cliente só VÊ os próprios pedidos (nunca os dos outros).
create policy "Cliente vê só os próprios pedidos"
  on public.orders for select
  to authenticated
  using (auth.uid() = user_id);

-- O cliente só CRIA pedido para si mesmo: o user_id enviado tem que
-- ser o id da sessão (auth.uid()). Nem adianta adulterar o pedido no
-- navegador para colocar o user_id de outra pessoa — o banco recusa.
create policy "Cliente cria pedido só para si mesmo"
  on public.orders for insert
  to authenticated
  with check (auth.uid() = user_id);

-- O cliente NÃO pode alterar nem apagar pedidos (sem UPDATE/DELETE
-- para ele). Só o Allan muda o status, pelo painel do Supabase —
-- o acesso do painel (service_role) não passa pelo RLS.
-- (Se no futuro o site tiver um painel do Allan, criar uma policy de
-- UPDATE usando a função is_admin_user() que o site já usa para a
-- moderação de comentários — NÃO ativar sem testar no painel.)

-- ============================================================
-- Conferência rápida (rodar no SQL Editor depois de aplicar):
--   select count(*) from public.orders;  -- deve dar 0, sem erro
-- E testar no site: finalizar um pedido logado e ver a linha nova
-- aparecer em Table Editor → orders, com o user_id do cliente.
-- ============================================================
