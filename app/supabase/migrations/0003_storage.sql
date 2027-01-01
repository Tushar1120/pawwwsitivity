-- Supabase only: photo bucket. Photos are public to view; only active members may add files, and only to
-- their own folder. app.viewer() is null for people who signed in with Google but never joined, or are suspended.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 2097152, array['image/jpeg','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 2097152, allowed_mime_types = array['image/jpeg','image/webp'];

grant execute on function app.viewer() to authenticated;
create policy "members add their own photos" on storage.objects for insert to authenticated
with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select app.viewer())::text);
