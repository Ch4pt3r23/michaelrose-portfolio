// michaelrose.uk: a single-page site served by a Cloudflare Worker.
// Styled to match the CV (GTD/Reference/Work/cv-template.html in the Obsidian vault):
// warm paper background, Georgia serif, green accent, quiet cards.
// The headshot is base64 in photo.js and served at /headshot.jpg.

import { PHOTO_B64 } from "./photo.js";

const HTML = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Michael Rose, educator and counsellor-in-training</title>
<meta name="description" content="Michael Rose: QTS-qualified primary teacher (PGCE, University of Brighton) and counsellor-in-training at Cardiff and Vale College, based in Barry, Vale of Glamorgan.">
<style>
  :root {
    --bg: #f4f2ec; --card: #fffefb; --fg: #1d1d1b; --muted: #5d5b55; --accent: #2f5d50;
    --tint: #e8efe9; --rule: #e0dcd1; --shadow: 0 1px 2px rgba(40,40,30,.05), 0 3px 10px rgba(40,40,30,.05);
    color-scheme: light;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 18px/1.6 Georgia, "Iowan Old Style", serif; }
  main { max-width: 48rem; margin: 0 auto; padding: 2.5rem 16px 3rem; }
  a { color: var(--accent); }

  nav { max-width: 48rem; margin: 0 auto; padding: 1.2rem 16px 0; display: flex; justify-content: flex-end; gap: 1.4rem;
        font: 600 .8rem system-ui, sans-serif; letter-spacing: .06em; text-transform: uppercase; }
  nav a { text-decoration: none; color: var(--muted); }
  nav a:hover { color: var(--accent); }

  header { display: flex; gap: 1.6rem; align-items: center; padding: 1.6rem 1.8rem;
           background: linear-gradient(135deg, var(--tint), var(--card) 70%);
           border: 1px solid var(--rule); border-radius: 14px; box-shadow: var(--shadow); }
  .photo { width: 8.5rem; height: 8.5rem; flex: none; border-radius: 50%; object-fit: cover;
           border: 4px solid var(--card); box-shadow: 0 0 0 1px var(--rule), var(--shadow); }
  h1 { font-size: 2.1rem; margin: 0; letter-spacing: .01em; line-height: 1.15; }
  .tag { color: var(--accent); margin: .3rem 0 .5rem; font-size: 1.05rem; font-style: italic; }
  .contact { color: var(--muted); font-size: .9rem; margin: 0; }
  .status { display: inline-block; margin-bottom: .6rem; padding: .2rem .75rem; border-radius: 999px;
            background: var(--tint); color: var(--accent); font: 600 .75rem system-ui, sans-serif; letter-spacing: .03em; }
  .btn { display: inline-block; margin: .9rem .4rem 0 0; padding: .45rem 1.1rem; border: 2px solid var(--accent);
         border-radius: 999px; color: var(--accent); background: var(--card);
         font: 600 .85rem system-ui, sans-serif; text-decoration: none; }
  .btn:hover, .btn.solid { background: var(--accent); color: var(--card); }
  .btn.solid:hover { background: var(--card); color: var(--accent); }
  @media (max-width: 34rem) { header { flex-direction: column; text-align: center; } }

  h2 { font: 700 .78rem system-ui, sans-serif; text-transform: uppercase; letter-spacing: .14em;
       color: var(--accent); margin: 2.4rem 0 .8rem; display: flex; align-items: center; gap: .6rem; scroll-margin-top: 1rem; }
  h2::before { content: ""; width: 1.4rem; height: 3px; border-radius: 2px; background: var(--accent); }
  h2::after { content: ""; flex: 1; height: 1px; background: var(--rule); }

  .panel { background: var(--tint); border-left: 3px solid var(--accent); border-radius: 0 10px 10px 0;
           padding: .9rem 1.2rem; margin: 0 0 .6rem; }
  .panel p { margin: 0; }
  .panel p + p { margin-top: .7rem; }

  .job { background: var(--card); border: 1px solid var(--rule); border-radius: 10px; box-shadow: var(--shadow);
         padding: .75rem 1.1rem; margin: 0 0 .6rem; }
  .job h3 { font-size: 1rem; margin: 0; line-height: 1.35; }
  .job .when { display: block; color: var(--muted); font: .82rem/1.5 system-ui, sans-serif; margin-top: .15rem; }
  .job p, .job ul { margin: .4rem 0 0; font-size: .95rem; }
  ul { padding-left: 1.2rem; }
  li::marker { color: var(--accent); }

  .cols { display: grid; gap: 0 1.2rem; grid-template-columns: 1fr; }
  .cols section { background: var(--card); border: 1px solid var(--rule); border-radius: 10px;
                  box-shadow: var(--shadow); padding: 0 1.1rem .6rem; margin-top: 2.4rem; }
  .cols section h2 { margin-top: 1rem; }
  .cols ul { font-size: .95rem; }
  @media (min-width: 40rem) { .cols { grid-template-columns: 1fr 1fr; } }

  .cta { text-align: center; background: linear-gradient(135deg, var(--tint), var(--card) 70%);
         border: 1px solid var(--rule); border-radius: 14px; box-shadow: var(--shadow); padding: 1.6rem 1.8rem; }
  .cta p { margin: 0 auto; max-width: 34rem; }

  .ico { width: 1em; height: 1em; vertical-align: -.15em; margin-right: .4rem; }
  .lead { font-size: 1.15rem; color: var(--accent); }
  .more { display: inline-block; margin-top: .5rem; font: 600 .82rem system-ui, sans-serif; text-decoration: none; }
  .more:hover { text-decoration: underline; }
  .job { padding-bottom: .9rem; }

  footer { max-width: 48rem; margin: 0 auto; padding: 0 16px 2.5rem; color: var(--muted);
           font: .8rem system-ui, sans-serif; text-align: center; }
