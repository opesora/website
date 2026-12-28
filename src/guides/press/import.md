# WordPress import

For a first move, follow [Coming from WordPress](guide/wordpress.md). It includes a list of familiar tasks and their Press names.

In **Tools → Import**, choose a WordPress XML export and select **Run dry run**. Browser requests accept up to 64 MiB. The review shows source counts, the SHA-256, and bounded examples of findings and redirect candidates. The full report is available as JSON Lines. The review makes no content writes and does not contact the original site.

Apply sends the reviewed file and checksum to a job. Leave the media hostname empty to apply without remote downloads. An approved hostname enables HTTPS downloads only for that host, using Press’s public-address dialer, a 15-second deadline, and an 8 MiB per-file limit. Redirect responses are rejected. The status panel offers a failed job for retry. Verification compares content with the chosen WXR and gives item counts, normalized body checksums and mismatch examples.

The CLI supports large local exports and local uploads. A local directory or ZIP and an approved remote host are mutually exclusive.

```sh
press import wordpress garden.xml --dry-run --json
press import wordpress garden.xml --review SHA256 --uploads uploads.zip --json
press import wordpress garden.xml --review SHA256 --approve-host garden.example.test --json
press import verify garden.xml --json
```

The worker saves content in chunks of up to 32 records, flushing before adding another record when the decoded input for the batch would exceed 8 MiB. A single record can exceed the batch byte target within the reader’s record limit. The durable map keys items by normalized source site and post ID. A failing item can be reported and skipped while later items continue. A second pass links children whose parents arrived later in the file.

The worker uses core services for authors and source roles, registered comment threads and moderation states, menus, local media, native terms and custom taxonomy assignments. Existing accounts with colliding logins or email addresses are left alone. Authors with shared or invalid emails use a reserved invalid destination. Imported accounts with a valid, unique email can sign in with supported phpass or WordPress bcrypt hashes. Their first sign-in rehashes the password in the sign-in transaction. Other accounts require a password reset where a usable email exists. Guest and registered discussion threads use the same Press content and parent validation.

Basic classic markup and equivalent Gutenberg fragments map to native blocks. Custom HTML covers remaining fragments and accepted Embed URLs use the Embed block. The worker maps featured images and supported inline images to local media and rewrites recognized internal content links. It records legacy route mappings and declined candidates. Live routes serve a 301 for a sole WordPress post ID or an eligible legacy path after native routing finds no match. Unrecoverable XML syntax, oversized XML tokens and excessive nesting stop the scan. Parser offsets refer to the decoded UTF‑8 stream.
