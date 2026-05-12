const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Michael Rose — Educator, Mentor &amp; Advocate</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0a0a0f;
      --surface: #13131a;
      --border: #1e1e2e;
      --accent: #7c6af7;
      --accent2: #a78bfa;
      --text: #e2e8f0;
      --muted: #64748b;
      --glow: rgba(124, 106, 247, 0.15);
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* Animated background grid */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image:
        linear-gradient(rgba(124,106,247,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(124,106,247,0.04) 1px, transparent 1px);
      background-size: 40px 40px;
      pointer-events: none;
      z-index: 0;
    }

    /* Glow orb */
    body::after {
      content: '';
      position: fixed;
      top: -20%;
      left: 50%;
      transform: translateX(-50%);
      width: 800px;
      height: 800px;
      background: radial-gradient(circle, rgba(124,106,247,0.12) 0%, transparent 65%);
      pointer-events: none;
      z-index: 0;
    }

    nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.25rem 2rem;
      background: rgba(10, 10, 15, 0.8);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
    }

    .nav-logo {
      font-size: 1.1rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      background: linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nav-links { display: flex; gap: 2rem; list-style: none; }
    .nav-links a {
      color: var(--muted);
      text-decoration: none;
      font-size: 0.875rem;
      transition: color 0.2s;
    }
    .nav-links a:hover { color: var(--text); }

    /* Timeline */
    .timeline { display: flex; flex-direction: column; gap: 0; }
    .tl-item {
      display: grid;
      grid-template-columns: 120px 1px 1fr;
      gap: 0 1.5rem;
      position: relative;
    }
    .tl-date {
      text-align: right;
      padding-top: 0.2rem;
      color: var(--muted);
      font-size: 0.775rem;
      line-height: 1.4;
    }
    .tl-line {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .tl-dot {
      width: 10px; height: 10px;
      border-radius: 50%;
      background: var(--accent);
      flex-shrink: 0;
      margin-top: 0.35rem;
      box-shadow: 0 0 8px rgba(124,106,247,0.5);
    }
    .tl-connector {
      flex: 1;
      width: 1px;
      background: var(--border);
      margin-top: 4px;
    }
    .tl-item:last-child .tl-connector { display: none; }
    .tl-body { padding-bottom: 2.5rem; }
    .tl-role {
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 0.2rem;
      letter-spacing: -0.01em;
    }
    .tl-org {
      color: var(--accent2);
      font-size: 0.825rem;
      margin-bottom: 0.5rem;
    }
    .tl-desc { color: var(--muted); font-size: 0.875rem; line-height: 1.65; }

    main { position: relative; z-index: 1; }

    /* Hero */
    .hero {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 6rem 2rem 4rem;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.375rem 1rem;
      border-radius: 9999px;
      border: 1px solid rgba(124,106,247,0.3);
      background: rgba(124,106,247,0.08);
      color: var(--accent2);
      font-size: 0.8rem;
      font-weight: 500;
      margin-bottom: 2rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .badge::before {
      content: '';
      width: 6px; height: 6px;
      border-radius: 50%;
      background: var(--accent);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }

    h1 {
      font-size: clamp(2.5rem, 6vw, 5rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.05;
      margin-bottom: 1.5rem;
    }

    h1 .name {
      background: linear-gradient(135deg, #fff 30%, var(--accent2) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-sub {
      font-size: clamp(1rem, 2.5vw, 1.25rem);
      color: var(--muted);
      max-width: 580px;
      line-height: 1.7;
      margin-bottom: 3rem;
    }

    .cta-group { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.75rem;
      border-radius: 0.5rem;
      font-size: 0.925rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
      cursor: pointer;
      border: none;
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      color: #fff;
      box-shadow: 0 0 24px rgba(124,106,247,0.35);
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 36px rgba(124,106,247,0.5);
    }

    .btn-secondary {
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
    }
    .btn-secondary:hover {
      border-color: var(--accent);
      background: rgba(124,106,247,0.08);
      transform: translateY(-2px);
    }

    /* Cards section */
    .section {
      padding: 6rem 2rem;
      max-width: 1100px;
      margin: 0 auto;
    }

    .section-label {
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 0.75rem;
    }

    .section-title {
      font-size: clamp(1.75rem, 3vw, 2.5rem);
      font-weight: 700;
      letter-spacing: -0.03em;
      margin-bottom: 1rem;
    }

    .section-desc {
      color: var(--muted);
      max-width: 540px;
      line-height: 1.7;
      margin-bottom: 3rem;
    }

    .grid-3 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 1rem;
      padding: 2rem;
      transition: all 0.25s;
      position: relative;
      overflow: hidden;
    }

    .card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--accent), transparent);
      opacity: 0;
      transition: opacity 0.3s;
    }

    .card:hover {
      border-color: rgba(124,106,247,0.4);
      transform: translateY(-4px);
      box-shadow: 0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(124,106,247,0.1);
    }

    .card:hover::before { opacity: 1; }

    .card-icon {
      font-size: 1.75rem;
      margin-bottom: 1.25rem;
    }

    .card h3 {
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: 0.75rem;
      letter-spacing: -0.01em;
    }

    .card p { color: var(--muted); font-size: 0.9rem; line-height: 1.65; }

    .tag-row { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 1.25rem; }
    .tag {
      padding: 0.25rem 0.65rem;
      border-radius: 9999px;
      background: rgba(124,106,247,0.1);
      color: var(--accent2);
      font-size: 0.75rem;
      font-weight: 500;
      border: 1px solid rgba(124,106,247,0.2);
    }

    /* About strip */
    .about {
      background: var(--surface);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }

    .about-inner {
      max-width: 1100px;
      margin: 0 auto;
      padding: 6rem 2rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5rem;
      align-items: center;
    }

    @media (max-width: 700px) {
      .about-inner { grid-template-columns: 1fr; gap: 2.5rem; }
      .nav-links { display: none; }
    }

    .stat-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }

    .stat {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 0.75rem;
      padding: 1.5rem;
    }

    .stat-num {
      font-size: 2rem;
      font-weight: 800;
      letter-spacing: -0.04em;
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label { color: var(--muted); font-size: 0.825rem; margin-top: 0.25rem; }

    /* Contact */
    .contact-box {
      max-width: 640px;
      margin: 0 auto;
      text-align: center;
      padding: 6rem 2rem;
    }

    .contact-box h2 {
      font-size: clamp(1.75rem, 3vw, 2.5rem);
      font-weight: 700;
      letter-spacing: -0.03em;
      margin-bottom: 1rem;
    }

    .contact-box p { color: var(--muted); line-height: 1.7; margin-bottom: 2.5rem; }

    footer {
      text-align: center;
      padding: 2rem;
      color: var(--muted);
      font-size: 0.8rem;
      border-top: 1px solid var(--border);
    }

    footer a { color: var(--accent2); text-decoration: none; }

    /* Scroll fade-in */
    .fade-up {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .fade-up.visible { opacity: 1; transform: translateY(0); }
  </style>
</head>
<body>

<nav>
  <span class="nav-logo">MR</span>
  <ul class="nav-links">
    <li><a href="#experience">Experience</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>

<main>
  <!-- Hero -->
  <section class="hero">
    <div class="badge">Open to education &amp; mentoring roles</div>
    <h1><span class="name">Michael Rose</span><br>educator, mentor &amp; advocate.</h1>
    <p class="hero-sub">
      15 years supporting learners in mainstream and specialist settings —
      teaching, peer mentoring, ALN &amp; SEMH support, and neurodiversity advocacy.
    </p>
    <div class="cta-group">
      <a href="#experience" class="btn btn-primary">See my experience ↓</a>
      <a href="#contact" class="btn btn-secondary">Get in touch</a>
    </div>
  </section>

  <!-- Experience -->
  <section class="section" id="experience">
    <p class="section-label fade-up">Work history</p>
    <h2 class="section-title fade-up">15 years in education &amp; support</h2>
    <p class="section-desc fade-up">From mainstream primary classrooms to specialist pupil referral units — always focused on the young people who need the most support.</p>

    <div class="timeline fade-up">

      <div class="tl-item">
        <div class="tl-date">Sep 2022 –<br>Sep 2024</div>
        <div class="tl-line"><div class="tl-dot"></div><div class="tl-connector"></div></div>
        <div class="tl-body">
          <div class="tl-role">Primary School Teacher</div>
          <div class="tl-org">Primary School — Somerset</div>
          <div class="tl-desc">Class teacher and subject leader for IT and RE. Bringing structure, creativity and genuine care to a mixed-age rural classroom.</div>
          <div class="tag-row" style="margin-top:0.75rem;">
            <span class="tag">KS2</span><span class="tag">IT Lead</span><span class="tag">RE Lead</span><span class="tag">Primary</span>
          </div>
        </div>
      </div>

      <div class="tl-item">
        <div class="tl-date">Jan 2020 –<br>Dec 2022</div>
        <div class="tl-line"><div class="tl-dot"></div><div class="tl-connector"></div></div>
        <div class="tl-body">
          <div class="tl-role">Director &amp; Lead Teacher</div>
          <div class="tl-org">Education Project — Somerset</div>
          <div class="tl-desc">Founded and led a homeschool project supporting KS2 &amp; KS3 children with Additional Learning Needs and Social, Emotional &amp; Mental Health challenges. Designed bespoke curricula and built a safe, nurturing learning environment for young people who couldn't access mainstream education.</div>
          <div class="tag-row" style="margin-top:0.75rem;">
            <span class="tag">ALN</span><span class="tag">SEMH</span><span class="tag">KS2/3</span><span class="tag">Leadership</span><span class="tag">Curriculum Design</span>
          </div>
        </div>
      </div>

      <div class="tl-item">
        <div class="tl-date">Sep 2018 –<br>Sep 2020</div>
        <div class="tl-line"><div class="tl-dot"></div><div class="tl-connector"></div></div>
        <div class="tl-body">
          <div class="tl-role">Teacher &amp; Peer Mentor</div>
          <div class="tl-org">Pupil Referral Unit — Somerset</div>
          <div class="tl-desc">KS2 &amp; KS3 teacher and peer mentor at a Pupil Referral Unit, working with young people excluded from mainstream schooling. Focused on rebuilding confidence, trust and a love of learning alongside academic progress.</div>
          <div class="tag-row" style="margin-top:0.75rem;">
            <span class="tag">Peer Mentoring</span><span class="tag">PRU</span><span class="tag">KS2/3</span><span class="tag">SEMH</span>
          </div>
        </div>
      </div>

      <div class="tl-item">
        <div class="tl-date">Jan 2003 –<br>Present</div>
        <div class="tl-line"><div class="tl-dot"></div><div class="tl-connector"></div></div>
        <div class="tl-body">
          <div class="tl-role">Freelance Writer &amp; Editor</div>
          <div class="tl-org">Freelance — Brighton / Remote</div>
          <div class="tl-desc">20+ years of freelance writing, editing and content strategy. Background in journalism (City University, London) informs a clear, human-centred approach to communication.</div>
          <div class="tag-row" style="margin-top:0.75rem;">
            <span class="tag">Writing</span><span class="tag">Editing</span><span class="tag">Content Strategy</span>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- About -->
  <div class="about" id="about">
    <div class="about-inner">
      <div>
        <p class="section-label fade-up">About me</p>
        <h2 class="section-title fade-up">I believe every learner deserves to be seen.</h2>
        <p style="color:var(--muted); line-height:1.75; margin-top:1rem;" class="fade-up">
          I'm an educator, peer mentor and neurodiversity advocate with 15 years of experience
          across mainstream primary schools, specialist ALN settings and pupil referral units.
          I hold a PGCE in Primary Education from the University of Brighton and a BA in Journalism
          from City University, London.
        </p>
        <p style="color:var(--muted); line-height:1.75; margin-top:1rem;" class="fade-up">
          I may be on the autism spectrum and have ADHD — lived experience that shapes how I teach, mentor and
          advocate. I'm particularly drawn to roles in education, mentoring and counselling support
          where I can help young people and adults navigate challenge, build resilience, and find
          their own path.
        </p>
      </div>
      <div class="stat-grid fade-up">
        <div class="stat">
          <div class="stat-num">15+</div>
          <div class="stat-label">Years in education</div>
        </div>
        <div class="stat">
          <div class="stat-num">PGCE</div>
          <div class="stat-label">Primary Education</div>
        </div>
        <div class="stat">
          <div class="stat-num">ALN</div>
          <div class="stat-label">SEMH specialist</div>
        </div>
        <div class="stat">
          <div class="stat-num">ND</div>
          <div class="stat-label">Neurodiversity advocate</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Contact -->
  <section class="contact-box" id="contact">
    <p class="section-label fade-up">Contact</p>
    <h2 class="fade-up">Let's talk.</h2>
    <p class="fade-up">I'm looking for roles in education, mentoring and counselling support — in Wales and beyond. If you think we might be a good fit, I'd love to hear from you.</p>
    <a href="mailto:hello@michaelrose.uk" class="btn btn-primary fade-up">Say hello →</a>
  </section>
</main>

<footer>
  &copy; 2026 Michael Rose — Barry, Vale of Glamorgan &nbsp;·&nbsp; <a href="mailto:hello@michaelrose.uk">hello@michaelrose.uk</a>
</footer>

<script>
  // Scroll-triggered fade-ins
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
</script>
</body>
</html>`;

export default {
  async fetch(request) {
    return new Response(HTML, {
      headers: {
        'Content-Type': 'text/html;charset=UTF-8',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  },
};