</style>
</head>
<body>

<nav>
  <a href="#about">About</a>
  <a href="#highlights">Highlights</a>
  <a href="#contact">Contact</a>
  <a href="/cv">My CV</a>
</nav>

<main>

<header>
  <img class="photo" src="/headshot.jpg" alt="Michael Rose" width="136" height="136">
  <div>
    <span class="status">Open to education, mentoring and counselling-support roles</span>
    <h1>Michael Rose</h1>
    <p class="tag">Teacher, mentor and counsellor-in-training</p>
    <p class="contact">Barry, Vale of Glamorgan &middot; <a href="mailto:hello@michaelrose.uk">hello@michaelrose.uk</a> &middot; <a href="https://linkedin.com/in/michaelroseagain">LinkedIn</a></p>
    <a class="btn solid" href="#contact">Get in touch</a><a class="btn" href="/cv.pdf" download="Michael-Rose-CV.pdf"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 3v5h7V3M8 21v-7h8v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Download CV</a>
  </div>
</header>

<h2 id="about">About me</h2>
<div class="panel">
  <p class="lead"><em>I believe every learner deserves to be seen.</em></p>
  <p>I'm a qualified primary teacher who has spent most of the last decade with the young people mainstream school finds hardest to hold: in pupil referral units, inclusion projects and a home-education project I set up myself. Now I'm training as a counsellor at Cardiff and Vale College, bringing the same person-centred way of working to adults as well as children.</p>
  <p>My route here wasn't a straight line. I studied journalism and philosophy, worked as a web editor and writer, and spent years teaching meditation and running retreats at the Brighton Buddhist Centre. Each of those still shapes how I listen, explain and hold a group.</p>
  <p>I may be on the autism spectrum and have ADHD, lived experience that shapes how I teach, mentor and advocate.</p>
</div>

<h2 id="highlights">Highlights</h2>

<div class="job">
  <h3>Founding the Phoenix Education Project</h3>
  <span class="when">Frome &middot; 2018 &ndash; 2022</span>
  <p>I founded and led a home-education project for 18 KS2 and KS3 students with ALN and SEMH needs, young people who couldn't access mainstream school. I designed the curriculum, taught, assessed and worked closely with parents to build a setting where they felt safe enough to learn.</p>
  <a class="more" href="/cv#teaching-and-facilitation">My CV &rarr;</a>
</div>

<div class="job">
  <h3>Training as a counsellor</h3>
  <span class="when">Cardiff and Vale College &middot; 2025 &ndash; present</span>
  <p>I'm working through the Level 3 Certificate in Counselling Studies, grounded in person-centred theory and the BACP ethical framework. I was named Learner of the Year at Level 2 and now serve as my class's representative.</p>
  <a class="more" href="/cv#counselling-training">My CV &rarr;</a>
</div>

<div class="job">
  <h3>Running men's mentoring groups</h3>
  <span class="when">JourneymanUK, voluntary &middot; 2018 &ndash; 2024</span>
  <p>As a volunteer, I founded and ran men's mentoring groups in Glastonbury and Frome, offering group and one-to-one support. It is where I learned how much can change when people are listened to properly.</p>
  <a class="more" href="/cv#teaching-and-facilitation">My CV &rarr;</a>
</div>

<h2 id="contact">Contact</h2>
<div class="cta">
  <p>I'm looking for roles in education, mentoring and counselling support, in Wales and beyond. If you think we might be a good fit, I'd love to hear from you.</p>
  <a class="btn solid" href="mailto:hello@michaelrose.uk">Say hello</a><a class="btn" href="/cv.pdf" download="Michael-Rose-CV.pdf"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 3v5h7V3M8 21v-7h8v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Download CV</a>
</div>

</main>

<footer>&copy; 2026 Michael Rose &middot; Barry, Vale of Glamorgan &middot; <a href="mailto:hello@michaelrose.uk">hello@michaelrose.uk</a></footer>

</body>
</html>`;

function photo() {
  const bin = atob(PHOTO_B64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(bytes, {
    headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=86400" },
  });
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === "/headshot.jpg") return photo();
    return new Response(HTML, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=300",
        "x-content-type-options": "nosniff",
      },
    });
  },
};
