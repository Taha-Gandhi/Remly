insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', false, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('memory-media', 'memory-media', false, 104857600, array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'audio/mpeg', 'audio/mp4']),
  ('location-covers', 'location-covers', false, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "Users upload own avatars"
on storage.objects for insert
to authenticated
with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users read own avatars"
on storage.objects for select
to authenticated
using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users upload memory media"
on storage.objects for insert
to authenticated
with check (bucket_id = 'memory-media' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users read own memory media"
on storage.objects for select
to authenticated
using (bucket_id = 'memory-media' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Authenticated users read location covers"
on storage.objects for select
to authenticated
using (bucket_id = 'location-covers');
