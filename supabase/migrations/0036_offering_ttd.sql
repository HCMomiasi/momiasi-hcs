-- Offering letter berkop: TTD & stempel HCGA (settings 'taTtd', hanya tim HC yang bisa membaca),
-- ditampilkan ke kandidat lewat cand_public; kandidat menandatangani lewat offer_respond.
drop policy if exists s_sel on public.settings;
create policy s_sel on public.settings for select to authenticated using (key not in ('qsets', 'taTtd') or is_hc());

create or replace function public.cand_public(tok text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c record; inv jsonb; f jsonb; hc jsonb; ofr boolean;
begin
  if tok is null or length(tok) < 16 then return null; end if;
  select * into c from cands where data->'offer'->>'tok' = tok or exists (select 1 from jsonb_array_elements(data->'invites') i where i->>'tok' = tok) limit 1;
  if not found then return null; end if;
  ofr := c.data->'offer'->>'tok' = tok;
  select i into inv from jsonb_array_elements(c.data->'invites') i where i->>'tok' = tok limit 1;
  select data into f from fpk where id = c.data->>'fpkId';
  select jsonb_build_object('nama', p.data->>'nama', 'jabatan', p.data->>'jabatan') into hc from profiles p where p.role = 'superadmin' order by p.data->>'nama' limit 1;
  return jsonb_build_object('nama', c.data->>'nama', 'email', c.data->>'email', 'jabatan', f->>'jabatan', 'dept', f->>'dept', 'level', f->>'level',
    'invite', case when inv is null then null else inv - 'tok' || jsonb_build_object('iv', (select jsonb_agg(p.data->>'nama') from profiles p where p.id::text in (select jsonb_array_elements_text(inv->'iv')))) end,
    'offer', case when ofr then (c.data->'offer') - 'tok' - 'pdf' - 'pdfLama' else null end, 'hc', hc,
    'ttdHc', case when ofr then (select data from settings where key = 'taTtd') else null end);
end $$;

create or replace function public.offer_respond(tok text, ttd text) returns jsonb language plpgsql security definer set search_path = public as $$
declare c record; d jsonb; t bigint := (extract(epoch from now()) * 1000)::bigint; msg text;
begin
  if tok is null or length(tok) < 16 then perform deny('Link tidak valid'); end if;
  if ttd is null or ttd not like 'data:image/png;base64,%' or length(ttd) > 300000 or length(ttd) < 200 then perform deny('Tanda tangan tidak valid'); end if;
  select * into c from cands where data->'offer'->>'tok' = tok limit 1 for update;
  if not found then perform deny('Link tidak valid'); end if;
  d := c.data;
  if d->'offer'->>'resp' <> 'menunggu' then perform deny('Penawaran ini sudah dijawab'); end if;
  d := jsonb_set(d, '{offer}', (d->'offer') || jsonb_build_object('resp', 'terima', 'respAt', t, 'ttd', ttd));
  msg := (d->>'nama') || ' menyetujui & menandatangani offering';
  d := jsonb_set(d, '{log}', coalesce(d->'log', '[]') || jsonb_build_array(jsonb_build_object('t', t, 'by', null, 'act', 'Kandidat: ' || msg, 'note', '')));
  update cands set data = d where id = c.id;
  insert into notifs(id, data) select x.nid, jsonb_build_object('id', x.nid, 'userId', x.pid, 'text', msg, 'link', '#/kandidat/' || c.id, 't', t, 'read', false)
    from (select substr(md5(random()::text || p.id::text), 1, 10) nid, p.id pid from profiles p where (p.role in ('admin', 'superadmin') and p.akun = 'aktif')
          or p.id::text = (select fp.data->>'userId' from fpk fp where fp.id = d->>'fpkId')) x;
  return jsonb_build_object('ok', true);
end $$;
revoke execute on function public.offer_respond(text, text) from public;
grant execute on function public.offer_respond(text, text) to anon, authenticated;
