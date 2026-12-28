# Press CLI

Run `press help`, `press help content`, or `press help content update` for command syntax. Put `--config FILE` on a command to use a specific site. Press uses the site owner by default. Local operators can select another active account with `--as LOGIN`. The command runs with that account's capabilities. When a site was bootstrapped from the CLI, the default is its earliest active administrator.

In a network, add `--site HOST` to commands that act on one site's data. For example, `press option set --site second.example.com site.title '"Second site"'` updates the second site's title. Use `press network` and `press site` for network-wide administration.

Add `--json` for compact JSON on stdout and a REST problem object on stderr when a command fails. Without it, list commands print tables and errors print a short summary. The exit codes are 0 for success, 1 for invalid usage or input, 2 for a missing resource, 3 for a conflict, 4 for denied authentication or permission, and 5 for other failures.

## Content and media

```sh
press content list --type post --status draft --q launch --limit 10 --json
press content get ITEM_UUID
press content create --title "Launch notes" --slug launch-notes --body notes.md --json
press content update ITEM_UUID --body - --format blocks < notes.json
press content translate ITEM_UUID --language uk
press content lock ITEM_UUID --lease LEASE_UUID
press content unlock ITEM_UUID --lease LEASE_UUID
press content trash ITEM_UUID --json
press content restore UNDO_UUID
press content export ITEM_UUID --format blocks > notes.json
press media import image.png --alt "Launch illustration"
```

The list accepts `--type`, `--status`, `--visibility`, `--q`, `--cursor`, `--sort`, `--term`, `--term-mode`, `--field`, `--author`, `--parent`, `--updated-after`, `--updated-before`, `--limit`, `--exclude-trash`, and `--include-labels`. Pass comma-separated term UUIDs with `--term` and choose `and` or `or` with `--term-mode`. Repeat `--field KEY=VALUE` for multiple fields and use `--sort field.KEY` for field sorting. Supply the cursor returned by the previous page. Trash returns an undo UUID valid for 15 minutes.

Create defaults to type `post` and draft status. Create and update also accept `--patch FILE` for a JSON object with REST item fields. Use `-` for stdin with either `--patch` or `--body`. Choose one stdin input per command. Use block JSON for full-fidelity content. The Markdown importer supports headings, paragraphs, and fenced code. Markdown export supports those blocks with plain inline text.

`content translate` copies the saved blocks, fields, terms and featured image into a linked draft in another enabled language. The draft gets an available slug based on the source title, transliterated for Ukrainian. Complete the translation before publishing. The editor’s **Publish translation** action marks the translation complete as part of the same save.

Use the same client-generated lease UUID to refresh an edit lock. Leases expire after 45 seconds. Pass `--take-over` to replace another active lease. Item writes still require the current item version.

Site owners can use `press snippets get` and `press snippets set --head FILE --footer FILE`. Supply only the files for the fields you want to change. An empty file clears that field. Use `--site HOST` on a network.

Use `press backup --output NEW_DIRECTORY` to write a SQLite snapshot or a PostgreSQL dump with media and themes. PostgreSQL requires a compatible `pg_dump` on PATH. On a network, add `--site HOST` to select the site and limit the dump to its schema. The admin screen stores managed backups in the selected site's data directory and offers a ZIP download.

## Accounts, options, jobs and tokens

| Command | Use |
| --- | --- |
| `user list` | List users. |
| `user create --login LOGIN --email EMAIL [--name NAME] [--role ROLE]` | Read the initial password from the first line of stdin. The role defaults to subscriber. An empty database can be bootstrapped with an administrator. |
| `user set-role USER_UUID ROLE` | Set a user's role. |
| `user reset-link USER_UUID` | Print a single-use link valid for one hour. This command sends no email. |
| `option get KEY`, `option set KEY JSON_VALUE`, `option list` | Read and change site settings. Quote JSON strings as required by your shell. |
| `cron list`, `cron run JOB` | List scheduled jobs or enqueue an immediate run by schedule key. The server worker runs the job. |
| `token create --label LABEL --scope SCOPE[,SCOPE...] [--expires 24h]` | Issue a scoped token and print the secret once. Expiry defaults to 30 days. |
| `token list`, `token revoke TOKEN_UUID` | Inspect your tokens, including scopes, last use and revocation history, or revoke a token. Older tokens display scopes inferred from their stored capabilities. |
| `cache clear` | Queue a page-cache purge on the running server. An idle worker checks for the job within five seconds. |
| `plugin install ZIP` | Install a ZIP as inactive. To install or update and activate in one step, pass `--approve` with the package's requested grants, endpoints and services. |
| `plugin activate ID` | Re-running this command without grants on an active plugin succeeds and preserves its approvals. For initial activation, pass the exact manifest capabilities in `--grants` and outbound URLs in `--endpoints`, as comma-separated lists. List service addresses in `--services`. For an address from a setting, write `setting:NAME/PATH`. Use `--reclaim` to approve listed content types from a previous installation. |
| `plugin deactivate ID`, `plugin remove ID` | Deactivate or remove a plugin. `--keep-data` on removal retains its plugin data. |
| `plugin test DIRECTORY` | Run the manifest's hooks locally against synthetic data. |

The scope names are `content:read`, `content:write`, `content:publish`, `media:write`, `comments:moderate`, `settings:manage`, `users:manage`, and `plugins:manage`. Issued capabilities are limited to those the named user holds. Create and update accept `--token TOKEN` in place of `--as`.

## Restore

Stop the site and point a restore configuration at a new data directory. Pass a trusted backup directory or the database backup file to `press restore BACKUP --config FILE`. A directory, or a `.zip` file from **Tools → Backups** or outside storage, includes media and themes when present. A standalone database file restores the database only.

For an encrypted copy (`.zip.sealed`), set `PRESS_BACKUP_PASSPHRASE` to its passphrase. The restore unpacks files next to the new data directory, so allow free space for two copies of the site.

SQLite backups are copied before startup migration checks and verified for database integrity and foreign-key consistency. PostgreSQL requires an empty destination database, a custom-format `press.dump`, and `pg_restore` on PATH. The dump is applied in one transaction, followed by the normal startup migrations and the restored site's administrator check.

See [MCP configuration](mcp.md) for running `press mcp` as a local tool server.
