/*
# Create enquiries table for OKAVE FITNESS GYM

1. Purpose
- Stores contact, membership and personal-training enquiries submitted
  from the public website so the gym owner never loses a lead.

2. New Tables
- `enquiries`
  - `id` (uuid, primary key, auto-generated)
  - `type` (text: 'general' | 'membership' | 'personal_training', defaults to 'general')
  - `full_name` (text, required)
  - `phone` (text, required)
  - `email` (text, optional)
  - `membership` (text, optional — which plan the enquiry is about)
  - `preferred_contact` (text: 'phone' | 'whatsapp' | 'email', defaults to 'phone')
  - `subject` (text, optional)
  - `message` (text, optional)
  - `status` (text: 'new' | 'contacted' | 'closed', defaults to 'new' — for owner triage)
  - `created_at` (timestamptz, defaults to now)

3. Security
- RLS ENABLED on `enquiries`.
- INSERT allowed for `anon` and `authenticated`: any visitor can submit an
  enquiry (the site has no sign-in, so visitors act as `anon`).
- READ is intentionally DENIED for `anon`/`authenticated`: the table holds
  visitors' personal contact details, so only the owner (via service role /
  dashboard) may read them. No SELECT policy is created — deny by default.
- Grant INSERT to anon + authenticated (minimum the app needs), and full
  access to `service_role` for the owner's future admin tooling.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL DEFAULT 'general' CHECK (type IN ('general','membership','personal_training')),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text,
  membership text,
  preferred_contact text NOT NULL DEFAULT 'phone' CHECK (preferred_contact IN ('phone','whatsapp','email')),
  subject text,
  message text,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','closed')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON enquiries TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON enquiries TO service_role;

DROP POLICY IF EXISTS "visitors_can_submit_enquiries" ON enquiries;
CREATE POLICY "visitors_can_submit_enquiries"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
