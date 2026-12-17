# michaelrose.uk

## How the site is really served (checked 2026-12-17)

michaelrose.uk and www.michaelrose.uk are served from **Hera**, not from a Cloudflare Worker:

- `cv-server.service` (systemd user service) runs `~/.local/share/cv-server/server.js` on 127.0.0.1:8793.
- The `cloudflared-hera` tunnel (`~/.cloudflared/config.yml`) maps both hostnames to that port.
- Static files live in `~/.local/share/cv-server/public/` and are read on every request, so replacing a file needs no restart. Changing `server.js` does: `systemctl --user restart cv-server`.

The Worker `portfolio-landing` (`wrangler.toml`) is **not** bound to the domain. `wrangler deploy` only updates `portfolio-landing.<subdomain>.workers.dev`.

## Files

```
worker.js        homepage HTML (also a working Worker, used as the page source)
photo.js         headshot as base64, for the Worker only
build.mjs        node build.mjs -> dist/index.html, dist/contact.html, dist/thanks.html
hera/server.js   the server that runs on Hera (copy of record)
```

The CV page (`CV.html`), `CV.pdf` and `headshot.jpg` are built in the Obsidian vault (`GTD/Reference/Work/`, `build_cv.py`) and copied to Hera separately.

## Deploy

```bash
node build.mjs
scp dist/*.html hera:.local/share/cv-server/public/
scp hera/server.js hera:.local/share/cv-server/server.js && ssh hera systemctl --user restart cv-server
```

## Contact form

`/contact` posts to the server, which saves each message to:

1. `~/.local/share/cv-server-inbox/` on Hera (always, the safe copy)
2. `~/Obsidian/POCKET/Contact form/` on Hera (reaches other devices when Hera's vault syncs)
3. Email via iCloud SMTP, only when `~/.config/cv-server/smtp.env` on Hera holds:

```
SMTP_USER=<Apple ID email>
SMTP_PASS=<app-specific password from account.apple.com>
MAIL_TO=hello@michaelrose.uk
```

Then `systemctl --user restart cv-server`. hello@michaelrose.uk is an iCloud custom-domain address (MX is iCloud), so Cloudflare Email Routing is not used.

Spam guards: hidden honeypot field, 5 messages per IP per hour, size limits. The unit has `ReadWritePaths` for the two folders above; everything else in home is read-only.
