-- Run this AFTER deploying the scrape-parking Edge Function.
-- Replace the placeholders with your actual values from Supabase dashboard.
--
-- YOUR_PROJECT_REF  → Settings > General > Reference ID  (e.g. abcdefghijkl)
-- YOUR_SERVICE_ROLE_KEY → Settings > API > service_role key

select cron.schedule(
  'scrape-parking-every-5-min',
  '*/5 * * * *',
  $$
  select
    net.http_post(
      url     := 'https://zrcuztoaomgvyxvogdcu.supabase.co/functions/v1/scrape-parking',
      headers := '{"Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyY3V6dG9hb21ndnl4dm9nZGN1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3OTk1ODA3NSwiZXhwIjoyMDk1NTM0MDc1fQ.1OIxl57lRSqPd56EGZvc8_w9TTpZGj0OCW33By5NIME"}'::jsonb,
      body    := '{}'::jsonb
    )
  $$
);

-- To verify the job was created:
-- select * from cron.job;

-- To remove the job later:
-- select cron.unschedule('scrape-parking-every-5-min');
