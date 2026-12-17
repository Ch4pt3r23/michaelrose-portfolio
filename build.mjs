// Builds the static pages Hera serves for michaelrose.uk into dist/:
//   index.html (the homepage from worker.js), contact.html and thanks.html (same look).
// Deploy: scp dist/*.html hera:.local/share/cv-server/public/
// CV.html, CV.pdf and headshot.jpg come from the vault (GTD/Reference/Work), not from here.
import fs from "node:fs";
import worker from "./worker.js";

const home = await (await worker.fetch(new Request("https://michaelrose.uk/"))).text();
const head = home.slice(0, home.indexOf("<main>") + "<main>".length);
const foot = home.slice(home.indexOf("</main>"));

const page = (title, main) =>
  head.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
      .replace(/<nav>[\s\S]*?<\/nav>/, `<nav>\n  <a href="/">Home</a>\n  <a href="/cv">My CV</a>\n</nav>`) +
  main + foot;

const extraCss = `<style>
  form { display: grid; gap: .9rem; text-align: left; }
  label { font: 600 .8rem system-ui, sans-serif; letter-spacing: .04em; color: var(--muted); display: grid; gap: .3rem; }
  input, textarea { font: 1rem/1.5 Georgia, serif; color: var(--fg); background: var(--card); border: 1px solid var(--rule);
                    border-radius: 8px; padding: .6rem .8rem; width: 100%; }
  input:focus, textarea:focus { outline: 2px solid var(--accent); outline-offset: 1px; border-color: var(--accent); }
  textarea { min-height: 9rem; resize: vertical; }
  .hp { position: absolute; left: -9999px; }
  .err { display: none; color: #8a2d1c; font: .9rem system-ui, sans-serif; margin: 0; }
  button.btn { cursor: pointer; justify-self: start; margin: 0; }
</style>
</head>`;

const contact = page("Say hello, Michael Rose", `

<h2>Say hello</h2>
<div class="job">
  <p>Thanks for getting in touch. Leave a message and your email address, and I'll reply as soon as I can.</p>
  <p class="err" id="err">Please add your name, a valid email address and a message, then try again.</p>
  <form method="post" action="/contact">
    <label>Your name <input name="name" autocomplete="name" required maxlength="100"></label>
    <label>Your email <input name="email" type="email" autocomplete="email" required maxlength="200"></label>
    <label>Message <textarea name="message" required maxlength="5000"></textarea></label>
    <label class="hp" aria-hidden="true">Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label>
    <button class="btn solid" type="submit">Send message</button>
  </form>
</div>
<script>if (location.search.includes("error")) document.getElementById("err").style.display = "block";</script>

`).replace("</head>", extraCss);

const thanks = page("Thank you, Michael Rose", `

<h2>Message sent</h2>
<div class="cta">
  <p>Thank you, your message is on its way. I'll get back to you soon.</p>
  <a class="btn solid" href="/">Back to the homepage</a><a class="btn" href="/cv">My CV</a>
</div>

`);

fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/index.html", home);
fs.writeFileSync("dist/contact.html", contact);
fs.writeFileSync("dist/thanks.html", thanks);
console.log("built dist/index.html, dist/contact.html, dist/thanks.html");
