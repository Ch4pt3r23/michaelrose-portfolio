// Zero-dependency server for michaelrose.uk (homepage, CV page, PDF, contact form). Runs on Hera
// as the user service cv-server.service, behind the cloudflared-hera tunnel. Source of truth:
// github.com/Ch4pt3r23/michaelrose-portfolio (hera/server.js); copy to ~/.local/share/cv-server/.
// Paths are matched case-insensitively, so /cv, /CV and /Cv/ all serve the CV.
//
// POST /contact saves each message twice and optionally emails it:
//   1. INBOX_DIR (always): ~/.local/share/cv-server-inbox/, the safe copy.
//   2. NOTE_DIR: a Markdown note in the vault's POCKET inbox on Hera, synced by Obsidian Sync.
//   3. Email through iCloud SMTP, only when ~/.config/cv-server/smtp.env sets SMTP_USER,
//      SMTP_PASS (an Apple app-specific password) and MAIL_TO. Sent with curl, no npm packages.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = path.join(__dirname, 'public');
const HOME = process.env.HOME || '/home/ch23';
const INBOX_DIR = process.env.INBOX_DIR || path.join(HOME, '.local/share/cv-server-inbox');
const NOTE_DIR = process.env.NOTE_DIR || path.join(HOME, 'Obsidian/POCKET/Contact form');
const HTML = 'text/html; charset=utf-8';
const PDF = 'application/pdf';
const FILES = {
  '/': ['index.html', HTML],
  '/index.html': ['index.html', HTML],
  '/cv': ['CV.html', HTML],
  '/cv/': ['CV.html', HTML],
  '/cv.html': ['CV.html', HTML],
  '/cv.pdf': ['CV.pdf', PDF],
  '/cv/cv.pdf': ['CV.pdf', PDF],
  '/headshot.jpg': ['headshot.jpg', 'image/jpeg'],
  '/cv/headshot.jpg': ['headshot.jpg', 'image/jpeg'],
  '/contact': ['contact.html', HTML],
  '/contact/': ['contact.html', HTML],
  '/thanks': ['thanks.html', HTML],
};

// Very small rate limit: at most 5 messages per IP per hour.
const hits = new Map();
function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 3600e3);
  list.push(now); hits.set(ip, list);
  return list.length > 5;
}

const clean = (s, max) => String(s || '').replace(/\r/g, '').slice(0, max).trim();
const oneLine = (s, max) => clean(s, max).replace(/[\n\t]+/g, ' ');

function saveAndSend(m) {
  const stamp = new Date().toISOString();
  const day = stamp.slice(0, 10), hm = stamp.slice(11, 16).replace(':', '');
  const safeName = m.name.replace(/[^\p{L}\p{N} .'-]/gu, '').slice(0, 40) || 'Someone';
  const file = `${day} ${hm} ${safeName}.md`;
  const note = [
    '---',
    `source: michaelrose.uk contact form`,
    `received: ${stamp}`,
    `name: ${JSON.stringify(m.name)}`,
    `email: ${JSON.stringify(m.email)}`,
    `tags: [contact-form]`,
    '---',
    '',
    `# Message from ${m.name}`,
    '',
    `Reply to: ${m.email}`,
    '',
    m.message,
    '',
    '- [ ] Reply to this message',
    '',
  ].join('\n');
  fs.mkdirSync(INBOX_DIR, { recursive: true });
  fs.writeFileSync(path.join(INBOX_DIR, file), note);
  try { fs.mkdirSync(NOTE_DIR, { recursive: true }); fs.writeFileSync(path.join(NOTE_DIR, file), note); }
  catch (e) { console.error('vault note failed:', e.message); }

  const { SMTP_USER, SMTP_PASS, MAIL_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !MAIL_TO) return;
  const from = process.env.MAIL_FROM || 'hello@michaelrose.uk';
  const mail = [
    `From: michaelrose.uk <${from}>`,
    `To: ${MAIL_TO}`,
    `Reply-To: ${m.name} <${m.email}>`,
    `Subject: Website message from ${m.name}`,
    `Date: ${new Date().toUTCString()}`,
    'Content-Type: text/plain; charset=utf-8',
    '',
    `${m.name} <${m.email}> wrote via michaelrose.uk:`,
    '',
    m.message,
    '',
  ].join('\r\n');
  const curl = spawn('curl', ['-sS', '--ssl-reqd', '--url', 'smtp://smtp.mail.me.com:587',
    '--user', `${SMTP_USER}:${SMTP_PASS}`, '--mail-from', from, '--mail-rcpt', MAIL_TO, '-T', '-']);
  curl.stderr.on('data', d => console.error('smtp:', String(d).trim()));
  curl.on('error', e => console.error('smtp spawn failed:', e.message));
  curl.stdin.end(mail);
}

function serve(res, p) {
  const hit = FILES[p];
  if (!hit) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
  fs.readFile(path.join(ROOT, hit[0]), (err, buf) => {
    if (err) { res.writeHead(500); return res.end('Error'); }
    res.writeHead(200, {
      'Content-Type': hit[1],
      'Cache-Control': p.startsWith('/contact') || p === '/thanks' ? 'no-store' : 'public, max-age=300',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(buf);
  });
}

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent((req.url || '/').split('?')[0]).toLowerCase(); }
  catch { res.writeHead(400); return res.end('Bad request'); }

  if (req.method === 'POST' && (p === '/contact' || p === '/contact/')) {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 20000) req.destroy(); });
    req.on('end', () => {
      const f = new URLSearchParams(body);
      const back = (q) => { res.writeHead(303, { Location: q }); res.end(); };
      if (f.get('website')) return back('/thanks'); // honeypot: bots fill it, people never see it
      const m = { name: oneLine(f.get('name'), 100), email: oneLine(f.get('email'), 200), message: clean(f.get('message'), 5000) };
      if (!m.name || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(m.email) || m.message.length < 2) return back('/contact?error=1');
      const ip = req.headers['cf-connecting-ip'] || req.socket.remoteAddress;
      if (limited(ip)) return back('/contact?error=busy');
      try { saveAndSend(m); } catch (e) { console.error('save failed:', e.message); return back('/contact?error=save'); }
      back('/thanks');
    });
    return;
  }
  serve(res, p);
}).listen(8793, '127.0.0.1');
