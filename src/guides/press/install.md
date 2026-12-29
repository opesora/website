# Press operator reference

For a personal installation, start with [Install Press and sign in](guide/install.md). For everyday tasks, use the [user guide](guide/README.md). This reference covers verification, server configuration, storage and recovery.

## Download and verify

Download your platform archive and `SHA256SUMS` from the same trusted source. The local release build writes them to `dist/release/0.11.0/`. The checksum detects changes to the archive. Compare it against a checksum you obtained from a trusted source.

| System | Archive |
| --- | --- |
| Windows x64 | `press-0.11.0-windows-amd64.zip` |
| Linux x64 | `press-0.11.0-linux-amd64.tar.gz` |
| Linux ARM64 | `press-0.11.0-linux-arm64.tar.gz` |
| macOS Intel | `press-0.11.0-darwin-amd64.tar.gz` |
| macOS Apple silicon | `press-0.11.0-darwin-arm64.tar.gz` |

On Windows, run PowerShell from the download directory and compare the reported hash to the Windows line in `SHA256SUMS`.

```powershell
Get-FileHash .\press-0.11.0-windows-amd64.zip -Algorithm SHA256
New-Item -ItemType Directory .\press-0.11.0
tar.exe -xf .\press-0.11.0-windows-amd64.zip -C .\press-0.11.0
Set-Location .\press-0.11.0
.\press.exe version
```

On Linux or macOS, set `archive` to your file. Use `sha256sum` on Linux or `shasum -a 256` on macOS, and compare the result to the corresponding line in `SHA256SUMS`.

```sh
archive=press-0.11.0-linux-amd64.tar.gz
sha256sum "$archive"
mkdir press-0.11.0
tar -xzf "$archive" -C press-0.11.0
cd press-0.11.0
./press version
```

The macOS archives are unsigned. If Gatekeeper blocks a verified copy, you can review that specific attempt under **System Settings → Privacy & Security** and use **Open Anyway** if you trust the binary. Follow your organisation's rules for unsigned software.

## First start

For a new site, run `press serve` from the intended working directory. The default listener is `http://127.0.0.1:8080`. Keep the setup URL private. See [first sign-in and setup link recovery](guide/install.md). For rotation with an explicit address use the same `--addr` as for `serve`.

## Mail and readers

