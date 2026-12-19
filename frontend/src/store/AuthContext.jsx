// Auth do cliente da loja — Allan Miranda, Mirandadeveloper.
// Login/cadastro do CLIENTE com e-mail + senha via Supabase Auth
// (mesmo projeto que o site já usa para likes/stats/feedback —
// lib/supabase.js, sem nenhuma chave nova e sem dependência nova).
// — A sessão do cliente vive em localStorage (persiste entre visitas)
//   e inclui o refresh_token, para renovar o acesso sem pedir senha.
// — NÃO mexe na sessão do admin (Feedback/moderação), que continua
//   em sessionStorage (md-auth-session) com o fluxo próprio dela.
// — requireAuth(ação): se o cliente não está logado, abre o modal de
//   login e executa a ação assim que ele entrar (ex.: finalizar pedido).
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  signUp,
  signIn,
  sendMagicLink,
  fetchUser,
  refreshSession,
  signOut as supabaseSignOut,
  sessionFromAuth,
} from '../lib/supabase.js'

const AuthContext = createContext(null)

const CLIENT_SESSION_KEY = 'md-client-auth-v1'

function readStoredSession() {
  try {
    const raw = window.localStorage.getItem(CLIENT_SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.access_token) return null
    return parsed
  } catch {
    return null
  }
}

function writeStoredSession(session) {
  try {
    if (!session) window.localStorage.removeItem(CLIENT_SESSION_KEY)
    else window.localStorage.setItem(CLIENT_SESSION_KEY, JSON.stringify(session))
  } catch {
    /* armazenamento indisponível: a sessão vive só na aba */
  }
}

function clientSessionFromAuth(data) {
  const base = sessionFromAuth(data)
  return {
    ...base,
    refresh_token: data.refresh_token || null,
    isAdmin: false,
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => readStoredSession())
  const [validating, setValidating] = useState(() => Boolean(readStoredSession()))
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login') // 'login' | 'signup'
  const afterLoginRef = useRef(null)

  // Valida a sessão guardada ao abrir o site: se o access_token
  // expirou, tenta renovar com o refresh_token; se falhar, desloga.
  useEffect(() => {
    let cancelled = false
    const stored = readStoredSession()
    if (!stored) {
      setValidating(false)
      return undefined
    }
    ;(async () => {
      try {
        const user = await fetchUser(stored.access_token)
        if (cancelled) return
        if (user) {
          setSession({ ...stored, user })
          return
        }
        throw new Error('token inválido')
      } catch {
        if (cancelled) return
        try {
          if (!stored.refresh_token) throw new Error('sem refresh_token')
          const data = await refreshSession(stored.refresh_token)
          const next = clientSessionFromAuth(data)
          if (cancelled) return
          writeStoredSession(next)
          setSession(next)
        } catch {
          if (cancelled) return
          writeStoredSession(null)
          setSession(null)
        }
      } finally {
        if (!cancelled) setValidating(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const runAfterLogin = useCallback(() => {
    const action = afterLoginRef.current
    afterLoginRef.current = null
    if (typeof action === 'function') action()
  }, [])

  // SEGURANÇA (2026-12-07): revalida a sessão NO SERVIDOR antes de uma
  // ação sensível (ex.: fechar um pedido). A presença de um token no
  // localStorage NÃO prova nada — ele pode estar expirado ou revogado.
  // Confirma o access_token com GET /auth/v1/user; se expirou, renova
  // com o refresh_token; se não der, desloga e devolve null. Só devolve
  // uma sessão que o servidor acabou de confirmar. Nunca devolve erro
  // com detalhe: quem chama só recebe "válida" ou "inválida".
  const ensureValidSession = useCallback(async () => {
    const stored = readStoredSession()
    if (!stored?.access_token) return null
    try {
      const user = await fetchUser(stored.access_token)
      if (user) {
        const current = { ...stored, user }
        setSession(current)
        return current
      }
      throw new Error('token inválido')
    } catch {
      try {
        if (!stored.refresh_token) throw new Error('sem refresh_token')
        const data = await refreshSession(stored.refresh_token)
        const next = clientSessionFromAuth(data)
        writeStoredSession(next)
        setSession(next)
        return next
      } catch {
        writeStoredSession(null)
        setSession(null)
        return null
      }
    }
  }, [])

  const openAuth = useCallback((mode = 'login') => {
    setAuthMode(mode)
    setAuthModalOpen(true)
  }, [])

  const closeAuth = useCallback(() => {
    setAuthModalOpen(false)
    afterLoginRef.current = null
  }, [])

  // Se já está logado, executa na hora. Se não, abre o login e executa
  // a ação assim que o cliente entrar (sem ele ter que clicar de novo).
  // ATENÇÃO: isto só verifica se EXISTE um token guardado. Ações
  // sensíveis (fechar pedido) NÃO podem confiar nisto: elas chamam
  // ensureValidSession() e revalidam o token no servidor antes de agir.
  const requireAuth = useCallback(
    (action) => {
      if (session?.access_token) {
        if (typeof action === 'function') action()
        return
      }
      afterLoginRef.current = typeof action === 'function' ? action : null
      openAuth('login')
    },
    [session, openAuth],
  )

  const login = useCallback(
    async ({ email, password }) => {
      const data = await signIn({ email, password })
      const next = clientSessionFromAuth(data)
      writeStoredSession(next)
      setSession(next)
      setAuthModalOpen(false)
      runAfterLogin()
      return next
    },
    [runAfterLogin],
  )

  // Retorna { needsConfirmation: true } quando o Supabase exige
  // confirmação por e-mail (nesse caso ainda não há sessão).
  const register = useCallback(
    async ({ name, email, password, legalVersion, acceptedAt, adultConfirmed }) => {
      const data = await signUp({ name, email, password, legalVersion, acceptedAt, adultConfirmed })
      if (!data?.access_token) return { needsConfirmation: true }
      const next = clientSessionFromAuth(data)
      writeStoredSession(next)
      setSession(next)
      setAuthModalOpen(false)
      runAfterLogin()
      return { needsConfirmation: false, session: next }
    },
    [runAfterLogin],
  )

  const sendResetLink = useCallback(async (email) => {
    await sendMagicLink(email)
    return true
  }, [])

  const logout = useCallback(async () => {
    const token = session?.access_token
    // Limpa TUDO da sessão local primeiro (tokens fora do aparelho) e
    // depois avisa o servidor para invalidar a sessão por lá também.
    // O carrinho/favoritos ficam salvos SOB A CHAVE DA CONTA (não são
    // apagados), mas só carregam de novo para essa mesma conta — outra
    // pessoa que entrar no mesmo aparelho não vê a lista alheia.
    writeStoredSession(null)
    setSession(null)
    afterLoginRef.current = null
    if (token) await supabaseSignOut(token)
  }, [session])

  const value = useMemo(
    () => ({
      user: session?.user || null,
      name: session?.name || '',
      username: session?.username || '',
      email: session?.email || '',
      isLoggedIn: Boolean(session?.access_token),
      validating,
      authModalOpen,
      authMode,
      openAuth,
      closeAuth,
      requireAuth,
      ensureValidSession,
      login,
      register,
      sendResetLink,
      logout,
    }),
    [session, validating, authModalOpen, authMode, openAuth, closeAuth, requireAuth, ensureValidSession, login, register, sendResetLink, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>')
  return ctx
}
