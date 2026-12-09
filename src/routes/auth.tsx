import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { LockKeyhole, ArrowLeft, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/lib/auth';
import { pageMeta } from '@/lib/seo';
import { logo } from '@/lib/site-assets';
export const Route = createFileRoute('/auth')({ head: () => ({ ...pageMeta('Masuk Redaksi — Berita Meteor', 'Akses ruang redaksi Berita Meteor.', '/auth'), meta: [...pageMeta('Masuk Redaksi — Berita Meteor', 'Akses ruang redaksi Berita Meteor.', '/auth').meta, { name: 'robots', content: 'noindex,nofollow' }] }), component: AuthPage });
function AuthPage() {
  const navigate = useNavigate(); const { user } = useAuth();
  const [mode, setMode] = useState<'login' | 'forgot'>('login');
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState(''); const [error, setError] = useState('');
  useEffect(() => { if (user) navigate({ to: '/admin', replace: true }); }, [user, navigate]);
  const changeMode = (next: 'login' | 'forgot') => { setMode(next); setError(''); setMessage(''); };
  return <main className="grid min-h-dvh place-items-center bg-background px-5 py-12"><div className="w-full max-w-md">
    <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft className="size-4" />Kembali ke berita</Link>
    <img src={logo.url} alt="Berita Meteor" className="mb-8 h-14" />
    <div className="mb-5 inline-flex size-12 items-center justify-center rounded-md bg-accent text-primary"><LockKeyhole /></div>
    <h1 className="text-3xl font-bold">{mode === 'forgot' ? 'Lupa kata sandi' : 'Selamat datang, Redaksi.'}</h1>
    <p className="mt-2 text-sm text-muted-foreground">Ruang redaksi Berita Meteor</p>
    <form className="mt-7 space-y-5" onSubmit={async e => {
      e.preventDefault(); setBusy(true); setError(''); setMessage('');
      try {
        if (mode === 'forgot') {
          const result = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/reset-password' });
          if (result.error) throw result.error;
          setMessage('Jika email terdaftar, tautan penggantian kata sandi akan dikirim.');
        } else {
          const result = await supabase.auth.signInWithPassword({ email, password });
          if (result.error) throw result.error;
          await navigate({ to: '/admin' });
        }
      } catch { setError('Tidak berhasil. Periksa email dan kata sandi, lalu coba kembali.'); }
      finally { setBusy(false); }
    }}>
      <label className="block text-sm font-medium">Email<Input type="email" required value={email} autoComplete="email" onChange={e => setEmail(e.target.value)} className="mt-2" /></label>
      {mode === 'login' && <label className="block text-sm font-medium">Kata sandi<Input type="password" required minLength={8} value={password} autoComplete="current-password" onChange={e => setPassword(e.target.value)} className="mt-2" /></label>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}{message && <p role="status" className="text-sm text-primary">{message}</p>}
      <Button className="w-full" disabled={busy}><Mail />{busy ? 'Mohon tunggu…' : mode === 'forgot' ? 'Kirim tautan' : 'Masuk redaksi'}</Button>
    </form>
    <Button variant="link" className="mt-2 px-0" onClick={() => changeMode(mode === 'login' ? 'forgot' : 'login')}>{mode === 'login' ? 'Lupa kata sandi?' : 'Kembali masuk'}</Button>
  </div></main>;
}
