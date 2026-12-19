// Modal de login/cadastro do cliente — Allan Miranda, Mirandadeveloper.
// LOJA GAMER (2026-12-07): conta do cliente com e-mail + senha via
// Supabase Auth (mesmo projeto do site). Abre por requireAuth() quando
// o cliente tenta finalizar um pedido sem estar logado — e, ao entrar,
// a ação pendente continua sozinha (AuthContext).
// — Cadastro: nome + e-mail + senha (mín. 8). Se o Supabase exigir
//   confirmação por e-mail, mostra o aviso em vez de erro.
// — "Esqueci a senha": envia link de acesso por e-mail (sendMagicLink,
//   já existia em lib/supabase.js) — sem inventar fluxo novo.
// — Acessibilidade: fecha com ESC e clique fora, trava a rolagem,
//   move o foco ao abrir e o devolve ao fechar (mesmo padrão do
//   StoreDetail.jsx).
import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../store/AuthContext.jsx'
import { LEGAL_VERSION } from './Legal.jsx'

function translateAuthError(err) {
  const msg = String(err?.message || err || '')
  if (/invalid login credentials/i.test(msg)) return 'E-mail ou senha incorretos. Confira e tente de novo.'
  if (/user already registered|already registered/i.test(msg)) return 'Este e-mail já tem conta. Tente entrar com sua senha.'
  if (/password should be at least/i.test(msg)) return 'A senha precisa ter pelo menos 8 caracteres.'
  if (/invalid email/i.test(msg)) return 'Digite um e-mail válido.'
  if (/email.*confirm/i.test(msg)) return 'Confirme seu e-mail antes de entrar (olhe também o spam).'
  if (/too many requests|rate limit/i.test(msg)) return 'Muitas tentativas — espere um pouco e tente de novo.'
  if (/network|fetch failed|failed to fetch/i.test(msg)) return 'Sem conexão com o servidor. Confira sua internet e tente de novo.'
  // SEGURANÇA: mensagens desconhecidas do servidor NUNCA vão para a
  // tela (podem vazar detalhes internos). Erro genérico sempre.
  return 'Não foi possível continuar. Tente de novo.'
}

