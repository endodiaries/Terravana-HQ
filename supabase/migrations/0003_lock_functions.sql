-- Security advisor follow-up (18 Dec 2026).
-- is_admin() moves to a schema the API does not expose; policies keep working because they
-- refer to the function itself, not its name. submit_enquiry() is no longer callable from the
-- browser: the website's server calls it with the service-role key after its own spam checks
-- (phase 6), so bots cannot post straight to the database.
create schema if not exists private;
grant usage on schema private to anon, authenticated;
alter function public.is_admin() set schema private;

revoke execute on function public.submit_enquiry(text, text, text, text, text, text, int, text, text) from anon, authenticated;
grant execute on function public.submit_enquiry(text, text, text, text, text, text, int, text, text) to service_role;
