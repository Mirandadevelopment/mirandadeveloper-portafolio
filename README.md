# Redesign 3D Natalino — Allan Miranda, Mirandadeveloper

Reestruturação completa do portfólio `Mirandadevelopment/mirandadeveloper-portafolio`,
no estilo do portfólio do Bilal Gurkan Sanli (cockpit 3D, grafo de nós, PRO MODE)
com clima de Natal. Não é camada por cima: a ordem das seções, a navegação e a
apresentação mudaram; o conteúdo real foi todo mantido.

## O que mudou na estrutura

Nova ordem única: Hero (cockpit) → Mapa de nós → Sobre (dossiê) → Habilidades →
Loja → Projetos → Serviços (atalho) → Processo → FAQ → Sistema → Trajetória →
Depoimentos → Feedback → Contato.

## Duplicações resolvidas

| Duplicação | Antes | Depois |
|---|---|---|
| 21 serviços com preços | Na Loja (cards) E em Serviços (acordeão) | Só na Loja; Serviços virou atalho por área (contagem + preço de entrada calculados do catálogo) que filtra a Loja |
| 6 projetos | Em Projetos (cards) E na Loja (cards) | Projetos ficam no Hangar com likes/stats; a Loja mostra os projetos como vitrine do mesmo catálogo (`store.js`, fonte única) — sem copiar dados |
| Bio/frases repetidas | Hero, Sobre, Sistema e Trajetória repetiam cargo, ADS, Petrobras/Sodexo | Bio completa só no Sobre (dossiê); Hero traz só o essencial; Trajetória conta a história |
| Techs em lista corrida | Marquee com 16 techs + Skills + tags da Loja | Marquee removido; techs vivem em Habilidades e nas tags da Loja |
| Separadores "módulo:" | CodeDivider entre seções | Barra de módulo do cockpit (CSS), um rótulo por seção |

## Interações migradas (nada zerou, nada sumiu)

- **Likes dos projetos (LikeDislike + Supabase):** o componente não foi tocado;
  continua nos cards de Projetos com os mesmos ids `proj-1..6`, mesma tabela
  `portfolio_votes` e mesmo `changePortfolioVote`.
- **Stats públicas (visitas, CVs baixados, cliques, ranking):** `Portfolio.jsx`
  continua chamando `fetchPublicPortfolioStats()` e `recordPortfolioEvent()`
  do mesmo `lib/supabase.js`, sem trocar tabelas, ids ou chaves.
- **Feedback com moderação:** `Feedback.jsx` + `AdminModeration.jsx` não foram
  tocados; continuam na seção `#feedback`, com login, aprovação e as mesmas
  funções do Supabase.
- **Favoritos da Loja:** `QuoteContext.jsx` não foi tocado; mesmas chaves
  `localStorage` (`mirandadeveloper-quote-cart-v2`,
  `mirandadeveloper-favorites-v2`), mesmo carrinho único.
- **Contagens natalinas, neve, selo natalino, Terminal:** mantidos como estavam
  na main (PR #3), só com o gorro reposicionado sobre o retrato.
- **CV:** o download continua registrando `cv_download` no Supabase.

## Arquivos nesta pasta (espelham os caminhos do repo)

- `frontend/src/App.jsx` — nova ordem, PRO MODE, sem Marquee/CodeDivider
- `frontend/src/index.css` — CSS da main + seção "REDESIGN 3D NATALINO"
- `frontend/src/components/Hero.jsx` — cockpit 3D, painéis, PRO MODE, tilt
- `frontend/src/components/CockpitNav.jsx` — NOVO: navegação por nós
- `frontend/src/components/IconTile.jsx` — NOVO: ícone interativo
- `frontend/src/components/Navbar.jsx` — navegação enxuta + PRO MODE
- `frontend/src/components/About.jsx` — dossiê, pilares interativos
- `frontend/src/components/Skills.jsx` — mesma lógica, visual cockpit
- `frontend/src/components/Portfolio.jsx` — mesma lógica, visual cockpit
- `frontend/src/components/Store.jsx` — mesma lógica + filtro via evento
- `frontend/src/components/Services.jsx` — atalho por área + resumo do carrinho
- `frontend/src/components/Process.jsx` — mesma lógica, ícones interativos
- `frontend/src/components/FAQ.jsx` — mesma lógica, visual cockpit

Não mudam nesta etapa (ficam como estão na main): `Feedback.jsx`,
`AdminModeration.jsx`, `LikeDislike.jsx`, `lib/supabase.js`,
`store/QuoteContext.jsx`, `config/store.js`, `Terminal.jsx`,
`Countdown*.jsx`, `Snowfall.jsx`, `QuoteCart.jsx`, `FloatingWhatsApp.jsx`,
`StoreDetail.jsx`, `StoreCard.jsx`, `StoreIcons.jsx`, `Contact.jsx`,
`Footer.jsx`, `Testimonials.jsx`, `Timeline.jsx`, `SystemSection.jsx`.

## Remoção em janeiro (camada natalina)

Tudo que é natalino continua marcado com o comentário `NATALINO`
(neve, pisca-pisca, gorro, contagens, selo, paleta festiva). Para
remover em janeiro, apague as marcas `NATALINO` e os componentes
`Snowfall.jsx`, `Countdown*.jsx`, seguindo o passo a passo que já
está no README da main. O redesign 3D (cockpit, nós, PRO MODE)
fica — ele não é natalino.

## Validação

- Parse com esbuild de todos os JSX entregues: OK.
- CSS compilável com esbuild: OK.
- Build local npm não rodado (restrição do projeto); o `pr-check.yml`
  valida o build no PR — merge só com ele verde.
