insert into public.achievements (code, name, description, icon)
values
  ('first_memory', 'First Memory', 'Leave your first memory in the world.', 'sparkle'),
  ('storyteller', 'Storyteller', 'Create 25 memories.', 'book-open'),
  ('explorer', 'Explorer', 'Visit 10 unique locations.', 'map'),
  ('world_traveler', 'World Traveler', 'Create memories in 10 countries.', 'globe'),
  ('capsule_creator', 'Capsule Creator', 'Create your first time capsule.', 'timer')
on conflict (code) do nothing;