export default function AuthModal() {
  const { authModalOpen, authMode, openAuth, closeAuth, login, register, sendResetLink } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)
  const [showReset, setShowReset] = useState(false)
  const [acceptedLegal, setAcceptedLegal] = useState(false)
  const [adultConfirmed, setAdultConfirmed] = useState(false)
  const closeRef = useRef(null)
  const previousFocus = useRef(null)

  const isSignup = authMode === 'signup'

  useEffect(() => {
    if (!authModalOpen) return undefined
    previousFocus.current = document.activeElement
    closeRef.current?.focus()
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') closeAuth() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKey)
      if (previousFocus.current && typeof previousFocus.current.focus === 'function') previousFocus.current.focus()
    }
  }, [authModalOpen, closeAuth])

  // Limpa os campos ao trocar de aba ou reabrir.
  useEffect(() => {
    if (!authModalOpen) return
    setError('')
    setInfo('')
    setBusy(false)
    setShowReset(false)
    setPassword('')
    setConfirmPassword('')
    setAcceptedLegal(false)
    setAdultConfirmed(false)
  }, [authModalOpen, authMode])

  if (!authModalOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setInfo('')
    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail || !password) {
      setError('Preencha e-mail e senha.')
      return
    }
    if (isSignup) {
      if (!name.trim()) {
        setError('Digite seu nome.')
        return
      }
      // Senha mínima de 8 caracteres (mais forte que o mínimo de 6 do
      // Supabase) — conta de compra precisa de senha decente.
      if (password.length < 8) {
        setError('A senha precisa ter pelo menos 8 caracteres.')
        return
      }
      if (password !== confirmPassword) {
        setError('As senhas não coincidem.')
        return
      }
      if (!adultConfirmed) {
        setError('Confirme que você tem 18 anos ou mais, ou que está acompanhado do responsável legal.')
        return
      }
      if (!acceptedLegal) {
        setError('Aceite os Termos de Uso e a Política de Privacidade para criar a conta.')
        return
      }
    }
    setBusy(true)
    try {
      if (isSignup) {
        const result = await register({ name: name.trim(), email: cleanEmail, password, legalVersion: LEGAL_VERSION, acceptedAt: new Date().toISOString(), adultConfirmed })
        if (result?.needsConfirmation) {
          setInfo('Conta criada! Enviamos um link de confirmação para o seu e-mail — abra o link e depois volte para entrar.')
        }
      } else {
        await login({ email: cleanEmail, password })
      }
    } catch (err) {
      setError(translateAuthError(err))
    } finally {
      setBusy(false)
    }
  }

  const handleReset = async (e) => {
    e.preventDefault()
    setError('')
    setInfo('')
    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail) {
      setError('Digite seu e-mail para receber o link de acesso.')
      return
    }
    setBusy(true)
    try {
      await sendResetLink(cleanEmail)
      setInfo('Link de acesso enviado! Abra o e-mail e toque no link para entrar (olhe também o spam).')
    } catch (err) {
      setError(translateAuthError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6" role="presentation" onClick={closeAuth}>
      <div className="absolute inset-0 bg-night-950/85 backdrop-blur-sm" aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-labelledby="auth-title"
        className="modal-pop relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-2xl border border-neon-cyan/25 bg-night-900 p-6 text-slate-200 shadow-2xl shadow-black/60 sm:rounded-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.25em] text-neon-cyan uppercase">Loja do Mirandadeveloper</p>
            <h3 id="auth-title" className="font-display mt-2 text-2xl font-bold text-white">
              {isSignup ? 'Criar sua conta' : 'Entrar na loja'}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {isSignup
                ? 'Sua conta guarda seu carrinho e seus favoritos — e é com ela que você fecha o pedido no WhatsApp.'
                : 'Entre para finalizar seu pedido e negociar direto com o Allan no WhatsApp.'}
            </p>
          </div>
          <button ref={closeRef} type="button" onClick={closeAuth} aria-label="Fechar login"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-night-700 text-slate-300 transition-colors hover:border-neon-cyan/50 hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl border border-night-700 bg-night-800/60 p-1" role="tablist" aria-label="Entrar ou criar conta">
          <button type="button" role="tab" aria-selected={!isSignup} onClick={() => openAuth('login')}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${!isSignup ? 'bg-gradient-to-r from-neon-cyan to-neon-purple text-night-950' : 'text-slate-300 hover:text-white'}`}>
            Entrar
          </button>
          <button type="button" role="tab" aria-selected={isSignup} onClick={() => openAuth('signup')}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${isSignup ? 'bg-gradient-to-r from-neon-cyan to-neon-purple text-night-950' : 'text-slate-300 hover:text-white'}`}>
            Criar conta
          </button>
        </div>

        {showReset ? (
          <form className="mt-6 space-y-4" onSubmit={handleReset}>
            <p className="text-sm text-slate-300">Digite seu e-mail e enviamos um link para você entrar sem senha.</p>
            <div>
              <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase" htmlFor="auth-reset-email">E-mail</label>
              <input id="auth-reset-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com"
                className="mt-2 w-full rounded-lg border border-neon-cyan/20 bg-night-800 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-neon-cyan/70" />
            </div>
            {error && <p role="alert" className="rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</p>}
            {info && <p role="status" className="rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">{info}</p>}
            <button type="submit" disabled={busy}
              className="btn-shine w-full rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3.5 font-semibold text-night-950 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan disabled:opacity-60">
              {busy ? 'Enviando…' : 'Enviar link de acesso'}
            </button>
            <button type="button" onClick={() => { setShowReset(false); setError(''); setInfo('') }}
              className="w-full text-center text-sm font-medium text-neon-cyan transition-colors hover:text-neon-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
              Voltar para o login
            </button>
          </form>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            {isSignup && (
              <div>
                <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase" htmlFor="auth-name">Seu nome</label>
                <input id="auth-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Como posso te chamar?"
                  className="mt-2 w-full rounded-lg border border-neon-cyan/20 bg-night-800 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-neon-cyan/70" />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase" htmlFor="auth-email">E-mail</label>
              <input id="auth-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com"
                className="mt-2 w-full rounded-lg border border-neon-cyan/20 bg-night-800 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-neon-cyan/70" />
            </div>
            <div>
              <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase" htmlFor="auth-password">Senha</label>
              <input id="auth-password" type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={isSignup ? 'Mínimo de 8 caracteres' : 'Sua senha'}
                className="mt-2 w-full rounded-lg border border-neon-cyan/20 bg-night-800 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-neon-cyan/70" />
            </div>
            {isSignup && (
              <div>
                <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase" htmlFor="auth-password-confirm">Confirmar senha</label>
                <input id="auth-password-confirm" type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Repita a senha"
                  className="mt-2 w-full rounded-lg border border-neon-cyan/20 bg-night-800 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-neon-cyan/70" />
              </div>
            )}
            {isSignup && (
              <div className="space-y-3 text-sm text-slate-300">
                <label className="flex items-start gap-3">
                  <input type="checkbox" checked={adultConfirmed} onChange={(e) => setAdultConfirmed(e.target.checked)} className="mt-1 h-4 w-4 accent-cyan-400" />
                  <span>Tenho 18 anos ou mais, ou estou acompanhado de pai, mãe ou responsável legal.</span>
                </label>
                <label className="flex items-start gap-3">
                  <input type="checkbox" checked={acceptedLegal} onChange={(e) => setAcceptedLegal(e.target.checked)} className="mt-1 h-4 w-4 accent-cyan-400" />
                  <span>Li e aceito os <a href="#termos" onClick={closeAuth} className="text-neon-cyan underline">Termos de Uso</a> e a <a href="#privacidade" onClick={closeAuth} className="text-neon-cyan underline">Política de Privacidade</a> (versão {LEGAL_VERSION}).</span>
                </label>
              </div>
            )}
            {error && <p role="alert" className="rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</p>}
            {info && <p role="status" className="rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">{info}</p>}
            <button type="submit" disabled={busy}
              className="btn-shine w-full rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3.5 font-semibold text-night-950 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan disabled:opacity-60">
              {busy ? 'Aguarde…' : isSignup ? 'Criar minha conta' : 'Entrar'}
            </button>
            {!isSignup && (
              <button type="button" onClick={() => { setShowReset(true); setError(''); setInfo('') }}
                className="w-full text-center text-sm font-medium text-neon-cyan transition-colors hover:text-neon-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                Esqueci minha senha
              </button>
            )}
          </form>
        )}

        <p className="mt-5 text-center text-xs leading-relaxed text-slate-500">
          Ao entrar, seu carrinho e seus favoritos ficam salvos na sua conta. Sem pagamento no site: o pedido vai para o WhatsApp do Allan, onde vocês negociam valores e prazos.
        </p>
      </div>
    </div>
  )
}
