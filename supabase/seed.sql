-- ============================================================
-- DEMO SEED DATA — clearly fake, for client demos only.
-- Never run against a database holding real customer data.
--
-- Reset + reseed (from the project root, Supabase SQL editor or psql):
--   1. run supabase/reset.sql   (wipes all portal + enquiry rows)
--   2. run supabase/seed.sql    (this file)
--
-- All dates are relative to now() so the demo always looks alive:
-- one invoice is always overdue, one cert is always amber.
-- ============================================================

-- ---- landlords (2) ----
insert into public.landlords (id, name, phone, email, notes) values
  ('11111111-1111-1111-1111-111111111101', 'DEMO Tom Fletcher', '07700 900101', 'demo-tom@example.com', 'Buys at auction, quick decisions. Prefers a call over email.'),
  ('11111111-1111-1111-1111-111111111102', 'DEMO Priya Sharma', '07700 900102', 'demo-priya@example.com', 'Three properties and growing. Invoices paid same week.');

-- ---- properties (3 across the 2 landlords) ----
insert into public.properties (id, landlord_id, address, postcode) values
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', '14 Example Road, Shirley', 'B90 1AA'),
  ('22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111101', '7 Sample Avenue, Solihull', 'B91 2BB'),
  ('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111102', '221 Placeholder Lane, Knowle', 'B93 3CC');

-- ---- certificates: one green (>6 weeks), one amber (<6 weeks) ----
insert into public.certificates (property_id, cert_type, cert_date, expiry_date) values
  ('22222222-2222-2222-2222-222222222201', 'CP12', (now() - interval '11 months')::date, (now() + interval '30 days')::date),  -- AMBER
  ('22222222-2222-2222-2222-222222222203', 'CP12', (now() - interval '2 months')::date,  (now() + interval '10 months')::date); -- GREEN
-- property ...202 deliberately has NO cert → shows the "No cert" state

-- ---- jobs (12 across all six statuses) ----
insert into public.jobs (id, customer_name, phone, email, address, postcode, job_type, description, status, landlord_id) values
  ('33333333-3333-3333-3333-333333333301', 'DEMO Alan Whitby', '07700 900201', '', '3 Mock Street, Shirley', 'B90 4DD', 'Boiler repair', 'Boiler cutting out after ten minutes, error E119', 'enquiry', null),
  ('33333333-3333-3333-3333-333333333302', 'DEMO Susan Cole', '07700 900202', '', '18 Test Close, Olton', 'B92 5EE', 'Bathroom refit', 'Full bathroom rip-out and refit, suite already bought', 'enquiry', null),
  ('33333333-3333-3333-3333-333333333303', 'DEMO Tom Fletcher', '07700 900101', 'demo-tom@example.com', '14 Example Road, Shirley', 'B90 1AA', 'Landlord — refurb', 'Full refurb before new tenancy: decorate through, new kitchen', 'booked', '11111111-1111-1111-1111-111111111101'),
  ('33333333-3333-3333-3333-333333333304', 'DEMO Margaret Ellis', '07700 900204', '', '42 Dummy Drive, Knowle', 'B93 6FF', 'Radiator swap', 'Two rads swapped for verticals, lounge and hall', 'booked', null),
  ('33333333-3333-3333-3333-333333333305', 'DEMO Priya Sharma', '07700 900102', 'demo-priya@example.com', '221 Placeholder Lane, Knowle', 'B93 3CC', 'Landlord — maintenance', 'Leak under bath, tenant reports damp patch on kitchen ceiling', 'in_progress', '11111111-1111-1111-1111-111111111102'),
  ('33333333-3333-3333-3333-333333333306', 'DEMO Gary Pritchard', '07700 900206', '', '9 Fictional Way, Dorridge', 'B94 7GG', 'Kitchen fit', 'Supply-and-fit kitchen, plastering and electrics included', 'in_progress', null),
  ('33333333-3333-3333-3333-333333333307', 'DEMO Helen Barker', '07700 900207', '', '55 Invented Grove, Solihull', 'B91 8HH', 'Boiler service', 'Annual service plus landlord cert for her mum''s flat', 'done', null),
  ('33333333-3333-3333-3333-333333333308', 'DEMO Raj Mehta', '07700 900208', '', '12 Pretend Place, Shirley', 'B90 9JJ', 'Roof repair', 'Slipped tiles over bay window after storms, felt checked', 'done', null),
  ('33333333-3333-3333-3333-333333333309', 'DEMO Carol Danvers', '07700 900209', '', '76 Made-up Mews, Olton', 'B92 1KK', 'Extension', 'Single-storey rear extension, kitchen-diner with bifolds', 'invoiced', null),
  ('33333333-3333-3333-3333-333333333310', 'DEMO Bill Turner', '07700 900210', '', '31 Sample Street, Knowle', 'B93 2LL', 'Full refurb', 'Three-bed terrace refurb, rewire coordination and heating', 'invoiced', null),
  ('33333333-3333-3333-3333-333333333311', 'DEMO Nina Kowalski', '07700 900211', '', '8 Test Terrace, Shirley', 'B90 3MM', 'Bathroom refit', 'Family bathroom, walk-in shower for accessibility', 'paid', null),
  ('33333333-3333-3333-3333-333333333312', 'DEMO Dave Hollis', '07700 900212', '', '19 Example Court, Solihull', 'B91 4NN', 'Boiler swap', 'Combi swap, seven rads flushed, filter fitted', 'paid', null);