For authenticated SMTP, supply `PRESS_SMTP_PASSWORD` through the private server environment. Press presents this password to the configured host. Restrict changes to trusted staff. Outbox access requires both user and settings management permissions. When SMTP is configured, Press redacts link tokens from the recent delivery history. See [mail setup and testing](guide/problems.md#mail-does-not-arrive).

Registration under **Settings → Readers** is off by default. New readers are Subscribers. Email verification is on by default. Disabling it lets someone register with another person's address. See [privacy requests](guide/privacy.md) and [staff accounts](guide/people.md).

## Operations

Only owners can change the two-factor requirement, audit retention, release-feed URL and head and footer code. See [accounts and operations](accounts.md) for role capabilities, recovery and release-feed format and [administration](admin.md) for editing and media.

## Safe mode

Owners can add site-wide code under **Appearance → Head and footer code**. Adding code allows inline scripts and styles on public pages. Set `PRESS_SAFE_MODE=true` or `safe_mode = true` in TOML and restart Press to skip these snippets and use the standard public Content Security Policy. For a plugin fault see [Common problems](guide/problems.md).

## Add a plugin

Check a package with `press plugin test DIRECTORY`. Open **Plugins → Add plugin** and choose the ZIP. Review the requested capabilities and exact outbound HTTPS endpoints before approving them. Install without activating if you first need to supply required settings. Press stores the uploaded guest, settings, approvals and plugin data in the site database. Compiled Wasm artifacts under `<data>/plugins/wasm` are a cache and can be regenerated.

Press pauses plugins that repeatedly fail or exhaust their execution time. Check the error log and resolve the cause before activating a paused plugin again.

### Local services

Plugins can reach private addresses only if the server allows them. A single site allows Ollama's standard address, `http://127.0.0.1:11434`. To use other addresses for the [writing assistant](plugins/assistant.md), set `local_services = ["http://127.0.0.1:11435"]` in the TOML configuration or `PRESS_LOCAL_SERVICES` to a comma-separated list. An empty list allows none. A network of sites allows none by default.

## Connect applications and agents

In **Profile → Application tokens**, name the token, select the scopes it needs, and choose an expiry. Copy the secret when Press shows it and store it privately. Use it as an HTTP bearer token. Revoke a token from Profile. Owners can also revoke other users' tokens.

To let a browser frontend on another origin read published content, open **Settings → Headless** and enter its exact origin, including the scheme and any non-default port. CORS is off by default. It applies to supported public read routes and does not allow credentials or writes.

Run `press help` or `press help <command>` for local operator commands. Run the server with the same configuration and use `/api/v1/mcp` for MCP over HTTP, or start `press mcp` for stdio with a scoped application token in `PRESS_TOKEN`. [CLI reference](cli.md) · [MCP setup and scopes](mcp.md)

## Move from WordPress

Follow the [WordPress import and verification guide](import.md). For local media use `press import wordpress FILE --uploads PATH` with an uploads directory or ZIP.

## Export content

Under **Tools → Export**, choose **Export WordPress XML** for WXR. For a portable content snapshot, run `press export json --json`, then `press export download JOB FILE`. Both jobs produce downloadable files. Restore Press JSON into a site without content with `press import json FILE`. JSON carries item languages and translation links. Use a database and file backup to recover accounts, appearance and plugin state.

Use `press export static NEW_DIRECTORY` to write the anonymously accessible site and its local assets into a new directory.

## Back up a site

See [Backups](guide/backups.md) for scheduling, retention and same-site restore. Press always keeps the newest daily backup and safety backups.

- **Copies outside the server.** Choose S3-compatible storage, such as Amazon S3, Cloudflare R2, Backblaze B2 or MinIO, and enter its address, bucket and keys. Press checks them before saving. The keys need permission to read, write, list and delete files. A private storage address must be listed in `local_services`.
- **A server folder.** To copy to a mounted disk, set `backup_dir` in the TOML configuration or `PRESS_BACKUP_DIR`. Each site gets its own folder in it. A missing folder is reported as a failure, so a disconnected disk is noticed.
- **Failures.** A failed backup or copy appears in **Tools → Site health** and is emailed to the site's administrators.

Backups on the same disk share space with unchanged media files, so a daily backup mostly costs the size of the database.

To restore on another server, use [`press restore`](cli.md#restore) with the downloaded or outside file. Keep the configuration and setup key with your recovery materials. Without the setup key, stored plugin and storage keys must be entered again.

PostgreSQL requires compatible `pg_dump` and `pg_restore` binaries on the service’s PATH. The database user needs permission to create and replace the site schema.

## Redirect old addresses

Editors and site owners can [manage individual redirects](guide/sharing.md). Automatic redirects also cover changed term addresses.

- Enter a path such as `/old-page`, or `/old/*` for everything below `/old`. A new address that ends in `/*` keeps the rest of the old one.
- Choose a permanent move (301), a temporary move (302) or a page that is gone (410).
- A page always comes before a redirect with the same address. The closest redirect wins.
- **Import CSV** reads the columns old address, new address and status. The status can be left out and is then 301. Commas, semicolons and tabs work. Press adds the good lines and lists every duplicate, loop and mistake by line number.
- **Missing pages** lists the addresses that visitors did not find in the last 30 days. Choose **Create redirect** next to one. Press stores the path and a daily count, without the query, IP address or browser. Visits by signed-in staff are not counted.

A redirect cannot match the part after a question mark. Old WordPress addresses such as `/?p=12` are handled by the WordPress import.

## Feeds and languages

See [More languages](guide/languages.md) for content language tags and translated menus. Linked public items include reciprocal language alternates.

The site publishes RSS at `/feed.xml`. Author and date archives also have a `feed.xml` below the archive path. Search results are available at `/search/feed.xml?s=search+words`. For a non-default language, start the feed path with its prefix, such as `/uk/search/feed.xml?s=сад`.

## Serve multiple sites

Point every site hostname at the deployment in DNS and configure TLS for each hostname at the proxy. Enable the network with the configuration and data directory of the existing site:

```sh
press network enable --hostname first.example.com
press site create --hostname second.example.com --title "Second site" --email owner@example.com
press setup-link --site second.example.com
press option set --site second.example.com site.title '"Second site"'
```

Keep the network owner key private. Sign in at `/network/` on the primary hostname to manage sites in the browser. The existing site becomes the primary and keeps its database and files. The network registry lives in `network/registry.db`. Secondary SQLite databases and site files live in `network/sites/<site-id>/`. On PostgreSQL each secondary site has its own schema, with files still stored in that site's directory. Accounts, sessions, media and plugins are site-specific.

Pass the original HTTP `Host` through the proxy, or configure the proxy to overwrite `X-Forwarded-Host` with that hostname on every request. Set `PRESS_TRUSTED_PROXIES` to the proxy's exact CIDR so Press accepts the proxy header only from that proxy. Point per-site CLI commands at the desired hostname with `--site`. Network-wide management uses `press network` and `press site`.

## Run as a Linux service

For the site owner’s domain, mail and launch checklist, see [Go live](guide/go-live.md).

When changing the domain, port or protocol of a standalone site, stop Press and transfer the full data directory, including `backups/managed`. Preserve the original setup key and database, including a separate PostgreSQL database if used. Keep the same database driver. Protect the original files until you have downloaded an earlier backup and made a new one at the new address.

New managed backups carry a site tag derived from the setup key and original installation record. To recognise older backups after a move, Press reads the setup record from the SQLite snapshot or uses a compatible `pg_restore` on PATH to inspect the PostgreSQL dump offline. Unmatched backups stay on disk but do not appear in the list. Multisite backups still require the original configured address.

Install the binary at `/usr/local/bin/press` and create an unprivileged `press` system account. Save this example as `/etc/systemd/system/press.service`. It keeps the HTTP listener on loopback. A public deployment can use TLS files or an HTTPS reverse proxy with the public `PRESS_BASE_URL` and the proxy's CIDR in `PRESS_TRUSTED_PROXIES`.

```ini
[Unit]
Description=Opesora Press
After=network.target

[Service]
User=press
Group=press
StateDirectory=press
StateDirectoryMode=0700
Environment=PRESS_DATA_DIR=/var/lib/press
ExecStart=/usr/local/bin/press serve
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Run `sudo systemctl daemon-reload` and `sudo systemctl enable --now press`. Read the first-run URL in `/var/lib/press/setup.log` as the service user or administrator. Keep the listener private while claiming the site over loopback.

## Data location and PostgreSQL

SQLite starts in `.opesora-press/` under the working directory. Use `PRESS_DATA_DIR` or `data_dir` in `press.toml` for a stable location. Keep `press.db`, `setup.key`, `media/` and `themes/` private. Image `variants/` can be regenerated. SQLite uses WAL and defaults to `synchronous=NORMAL`. Set `PRESS_SQLITE_SYNCHRONOUS=full` or `[sqlite]` with `synchronous = "full"` to flush the WAL on each commit.

For PostgreSQL, provision a dedicated database and give the Press database role permission to create tables and indexes there. Generate a private 32-byte random setup key once, for example with `openssl rand -out /var/lib/press/setup.key 32` on Linux or macOS, and restrict file access to the service account. Keep the same key across starts. A minimal `press.toml` looks like this.

```toml
db_driver = "postgres"
data_dir = "/var/lib/press"
setup_key_file = "/var/lib/press/setup.key"
```

Set `PRESS_DATABASE_URL` to the PostgreSQL connection URI in the service's private environment. Use the SSL mode required by your database server. You can also set `PRESS_DB_DRIVER=postgres`, `PRESS_DATA_DIR`, and `PRESS_SETUP_KEY_FILE` entirely in the environment. `PRESS_CONFIG` or `serve --config PATH` chooses the TOML file. The data directory still holds media, installed themes, and upgrade backups.

## Back up and upgrade

For a local SQLite installation with default paths see [Update Press](guide/update.md). For managed upgrades use the service account and its configuration throughout.

1. Stop all Press processes that write to the site. Keep a separate copy of the media, installed themes, configuration and setup key. For SQLite, use the currently installed binary's `press backup --output /path/to/new-backup` for a consistent database snapshot plus media and themes. Keep the saved database with those files.
2. For PostgreSQL, keep a custom-format dump alongside the files. Use the same host, port, user, database and TLS settings as Press. For example, with PostgreSQL client settings and a password file in place, run `pg_dump --host=localhost --port=5432 --username=press --dbname=press --format=custom --no-password --file=press.dump`. Automatic backups require a compatible `pg_dump` on the Press service's PATH and a PostgreSQL connection URI in `PRESS_DATABASE_URL` or `database_url`. Use a client key configuration without an inline `sslpassword`.
3. Extract the new binary to a new directory and point it at the existing configuration and data directory. Run `press migrate --dry-run` with that configuration to see pending migration numbers.
4. Start the new binary. Before changing an existing schema, Press writes `backups/<UTC timestamp>-pre-0.11.0.db` in the data directory and keeps the five most recent automatic database backups. SQLite uses `VACUUM INTO`. The PostgreSQL `.db` file is a custom-format dump. Startup refuses to migrate an existing PostgreSQL database if it cannot complete the dump.
5. Read the migration log, sign in, and open a published post and its media. A failed migration rolls back the transaction and names the saved backup. To restore after a successful upgrade, stop Press and restore the old binary with the matching database and files. Restore SQLite into a clean data directory so leftover WAL files cannot be applied to the copy. Restore a PostgreSQL dump with `pg_restore --exit-on-error --dbname=press_restore` followed by the dump path, into an empty database configured for the site.


