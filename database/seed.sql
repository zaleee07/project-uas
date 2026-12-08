insert into public.carriers (name, code, transport_mode)
values
  ('Evergreen Marine Corp', 'EVERGREEN', 'SEA'),
  ('A.P. Moller - Maersk', 'MAERSK', 'SEA'),
  ('Swire Shipping', 'SWIRE', 'SEA')
on conflict (code) do update
set name = excluded.name,
    transport_mode = excluded.transport_mode,
    updated_at = now();

insert into public.locations (name, code, country, latitude, longitude, timezone)
values
  ('Port of Tanjung Perak', 'IDSUB', 'Indonesia', -7.1994, 112.7303, 'UTC+7'),
  ('Benoa Port Terminal', 'IDDPS', 'Indonesia', -8.7492, 115.2166, 'UTC+8'),
  ('Port of Fremantle', 'AUFRE', 'Australia', -32.0538, 115.7428, 'UTC+8'),
  ('Port of Melbourne', 'AUMEL', 'Australia', -37.8497, 144.9125, 'UTC+11'),
  ('Port of Singapore (PSA)', 'SGSIN', 'Singapore', 1.2644, 103.8220, 'UTC+8'),
  ('Port of Tanjung Priok', 'IDJKT', 'Indonesia', -6.1018, 106.8833, 'UTC+7')
on conflict (code) do update
set name = excluded.name,
    country = excluded.country,
    latitude = excluded.latitude,
    longitude = excluded.longitude,
    timezone = excluded.timezone,
    updated_at = now();
