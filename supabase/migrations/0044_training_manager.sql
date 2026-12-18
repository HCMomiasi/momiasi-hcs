-- Pengajuan training oleh level Manager & Direktur langsung ke HC (tanpa persetujuan atasan).
do $mig$
declare d text := pg_get_functiondef('public.tg_guard'::regproc);
  pairs text[][] := array[
    [$a$if n = 'menunggu_hcga' and (select atasan from profiles where id = own) is not null then perform deny('Pengajuan training wajib melalui atasan'); end if;$a$,
     $b$if n = 'menunggu_hcga' and exists (select 1 from profiles where id = own and atasan is not null and coalesce(level, '') not in ('Manager', 'Direktur')) then perform deny('Pengajuan training wajib melalui atasan'); end if;$b$],
    [$a$(n = 'menunggu_atasan') = exists (select 1 from profiles where id = own and atasan is not null)$a$,
     $b$(n = 'menunggu_atasan') = exists (select 1 from profiles where id = own and atasan is not null and coalesce(level, '') not in ('Manager', 'Direktur'))$b$]
  ];
  i int;
begin
  for i in 1 .. array_length(pairs, 1) loop
    if position(pairs[i][1] in d) = 0 then raise exception 'tg_guard: teks lama #% tidak ditemukan', i; end if;
    if position(pairs[i][1] in substr(d, position(pairs[i][1] in d) + 1)) > 0 then raise exception 'tg_guard: teks lama #% muncul lebih dari sekali', i; end if;
    d := replace(d, pairs[i][1], pairs[i][2]);
  end loop;
  execute d;
end $mig$;
