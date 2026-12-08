-- Atasan langsung perlu melihat hasil 360° bawahannya sebelum mengisi performance review.
-- Tabel a360/a360j tetap hanya untuk HC; atasan mendapat ringkasan anonim lewat fungsi ini:
-- nilai per penilai tanpa nama (urutan diacak), komentar dipisah dari nilainya dan diurutkan abjad.
create or replace function public.a360_hasil(rid text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare t uuid; sid text; b text;
begin
  select owner into t from reviews where id = rid;
  -- karyawan yang dinilai tidak melihat hasilnya sendiri lewat jalur ini (juga bila ia HC)
  if t is null or t = auth.uid() or not (is_hc() or is_manager_of(t)) then return null; end if;
  select id, data->>'batas' into sid, b from a360 where data->>'reviewId' = rid order by (data->>'at')::bigint desc limit 1;
  if sid is null then
    select id, data->>'batas' into sid, b from a360
     where owner = t and (data->>'at')::bigint > (extract(epoch from now()) * 1000 - 120 * 86400000)
     order by (data->>'at')::bigint desc limit 1;
  end if;
  if sid is null then return null; end if;
  return jsonb_build_object(
    'batas', b,
    'js', coalesce((select jsonb_agg(jsonb_build_object('kat', j.data->>'kat', 's', j.data->'s') order by random()) from a360j j where j.sesi = sid), '[]'::jsonb),
    'kuat', coalesce((select jsonb_agg(x order by x) from (select j.data->>'kuat' x from a360j j where j.sesi = sid and jsonb_typeof(j.data->'s') = 'array' and coalesce(j.data->>'kuat', '') <> '') q), '[]'::jsonb),
    'masukan', coalesce((select jsonb_agg(x order by x) from (select j.data->>'masukan' x from a360j j where j.sesi = sid and jsonb_typeof(j.data->'s') = 'array' and coalesce(j.data->>'masukan', '') <> '') q), '[]'::jsonb));
end $$;
revoke execute on function public.a360_hasil(text) from public, anon;
grant execute on function public.a360_hasil(text) to authenticated;
