'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AuthPage() {
  const [mode, setMode] = useState<'login'|'signup'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) alert(error.message);
      else alert('Revisa tu correo para confirmar tu cuenta.');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) alert(error.message);
      else window.location.href = '/dashboard';
    }
  }

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-3 border p-6 rounded-2xl">
        <h1 className="text-2xl font-semibold">{mode === 'signup' ? 'Crear cuenta' : 'Iniciar sesión'}</h1>
        <input
          className="w-full border rounded-xl p-3"
          placeholder="email@dominio.com"
          type="email" value={email} onChange={e=>setEmail(e.target.value)} required
        />
        <input
          className="w-full border rounded-xl p-3"
          placeholder="Contraseña"
          type="password" value={password} onChange={e=>setPassword(e.target.value)} required
        />
        <button className="w-full bg-black text-white rounded-xl p-3">
          {mode === 'signup' ? 'Registrarme' : 'Entrar'}
        </button>
        <p className="text-sm text-center">
          {mode === 'signup' ? '¿Ya tienes cuenta?' : '¿Aún no tienes cuenta?'}{' '}
          <button type="button" className="underline"
            onClick={()=>setMode(mode==='signup'?'login':'signup')}>
            {mode === 'signup' ? 'Inicia sesión' : 'Crea una cuenta'}
          </button>
        </p>
      </form>
    </main>
  );
}
