import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase'; // ajuste para o seu client do Supabase

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ativo = true;

    // se o Supabase não responder, libera o app depois de 4s (como "deslogado")
    const timeout = setTimeout(() => {
      if (ativo) setLoading(false);
    }, 4000);

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (ativo) setSession(data?.session ?? null);
      })
      .catch((erro) => {
        console.warn('Erro ao obter a sessão:', erro);
      })
      .finally(() => {
        clearTimeout(timeout);
        if (ativo) setLoading(false);
      });

    const { data: sub } = supabase.auth.onAuthStateChange((_evento, novaSessao) => {
      if (!ativo) return;
      setSession(novaSessao);
      setLoading(false);
    });

    return () => {
      ativo = false;
      clearTimeout(timeout);
      sub.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ session, user: session?.user ?? null, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth precisa ser usado dentro de <AuthProvider> (confira o app/_layout.tsx).');
  }
  return ctx;
}