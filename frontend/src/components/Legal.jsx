// Privacidade e Termos — Allan Miranda, Mirandadeveloper.
// Blindagem 2026-12-19: documentos públicos, identificação do
// responsável, regras de cobrança e direitos do titular.
import { site } from '../config/site.js'

export const LEGAL_VERSION = '2026-12-19'

const wrap = 'mx-auto max-w-4xl px-6 py-16 text-slate-300'
const h = 'font-display text-3xl font-bold text-white'
const sub = 'mt-8 text-lg font-semibold text-white'
const p = 'mt-3 text-sm leading-relaxed'

export function PrivacySection() {
  return (
    <section id="privacidade" className="relative">
      <div className={wrap}>
        <p className="font-mono text-[11px] tracking-[0.25em] text-neon-cyan uppercase">Documento legal · versão {LEGAL_VERSION}</p>
        <h2 className={`${h} mt-2`}>Política de Privacidade</h2>
        <p className={p}>Responsável: 62.893.074 ALLAN MIRANDA DA ROSA, Mirandadeveloper, microempreendedor individual (MEI), CNPJ 62.893.074/0001-51, em Magé, RJ, Brasil. Contato de privacidade: {site.email} e WhatsApp {site.phone}.</p>
        <h3 className={sub}>Dados coletados</h3>
        <p className={p}>Cadastro: nome, e-mail e senha protegida pelo provedor de autenticação. Pedido: nome, e-mail, itens escolhidos, prioridade e recado. Métricas do site: eventos de visita, clique e download com identificador de sessão, sem nome. Não pedimos CPF, endereço ou dado de pagamento no site.</p>
        <h3 className={sub}>Para que usamos</h3>
        <p className={p}>Criar e proteger sua conta, registrar seu pedido, enviar o orçamento ao WhatsApp do Allan para negociação, responder contato e melhorar o site. Não vendemos seus dados e não usamos seus dados para treinar inteligência artificial. Marketing só com consentimento separado, que hoje não é pedido.</p>
        <h3 className={sub}>Quem trata os dados</h3>
        <p className={p}>Supabase (autenticação, pedidos e métricas), GitHub Pages (hospedagem), Google Fonts (fontes) e WhatsApp/Meta quando você segue para negociar o pedido. Cada empresa trata os dados conforme os próprios termos.</p>
        <h3 className={sub}>Seus direitos</h3>
        <p className={p}>Você pode pedir acesso, correção, exportação e exclusão dos seus dados pelo e-mail {site.email}. Respondemos em até 15 dias. A exclusão da conta apaga ou anonimiza o que a lei permite, mantendo apenas o que houver obrigação legal de guardar.</p>
        <h3 className={sub}>Menores de idade</h3>
        <p className={p}>Cadastro e pedido são para maiores de 18 anos. Menor só com consentimento e acompanhamento de pai, mãe ou responsável legal.</p>
        <h3 className={sub}>Segurança e incidentes</h3>
        <p className={p}>Usamos HTTPS, autenticação com senha protegida pelo provedor e regras de acesso no banco para cada cliente ver só os próprios pedidos. Nenhum sistema é infalível. Se houver incidente com risco relevante, avisaremos os afetados e a ANPD conforme a LGPD.</p>
      </div>
    </section>
  )
}

export function TermsSection() {
  return (
    <section id="termos" className="relative">
      <div className={wrap}>
        <p className="font-mono text-[11px] tracking-[0.25em] text-neon-cyan uppercase">Documento legal · versão {LEGAL_VERSION}</p>
        <h2 className={`${h} mt-2`}>Termos de Uso e de Compra</h2>
        <p className={p}>Vendedor: 62.893.074 ALLAN MIRANDA DA ROSA, Mirandadeveloper, MEI, CNPJ 62.893.074/0001-51, em Magé, RJ, Brasil. Contato: {site.email}, WhatsApp {site.phone}.</p>
        <h3 className={sub}>Como funciona</h3>
        <p className={p}>Os preços do catálogo são valores a partir de, porque cada serviço é personalizado. O preço final, prazo e forma de pagamento são fechados no WhatsApp antes de qualquer cobrança. Não há pagamento dentro do site. Orçamento vale por 7 dias, salvo prazo diferente combinado por escrito.</p>
        <h3 className={sub}>Pagamento, cancelamento e reembolso</h3>
        <p className={p}>Quando houver entrada, ela e o restante são combinados por escrito antes do início. Você pode desistir em até 7 dias da contratação fora de estabelecimento, conforme o Código de Defesa do Consumidor, com devolução do que foi pago pelo serviço ainda não executado. Depois do início, o cancelamento considera o trabalho já entregue e comprovado. Planos mensais podem ser cancelados a qualquer momento pelo WhatsApp ou e-mail, valendo para o ciclo seguinte, sem multa de cancelamento. Reajuste de plano mensal só com aviso de pelo menos 30 dias.</p>
        <h3 className={sub}>Montador de PC e montagem presencial</h3>
        <p className={p}>O Montador de PC é gratuito e mostra valores médios pesquisados, com data, que podem mudar nas lojas. Você compra as peças diretamente na loja escolhida. A montagem presencial é cobrada à parte: trabalho R$ 199, gamer R$ 299 e top de linha a partir de R$ 399, no Rio de Janeiro e região, com deslocamento por corrida de aplicativo ida e volta combinada antes da visita.</p>
        <h3 className={sub}>Produtos de afiliado</h3>
        <p className={p}>Produtos marcados com publicidade levam a lojas parceiras por link de afiliado do Allan, que pode receber comissão sem custo extra para você. Preço, estoque, entrega e garantia são da loja vendedora.</p>
        <h3 className={sub}>Conta e idade</h3>
        <p className={p}>Você é responsável pela sua senha e pelas ações na sua conta. Cadastro para maiores de 18 anos; menor só com responsável legal. Ao criar conta, você aceita estes Termos e a Política de Privacidade, e registramos a versão aceita e a data.</p>
        <h3 className={sub}>Denúncia e direitos autorais</h3>
        <p className={p}>Denúncia de conteúdo ou de direito autoral pelo e-mail {site.email}, com identificação do material e do direito envolvido.</p>
      </div>
    </section>
  )
}
