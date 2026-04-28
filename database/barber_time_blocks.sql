-- Partial-day unavailability for barbers (lunch breaks, errands, etc.)
-- Run against your Supabase/Postgres database when deploying this feature.

CREATE TABLE IF NOT EXISTS barber_time_blocks (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  barber_id bigint NOT NULL REFERENCES barbers(id) ON DELETE CASCADE,
  block_type text NOT NULL,
  specific_date date NULL,
  start_time time NOT NULL,
  end_time time NOT NULL,
  reason text NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT barber_time_blocks_block_type_chk CHECK (
    block_type IN ('recurring_working_days', 'specific_date')
  ),
  CONSTRAINT barber_time_blocks_times_chk CHECK (start_time < end_time),
  CONSTRAINT barber_time_blocks_specific_rules_chk CHECK (
    (block_type = 'specific_date' AND specific_date IS NOT NULL)
    OR (block_type = 'recurring_working_days' AND specific_date IS NULL)
  )
);

CREATE INDEX IF NOT EXISTS idx_barber_time_blocks_barber_id
  ON barber_time_blocks (barber_id);

CREATE INDEX IF NOT EXISTS idx_barber_time_blocks_barber_active
  ON barber_time_blocks (barber_id, is_active);

COMMENT ON TABLE barber_time_blocks IS 'Unavailable time ranges inside working days; full-day off uses barber_closures.';
