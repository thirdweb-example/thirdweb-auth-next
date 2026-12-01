/*
# Create generated_cards table

## 1. Purpose
This migration creates the table that stores the history of test credit
cards generated through the Card Generator API. The app is a test-card
generator: every time a visitor generates fake (Luhn-valid) test cards,
the results are saved here so they can be reviewed, copied, or removed
later from the "History" section of the app.

## 2. New Tables
- `generated_cards` — one row per generated test card.
  - `id` (uuid, primary key) — row identifier, generated automatically.
  - `api_id` (text) — the identifier the card API returned for this card.
  - `brand` (text) — card brand, e.g. Visa, Mastercard, Amex.
  - `card_number` (text) — the full fake card number.
  - `number_masked` (text) — masked variant, e.g. **** 1111.
  - `number_spaced` (text) — spaced variant, e.g. 4111 1111 1111 1111.
  - `last4` (text) — last four digits of the card number.
  - `cvv` (text) — the fake CVV code.
  - `expiration` (text) — expiry date in MM/YYYY format.
  - `issuer` (text) — issuing institution reported by the API.
  - `gateway` (text) — payment gateway used for gateway test cards (e.g. stripe), null for normal cards.
  - `scenario` (text) — test scenario for gateway cards (e.g. success, declined), null for normal cards.
  - `created_at` (timestamp with time zone) — when the card was generated.

## 3. Security
- Row Level Security (RLS) is ENABLED on `generated_cards`.
- This is a single-tenant app with no sign-in: the data is intentionally
  shared/public. Policies therefore allow both `anon` and `authenticated`
  roles full CRUD using `USING (true)` / `WITH CHECK (true)`, documented
  here as intentional.
- Explicit grants: `SELECT, INSERT, UPDATE, DELETE` on the table to
  `anon` and `authenticated` so the Data API can reach it.

## 4. Notes
- All statements are idempotent (`IF NOT EXISTS` / `DROP POLICY IF EXISTS`)
  so the migration can safely be re-run and works on an empty database.
*/

CREATE TABLE IF NOT EXISTS generated_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  api_id text,
  brand text NOT NULL,
  card_number text NOT NULL,
  number_masked text,
  number_spaced text,
  last4 text,
  cvv text,
  expiration text,
  issuer text,
  gateway text,
  scenario text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE generated_cards ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON generated_cards TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_generated_cards" ON generated_cards;
CREATE POLICY "anon_select_generated_cards" ON generated_cards FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_generated_cards" ON generated_cards;
CREATE POLICY "anon_insert_generated_cards" ON generated_cards FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_generated_cards" ON generated_cards;
CREATE POLICY "anon_update_generated_cards" ON generated_cards FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_generated_cards" ON generated_cards;
CREATE POLICY "anon_delete_generated_cards" ON generated_cards FOR DELETE
TO anon, authenticated USING (true);