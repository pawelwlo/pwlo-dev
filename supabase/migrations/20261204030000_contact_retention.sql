-- Retention lifecycle for contact_submissions.
-- Default: enquiries remain until last_activity_at is older than 12 months AND
-- they are not marked as converted clients and not under legal hold.
-- Do NOT treat "older than 12 months" alone as a reason to delete active clients
-- or records retained for statutory / legal reasons.

alter table public.contact_submissions
  add column if not exists last_activity_at timestamptz,
  add column if not exists converted_to_client boolean not null default false,
  add column if not exists legal_hold boolean not null default false,
  add column if not exists retention_notes text;

update public.contact_submissions
set last_activity_at = submitted_at
where last_activity_at is null;

alter table public.contact_submissions
  alter column last_activity_at set default now(),
  alter column last_activity_at set not null;

comment on column public.contact_submissions.last_activity_at is
  'Last meaningful activity for retention (defaults to submitted_at). Update when follow-up communication occurs.';
comment on column public.contact_submissions.converted_to_client is
  'When true, routine enquiry purge must never delete this row (active client / project relationship).';
comment on column public.contact_submissions.legal_hold is
  'When true, retain for legal claims or mandatory recordkeeping regardless of age.';
comment on column public.contact_submissions.retention_notes is
  'Optional operator note explaining retention decisions. Do not store unnecessary personal data.';

create table if not exists public.contact_submission_purge_log (
  id uuid primary key default gen_random_uuid(),
  executed_at timestamptz not null default now(),
  deleted_count integer not null default 0,
  spam_deleted_count integer not null default 0,
  success boolean not null default true,
  error_message text
);

comment on table public.contact_submission_purge_log is
  'Operational log for retention jobs. Must never contain names, emails, phones, or message bodies.';

alter table public.contact_submission_purge_log enable row level security;

revoke all on table public.contact_submission_purge_log from anon, authenticated;
revoke all on table public.contact_submission_purge_log from public;

create or replace function public.purge_expired_contact_submissions(
  enquiry_retention interval default interval '12 months',
  spam_retention interval default interval '90 days'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  deleted_enquiries integer := 0;
  deleted_spam integer := 0;
  result jsonb;
begin
  -- Spam: shorter operational retention; never touches client/legal holds.
  with removed as (
    delete from public.contact_submissions
    where is_spam = true
      and converted_to_client = false
      and legal_hold = false
      and coalesce(last_activity_at, submitted_at) < now() - spam_retention
    returning 1
  )
  select count(*)::integer into deleted_spam from removed;

  -- Non-client enquiries only, after inactivity window.
  with removed as (
    delete from public.contact_submissions
    where is_spam = false
      and converted_to_client = false
      and legal_hold = false
      and coalesce(last_activity_at, submitted_at) < now() - enquiry_retention
    returning 1
  )
  select count(*)::integer into deleted_enquiries from removed;

  insert into public.contact_submission_purge_log (
    deleted_count,
    spam_deleted_count,
    success,
    error_message
  )
  values (deleted_enquiries, deleted_spam, true, null);

  result := jsonb_build_object(
    'success', true,
    'deleted_enquiries', deleted_enquiries,
    'deleted_spam', deleted_spam,
    'executed_at', now()
  );

  return result;
exception
  when others then
    insert into public.contact_submission_purge_log (
      deleted_count,
      spam_deleted_count,
      success,
      error_message
    )
    values (0, 0, false, SQLERRM);

    return jsonb_build_object(
      'success', false,
      'error', 'purge_failed',
      'executed_at', now()
    );
end;
$$;

revoke all on function public.purge_expired_contact_submissions(interval, interval) from public;
revoke all on function public.purge_expired_contact_submissions(interval, interval) from anon, authenticated;

-- Callable by service role / postgres for scheduled jobs only.
grant execute on function public.purge_expired_contact_submissions(interval, interval) to service_role;
