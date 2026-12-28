# Accounts and operations

## Roles

Open Users → Roles to clone a built-in role. Enter a role key, name, and capabilities. The key stays stable when the display name changes. Use Users to assign the new role. A custom role can be deleted after all its users have been reassigned. Press protects built-in roles and requires an active administrator for recovery.

Saving a role or changing a user's assignment refreshes the affected session's CSRF token. Browser sessions and application tokens are evaluated against the current permissions. Application tokens retain their original scope.

## Profile and two-factor sign-in

Profile lets staff enter a biography and website and choose whether the public page uses the custom display name or login. The bundled themes show these details on author archives.

See [People and roles](guide/people.md) for enrolment and [Common problems](guide/problems.md) for recovery. Readers can start enrolment on their account page.

The authenticator uses RFC 6238 with 30-second steps and one step of clock tolerance on either side. Code failures are throttled per account and IP address.

Tools → Site health has the site-wide requirement for roles that publish or manage users. It takes effect the next time these users sign in. Existing application tokens continue to use their assigned scopes.

The site owner can reset a lost authenticator by running `press user reset-2fa EMAIL` on the host. For a network, select the site with `--site HOST`. The command revokes existing browser sessions, removes the authenticator and recovery codes, and records the reset in the site audit log. Every audited action run from the command line, including snippet, role and user changes and bulk edits, is recorded with the actor `cli:` followed by the operator's user ID. Bulk edits and their undo write one `item.bulk` or `item.bulk_undo` entry per changed item. Users covered by the requirement enroll again at their next sign-in.

The REST session endpoint returns HTTP 202 and an opaque `challenge` after the password is accepted when two-factor sign-in is needed. A nonempty `key` is the Base32 secret for required enrollment. Send the challenge and `code` in a second POST to the same endpoint with the configured Origin. Successful enrollment returns the ten `recovery_codes` with HTTP 200 and a session cookie. Other successful sign-ins return HTTP 204 with the session cookie.

## Health and audit

Tools → Site health checks database connectivity and version, data-volume free space, recent backups and SMTP deliveries, overdue queued jobs, failed jobs, recent plugin faults, the canonical origin and HTTPS, and pending migrations. Each check reports its status and any action needed. Use `press health --json` for the same report on the host. Supply `--site HOST` for a network site.

Tools → Audit log shows the 100 most recent matching events within the retention period. Filter by actor ID, action, object or UTC dates. The owner and roles granted `audit.read` can see the log. Actions such as role changes, profile edits and two-factor resets use stable names. Audit retention defaults to 90 days, accepts 30 to 3650 days, and only site owners can change it, as with the two-factor requirement. The scheduled account cleanup removes expired entries.

The dashboard shows drafts, recent audit activity for roles with access, a health summary for site managers, and a pending comment count for moderators.

## Release feed

The release-feed URL is empty by default. When an owner enters an HTTPS release-feed URL in Site health, visiting the dashboard checks it at most once in 24 hours per site. The feed needs to return HTTP 200 with a JSON object no larger than 4 KiB.

```json
{
  "version": "0.10.0",
  "notes_url": "https://releases.example.test/press/0.10.0"
}
```

The version uses three numeric components. The notes URL must use HTTPS. The request uses Press's outbound rules. Private endpoints and redirects are blocked. The owner sees a notice when the feed version is newer than the running release. Updates are installed by the operator.
