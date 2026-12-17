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

  footer { max-width: 48rem; margin: 0 auto; padding: 0 16px 2.5rem; color: var(--muted);
           font: .8rem system-ui, sans-serif; text-align: center; }
</style>
</head>
<body>

<nav>
  <a href="/cv">CV</a>
  <a href="#experience">Experience</a>
  <a href="#about">About</a>
  <a href="#contact">Contact</a>
</nav>

<main>

<header>
  <img class="photo" src="/headshot.jpg" alt="Michael Rose" width="136" height="136">
  <div>
    <span class="status">Open to education, mentoring and counselling-support roles</span>
    <h1>Michael Rose</h1>
    <p class="tag">Educator (QTS &amp; PGCE) &amp; counsellor-in-training</p>
    <p class="contact">Barry, Vale of Glamorgan &middot; <a href="mailto:hello@michaelrose.uk">hello@michaelrose.uk</a> &middot; <a href="https://linkedin.com/in/michaelroseagain">LinkedIn</a></p>
    <a class="btn solid" href="/cv">Read my CV</a><a class="btn" href="#contact">Get in touch</a>
  </div>
</header>

<h2>Profile</h2>
<div class="panel">
  <p>Qualified primary teacher (PGCE, QTS) with over ten years in mainstream, alternative-provision and home-education settings, including SEN, ALN and SEMH support. Currently studying the Level 3 Certificate in Counselling Studies at Cardiff and Vale College, where I was named Learner of the Year and now serve as Class Representative.</p>
</div>

<h2>Counselling training</h2>
<div class="job">
  <h3>Level 3 Certificate in Counselling Studies, Cardiff and Vale College</h3>
  <span class="when">2025 &ndash; present (in progress)</span>
  <ul>
    <li>Learner of the Year (L2), Cardiff and Vale College</li>
    <li>Class Representative (L3)</li>
    <li>Person-centred theory, core conditions, ethics (BACP framework), reflective practice, skills triads</li>
  </ul>
</div>

<h2 id="experience">Teaching and facilitation</h2>
<div class="job">
  <h3>KS2 Teacher (Year 3/4), Lower KS2 Lead, Computing, Science and RE coordinator</h3>
  <span class="when">Baltonsborough Primary School, Glastonbury &middot; Sept 2022 &ndash; Jul 2023</span>
</div>
<div class="job">
  <h3>KS2 Class Teacher (fixed term)</h3>
  <span class="when">St Michael's Junior School, Bath &middot; Apr &ndash; Sept 2022</span>
</div>
<div class="job">
  <h3>Director and Lead Facilitator</h3>
  <span class="when">Phoenix Education Project, Frome &middot; Jun 2018 &ndash; Apr 2022</span>
  <p>Founded and led a home-education project for 18 KS2 and KS3 students with ALN and SEMH needs: bespoke curricula, planning, delivery, assessment and parent liaison, in a safe and nurturing setting for young people who couldn't access mainstream school.</p>
</div>
<div class="job">
  <h3>KS2/3 Teacher, Primary Curriculum and IT Coordinator</h3>
  <span class="when">The Tor School (PRU), Glastonbury &middot; Sept 2018 &ndash; Sept 2019</span>
  <p>Teaching young people excluded from mainstream school, rebuilding confidence, trust and a love of learning alongside academic progress.</p>
</div>
<div class="job">
  <h3>Primary Teacher, Maths and Science Subject Leader</h3>
  <span class="when">Mendip Inclusion Project School &middot; Sept 2017 &ndash; Jul 2018</span>
</div>
<div class="job">
  <h3>Supply teacher, KS2</h3>
  <span class="when">Various schools via agency &middot; Sept 2016 &ndash; Jul 2017</span>
</div>
<div class="job">
  <h3>Class Teacher (Year 3/4), IT and DT Subject Leader</h3>
  <span class="when">Chilmark and Fonthill Bishop CofE Primary &middot; Sept 2013 &ndash; Jul 2016</span>
</div>
<div class="job">
  <h3>Group facilitator and Local Group Coordinator</h3>
  <span class="when">JourneymanUK (voluntary) &middot; 2018 &ndash; 2024</span>
  <p>Founded and ran men's mentoring groups in Glastonbury and Frome, including 1:1 and group support.</p>
</div>
<div class="job">
  <h3>Meditation teacher and Education Programme Coordinator</h3>
  <span class="when">Brighton Buddhist Centre &middot; 2003 &ndash; 2010</span>
  <p>Taught meditation and designed and ran retreats and courses for adult groups.</p>
</div>

<h2>Other work</h2>
<div class="job">
  <h3>Field Researcher</h3>
  <span class="when">National Centre for Social Research &middot; July 2026 &ndash; present</span>
</div>
<div class="job">
  <h3>Freelance Writer, Editor and Content Strategist</h3>
  <span class="when">Michael Rose Again Ltd &middot; 2003 &ndash; present</span>
  <p>Earlier career as a web editor and content strategist (AOL/Netscape, British Medical Journal, Study Group).</p>
</div>

<div class="cols">
  <section>
    <h2>Education</h2>
    <ul>
      <li>Level 3 Certificate in Counselling Studies, CAVC (in progress)</li>
      <li>Understanding Autism and Autistic Spectrum Disorder (Level 1), Adult Learning Wales, 2026</li>
      <li>FA Primary Teachers' Award, 2014</li>
      <li>Qualified Teacher Status (QTS), 2013</li>
      <li>PGCE Primary (5&ndash;11), University of Brighton, 2013</li>
      <li>BA (Hons) Journalism and Philosophy, 2:1, City University London, 1998</li>
    </ul>
  </section>
  <section>
    <h2>Skills</h2>
    <ul>
      <li>Lesson planning, delivery and assessment</li>
      <li>Marking and written feedback</li>
      <li>SEN, ALN and SEMH support</li>
      <li>Group facilitation and triad work</li>
      <li>Reflective practice and ethical awareness</li>
    </ul>
  </section>
</div>

<h2 id="about">About me</h2>
<div class="panel">
  <p><em>I believe every learner deserves to be seen.</em></p>
  <p>I teach in a person-centred way: clear structure, practical group work, honest feedback, and a safe, nurturing group.</p>
  <p>I may be on the autism spectrum and have ADHD, lived experience that shapes how I teach, mentor and advocate. I'm particularly drawn to roles in education, mentoring and counselling support where I can help young people and adults navigate challenge, build resilience, and find their own path.</p>
</div>

<h2 id="contact">Contact</h2>
<div class="cta">
  <p>I'm looking for roles in education, mentoring and counselling support, in Wales and beyond. If you think we might be a good fit, I'd love to hear from you.</p>
  <a class="btn solid" href="mailto:hello@michaelrose.uk">Say hello</a><a class="btn" href="/cv">Read my CV</a>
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
