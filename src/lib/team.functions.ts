import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { assertAdmin } from './cms-schema';

export const listTeam = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data: allowed } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' }); assertAdmin(allowed === true);
  const roles = await context.supabase.from('user_roles').select('user_id,role').in('role', ['admin', 'writer']).limit(500);
  if (roles.error) throw new Error('Tim redaksi gagal dimuat.');
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const users = await supabaseAdmin.auth.admin.listUsers({ perPage: 1000 });
  if (users.error) throw new Error('Tim redaksi gagal dimuat.');
  const emails = new Map(users.data.users.map(u => [u.id, u.email ?? '']));
  const byUser = new Map<string, { userId: string; email: string; role: 'admin' | 'writer' }>();
  for (const r of roles.data) { const prev = byUser.get(r.user_id); if (prev?.role === 'admin') continue; byUser.set(r.user_id, { userId: r.user_id, email: emails.get(r.user_id) ?? '', role: r.role === 'admin' ? 'admin' : 'writer' }); }
  return [...byUser.values()].sort((a, b) => a.role.localeCompare(b.role) || a.email.localeCompare(b.email));
});
export const addWriter = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => z.object({ email: z.email() }).parse(input)).handler(async ({ data, context }) => {
  const { data: allowed } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' }); assertAdmin(allowed === true);
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const users = await supabaseAdmin.auth.admin.listUsers({ perPage: 1000 });
  if (users.error) throw new Error('Daftar akun gagal diperiksa.');
  let user = users.data.users.find(u => (u.email ?? '').toLowerCase() === data.email.toLowerCase());
  let invited = false;
  if (!user) {
    const invitation = await supabaseAdmin.auth.admin.inviteUserByEmail(data.email, { redirectTo: 'https://meteor-briefs-and-reels.lovable.app/reset-password?invitation=1' });
    if (invitation.error || !invitation.data.user) return { ok: false as const, error: 'Undangan gagal dikirim. Periksa email dan coba kembali.' };
    user = invitation.data.user;
    invited = true;
  }
  const { error } = await context.supabase.from('user_roles').upsert({ user_id: user.id, role: 'writer' }, { onConflict: 'user_id,role', ignoreDuplicates: true });
  if (error) throw new Error('Penulis gagal ditambahkan.');
  return { ok: true as const, invited };
});
export const removeWriter = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => z.object({ userId: z.uuid() }).parse(input)).handler(async ({ data, context }) => {
  const { data: allowed } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' }); assertAdmin(allowed === true);
  const { error } = await context.supabase.from('user_roles').delete().eq('user_id', data.userId).eq('role', 'writer');
  if (error) throw new Error('Akses penulis gagal dicabut.');
  return { ok: true };
});