-- ---- notes on a couple of jobs so the log looks real ----
insert into public.job_notes (job_id, author, body) values
  ('33333333-3333-3333-3333-333333333305', 'matthew', 'Traced the leak to the bath waste. Part ordered, back Thursday.'),
  ('33333333-3333-3333-3333-333333333305', 'will', 'Tenant works nights — knock quietly, use the side door.'),
  ('33333333-3333-3333-3333-333333333303', 'matthew', 'Keys picked up from agent. Skip arrives Monday 8am.');

-- ---- invoices: 5 total — 3 unpaid, of which 1 overdue (>30 days) ----
insert into public.invoices (job_id, invoice_number, amount, date_sent, paid, date_paid) values
  ('33333333-3333-3333-3333-333333333309', 'INV-2417', 18450.00, (now() - interval '12 days')::date, false, null),
  ('33333333-3333-3333-3333-333333333310', 'INV-2418', 24980.00, (now() - interval '45 days')::date, false, null), -- OVERDUE
  ('33333333-3333-3333-3333-333333333307', 'INV-2419', 95.00,    (now() - interval '5 days')::date,  false, null),
  ('33333333-3333-3333-3333-333333333311', 'INV-2414', 4650.00,  (now() - interval '60 days')::date, true,  (now() - interval '38 days')::date),
  ('33333333-3333-3333-3333-333333333312', 'INV-2415', 2890.00,  (now() - interval '30 days')::date, true,  (now() - interval '21 days')::date);

-- ---- website enquiries (3, one already handled) ----
insert into public.enquiries (name, phone, email, job_type, message, status) values
  ('DEMO Katie Morrison', '07700 900301', 'demo-katie@example.com', 'heating-gas', 'Hi — our boiler pressure keeps dropping to zero every couple of days. Can someone take a look this week?', 'new'),
  ('DEMO Steve Adeyemi', '07700 900302', 'demo-steve@example.com', 'roofing', 'A few tiles came off in the wind last night, want it checked before the next rain.', 'handled');

insert into public.landlord_enquiries (name, phone, email, property_count, postcode_area, need, message, status) values
  ('DEMO Rachel Winters', '07700 900303', 'demo-rachel@example.com', '2-5', 'B93', 'refurb', 'Completing on a two-bed in Knowle next Friday. Want it rent-ready inside two months — can you quote for the full job?', 'new');
