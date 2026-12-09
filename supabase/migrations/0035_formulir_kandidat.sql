-- Formulir interview & psikotest diisi kandidat sendiri (tanpa login) lewat link bertoken (cands.data.berkas.tok).
-- Screenshot psikotest diunggah lewat Edge Function "unggah-kandidat" ke folder kandidat/<id>/ ; di sini hanya dicatat.
create or replace function public.form_public(tok text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c record; f jsonb;
begin
  if tok is null or length(tok) < 16 then return null; end if;
  select * into c from cands where data->'berkas'->>'tok' = tok limit 1;
  if not found then return null; end if;
  select data into f from fpk where id = c.data->>'fpkId';
  return jsonb_build_object('nama', c.data->>'nama', 'email', c.data->>'email', 'hp', c.data->>'hp', 'jabatan', f->>'jabatan',
    'sudah', coalesce(c.data->'dok'->'formulir'->>'oleh', '') = 'kandidat');
end $$;

create or replace function public.form_submit(tok text, isi jsonb, psiko jsonb) returns jsonb language plpgsql security definer set search_path = public as $$
declare c record; d jsonb; fl jsonb; t bigint := (extract(epoch from now()) * 1000)::bigint; msg text;
begin
  if tok is null or length(tok) < 16 then perform deny('Link tidak valid'); end if;
  select * into c from cands where data->'berkas'->>'tok' = tok limit 1 for update;
  if not found then perform deny('Link tidak valid'); end if;
  if coalesce(c.data->'dok'->'formulir'->>'oleh', '') = 'kandidat' then perform deny('Formulir sudah pernah dikirim'); end if;
  if jsonb_typeof(isi) is distinct from 'object' or jsonb_typeof(psiko) is distinct from 'object' or length(isi::text) > 20000 or length(psiko::text) > 4000 then perform deny('Data formulir tidak valid'); end if;
  select coalesce(jsonb_agg(jsonb_build_object('file', u.name, 'path', u.path) order by x.n), '[]'::jsonb) into fl
    from jsonb_array_elements_text(coalesce(psiko->'files', '[]'::jsonb)) with ordinality as x(p, n)
    join uploads u on u.path = x.p and u.path like 'kandidat/' || c.id || '/%';
  d := c.data;
  d := jsonb_set(d, '{dok}', coalesce(d->'dok', '{}'::jsonb) || jsonb_build_object(
    'formulir', jsonb_build_object('isi', isi, 'at', t, 'oleh', 'kandidat'),
    'psiko', jsonb_build_object('disc', left(upper(coalesce(psiko->>'disc', '')), 20), 'mbti', left(upper(coalesce(psiko->>'mbti', '')), 4), 'files', fl, 'at', t, 'oleh', 'kandidat')));
  msg := (d->>'nama') || ' sudah mengisi formulir interview & psikotest';
  d := jsonb_set(d, '{log}', coalesce(d->'log', '[]'::jsonb) || jsonb_build_array(jsonb_build_object('t', t, 'by', null, 'act', 'Kandidat: mengisi formulir interview & psikotest',
    'note', 'DISC ' || coalesce(psiko->>'disc', '–') || ' · MBTI ' || coalesce(psiko->>'mbti', '–'))));
  update cands set data = d where id = c.id;
  insert into notifs(id, data) select x.nid, jsonb_build_object('id', x.nid, 'userId', x.pid, 'text', msg, 'link', '#/kandidat/' || c.id, 't', t, 'read', false)
    from (select substr(md5(random()::text || p.id::text), 1, 10) nid, p.id pid from profiles p where p.role in ('admin', 'superadmin') and p.akun = 'aktif') x;
  return jsonb_build_object('ok', true);
end $$;
revoke execute on function public.form_public(text), public.form_submit(text, jsonb, jsonb) from public;
grant execute on function public.form_public(text), public.form_submit(text, jsonb, jsonb) to anon, authenticated;
