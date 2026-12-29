/* To My Favorite Human — complete multipage romantic experience */
(function () {
  'use strict';

  const ROUTES = [
    { path: '/', label: 'Home', id: 'home' },
    { path: '/understand', label: 'Understanding', id: 'understand' },
    { path: '/understand-you', label: 'You', id: 'understand-you' },
    { path: '/my-side', label: 'My Side', id: 'my-side' },
    { path: '/letter', label: 'The Letter', id: 'letter' },
    { path: '/agreement', label: 'Agreement', id: 'agreement' },
    { path: '/future', label: 'Future', id: 'future' },
    { path: '/reminders', label: 'Reminders', id: 'reminders' },
    { path: '/final', label: 'Surprise', id: 'final' },
  ];

  const app = document.getElementById('app');

  function getPath() {
    const hash = window.location.hash.slice(1) || '/';
    return hash.startsWith('/') ? hash : '/' + hash;
  }

  function navigate(path) {
    window.location.hash = path;
  }

  /* ===== NAV ===== */
  function buildNav() {
    const links = ROUTES.map(
      (r) =>
        `<li><a href="#${r.path}" data-link class="${getPath() === r.path ? 'active' : ''}">${r.label}</a></li>`
    ).join('');
    document.getElementById('nav-links').innerHTML = links;

    const mobile = ROUTES.map(
      (r) =>
        `<a href="#${r.path}" data-link class="${getPath() === r.path ? 'active' : ''}">${r.label}</a>`
    ).join('');
    document.getElementById('nav-mobile-links').innerHTML = mobile;

    const dots = ROUTES.map((r, i) => {
      const active = getPath() === r.path ? 'active' : '';
      return `<button class="page-dot ${active}" data-path="${r.path}" aria-label="Page ${i + 1}"></button>`;
    }).join('');
    document.getElementById('page-progress').innerHTML = dots;

    document.querySelectorAll('.page-dot').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.path));
    });
  }

  const navToggle = document.getElementById('nav-toggle');
  const navMobile = document.getElementById('nav-mobile');
  const navOverlay = document.getElementById('nav-overlay');
  const navClose = document.getElementById('nav-close');

  function openMenu() {
    navMobile.classList.add('open');
    navOverlay.classList.add('open');
  }
  function closeMenu() {
    navMobile.classList.remove('open');
    navOverlay.classList.remove('open');
  }
  navToggle.addEventListener('click', openMenu);
  navClose.addEventListener('click', closeMenu);
  navOverlay.addEventListener('click', closeMenu);

  document.body.addEventListener('click', (e) => {
    const link = e.target.closest('[data-link]');
    if (link) closeMenu();
  });

  /* ===== FLOATING HEARTS ===== */
  function spawnHearts() {
    const container = document.getElementById('floating-hearts');
    const chars = ['♡', '♥', '❀', '✦'];
    container.innerHTML = '';
    for (let i = 0; i < 10; i++) {
      const span = document.createElement('span');
      span.className = 'heart-particle';
      span.textContent = chars[i % chars.length];
      span.style.left = Math.random() * 100 + '%';
      span.style.animationDelay = Math.random() * 15 + 's';
      span.style.animationDuration = 12 + Math.random() * 18 + 's';
      span.style.fontSize = 0.7 + Math.random() * 0.9 + 'rem';
      container.appendChild(span);
    }
  }

  /* ===== SCROLL HELPERS ===== */
  const progressBar = document.getElementById('reading-progress');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener(
    'scroll',
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + '%';
      backToTop.classList.toggle('visible', scrollTop > 400);
    },
    { passive: true }
  );

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ===== MUSIC (optional soft tone, OFF by default) ===== */
  let musicPlaying = false;
  let audioCtx = null;
  document.getElementById('music-toggle').addEventListener('click', () => {
    if (!musicPlaying) {
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 196;
        gain.gain.value = 0.025;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        setTimeout(() => {
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
          setTimeout(() => { try { osc.stop(); } catch (_) {} }, 900);
        }, 5000);
      } catch (_) {}
    }
    musicPlaying = !musicPlaying;
    document.getElementById('music-toggle').classList.toggle('playing', musicPlaying);
  });

  /* ===== PAGE RENDERERS ===== */

  function envelopeHTML(id, inner) {
    return `
      <div class="envelope-container">
        <div class="envelope" id="${id}" role="button" tabindex="0" aria-label="Open the envelope">
          <div class="envelope-body">
            <div class="envelope-flap"></div>
            <div class="envelope-letter">${inner || '<span style="font-size:1.5rem;opacity:0.4">♡</span>'}</div>
            <div class="envelope-seal">♥</div>
          </div>
        </div>
      </div>`;
  }

  function bindEnvelope(id, onOpen) {
    const el = document.getElementById(id);
    if (!el) return;
    const open = () => {
      if (el.classList.contains('open')) return;
      el.classList.add('open');
      if (onOpen) setTimeout(onOpen, 900);
    };
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => e.key === 'Enter' && open());
  }

  function navButtons(prev, next, nextLabel) {
    return `
      <div class="flex-center mt-4">
        ${prev ? `<button class="btn btn-ghost" data-nav="${prev}">← Back</button>` : ''}
        ${next ? `<button class="btn btn-primary" data-nav="${next}">${nextLabel || 'Continue →'}</button>` : ''}
      </div>`;
  }

  function bindNavButtons() {
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });
  }

  /* --- PAGE 1: HOME --- */
  function pageHome() {
    return `
      <div class="page soft-bg">
        <div class="page-inner text-center">
          <h1 class="script animate-in" style="font-size:clamp(2.4rem,10vw,3.8rem);color:var(--burgundy);margin-bottom:0.5rem">
            Hey, my princess...
          </h1>
          <p class="animate-in animate-in-delay-1" style="color:var(--text-medium);font-size:1.05rem;max-width:420px;margin:0 auto 2rem">
            I made something for you. Not because I expect anything from you, but because there are some things in my heart that I really want you to know.
          </p>
          <div class="animate-in animate-in-delay-2">
            ${envelopeHTML('env-home', '<span style="font-size:0.85rem;color:var(--burgundy);font-family:var(--font-serif)">for you ♡</span>')}
          </div>
          <p id="tap-hint" class="animate-in animate-in-delay-3" style="margin-top:1rem;color:var(--text-light);font-size:0.9rem">
            Tap the envelope to open your little surprise ♡
          </p>
          <div id="home-reveal" style="display:none"></div>
        </div>
      </div>`;
  }

  function initHome() {
    bindEnvelope('env-home', () => {
      const hint = document.getElementById('tap-hint');
      if (hint) hint.style.display = 'none';
      const reveal = document.getElementById('home-reveal');
      reveal.style.display = 'block';
      reveal.innerHTML = `
        <div class="reveal-message" style="max-width:520px;margin:1.5rem auto 0;text-align:left">
          <p style="margin-bottom:1rem;line-height:1.8">
            Before you read anything, take a deep breath, get comfortable, and remember that you don't have to figure everything out right now.
          </p>
          <p style="margin-bottom:1.5rem;line-height:1.8">
            This is just me, trying to put my heart into words because apparently my brain has approximately 847 feelings and my typing skills have decided to resign. 😭
          </p>
          <div class="flex-center">
            <button class="btn btn-primary" data-nav="/understand">I'm ready — continue ♡</button>
          </div>
        </div>`;
      bindNavButtons();
    });
  }

  /* --- PAGE 2: UNDERSTAND --- */
  function pageUnderstand() {
    return `
      <div class="page soft-bg">
        <div class="page-inner">
          <h1 class="section-title animate-in">Love isn't always easy,<br>but it can still be beautiful.</h1>
          <div class="divider"></div>
          <div class="letter-paper animate-in animate-in-delay-1">
            <div class="letter-text">
              <p>Baby, I want to start with something important.</p>
              <p>I understand that you're feeling disconnected. I understand that long distance is difficult — really difficult. Sometimes you miss physical affection, the simple comfort of a hug, being together without a screen in the way, spontaneous dates, and simply having your person beside you when the day feels heavy.</p>
              <p>Sometimes you might question whether you can continue doing this. And I want you to know that those thoughts don't make you weak or unloving. They make you human.</p>
              <p>But I also want you to understand something.</p>
              <p>Nobody is born knowing how to handle a long-distance relationship. Nobody automatically knows how to communicate perfectly, understand every emotion, manage the ache of distance, or navigate difficult moments without stumbling. We learn. We make mistakes. We communicate. We grow. And we choose — again and again — to keep understanding each other.</p>
              <p>I don't believe that love means everything will always feel effortless. I believe that love also means learning how to make difficult things a little easier, together. Instead of allowing every difficult moment to become a reason to question our entire relationship, I want us to learn to communicate, reconnect, understand each other, and improve — side by side.</p>
              <p>I don't expect you to be happy every day. I don't expect you to always have energy for me. I don't expect you to understand every emotion the second it appears. I just want us to remember that difficult days don't automatically erase the beautiful things we already have.</p>
              <p>What I want is a relationship where we are on the same team — not two people constantly fighting each other, or fighting the distance as if it were an enemy we have to defeat alone. I want us to face the hard parts together, with softness, with patience, and with the quiet knowledge that we are both still learning.</p>
              <p>You are allowed to struggle. You are allowed to feel tired of the distance. You are allowed to need more sometimes. None of that makes you less worthy of love. It just means you're carrying something heavy, and I want to help carry it with you — not by demanding that you feel differently, but by showing up with understanding.</p>
              <p>So if today feels messy, or confusing, or a little lonely — I see you. I'm not asking you to fix everything right now. I'm just asking us both to keep choosing kindness toward each other while we figure things out.</p>
              <p style="font-style:italic;color:var(--burgundy)">Love isn't always easy. But with the right person, it can still be deeply, quietly beautiful.</p>
            </div>
          </div>
          ${navButtons('/', '/understand-you')}
        </div>
      </div>`;
  }

  /* --- PAGE 3: UNDERSTAND YOU --- */
  const FEELINGS = [
    { emoji: '😤', label: 'Angry' },
    { emoji: '🍽️', label: 'Not hungry' },
    { emoji: '🌀', label: 'Confused' },
    { emoji: '😢', label: 'Sad' },
    { emoji: '💗', label: 'Emotional' },
    { emoji: '🤗', label: 'Missing me & wanting me there' },
    { emoji: '🫂', label: 'Wanting love, comfort & a hug' },
    { emoji: '🔊', label: 'Overstimulated' },
    { emoji: '😴', label: 'Demotivated' },
    { emoji: '💢', label: 'Lower back discomfort' },
    { emoji: '🤕', label: 'Headache' },
    { emoji: '❓', label: "Not knowing exactly what's happening" },
  ];

  const PHASES = [
    { name: 'Menstrual', desc: 'The body sheds the uterine lining. Energy may be lower; rest is especially valuable.' },
    { name: 'Follicular', desc: 'Estrogen rises. Many people feel more energy, clarity, and motivation as the body prepares for ovulation.' },
    { name: 'Ovulation', desc: 'An egg is released. Some feel more social or confident; others notice physical sensitivity.' },
    { name: 'Luteal', desc: 'After ovulation, progesterone rises. The late luteal phase (before the next period) can bring emotional or physical changes for some people.' },
  ];

  function pageUnderstandYou() {
    const feelingCards = FEELINGS.map(
      (f, i) =>
        `<div class="feeling-card" data-feeling="${i}" role="button" tabindex="0"><span class="emoji">${f.emoji}</span>${f.label}</div>`
    ).join('');

    const phaseCards = PHASES.map(
      (p, i) =>
        `<button class="card phase-card" data-phase="${i}" style="text-align:left;cursor:pointer">
          <div style="font-family:var(--font-serif);font-size:1.05rem;color:var(--deep-burgundy);margin-bottom:0.3rem">${p.name}</div>
          <div style="font-size:0.85rem;color:var(--text-medium)">${p.desc}</div>
        </button>`
    ).join('');

    return `
      <div class="page soft-bg">
        <div class="page-inner page-wide">
          <h1 class="section-title animate-in">Even when you don't understand yourself,<br>you deserve understanding.</h1>
          <p class="section-subtitle animate-in animate-in-delay-1">A gentle look at the menstrual cycle — without reducing your feelings to "just hormones."</p>
          <div class="divider"></div>

          <div class="animate-in animate-in-delay-2">
            <div class="cycle-circle" role="img" aria-label="Menstrual cycle phases">
              <div class="cycle-inner">Your cycle<br>is unique</div>
              <span class="cycle-label" style="top:8%;left:50%;transform:translateX(-50%)">Menstrual</span>
              <span class="cycle-label" style="top:50%;right:-10px;transform:translateY(-50%)">Follicular</span>
              <span class="cycle-label" style="bottom:8%;left:50%;transform:translateX(-50%)">Ovulation</span>
              <span class="cycle-label active" style="top:50%;left:-10px;transform:translateY(-50%)">Luteal</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:0.75rem;margin-top:1.5rem">
              ${phaseCards}
            </div>
          </div>

          <div class="letter-paper mt-4 animate-in animate-in-delay-3">
            <div class="letter-text" style="font-size:1.1rem">
              <p>Hormones fluctuate throughout the cycle, and some people experience emotional or physical changes during different phases. The luteal phase occurs after ovulation and before menstruation. Because your next period is expected in approximately 3–4 days, you may be in the late luteal phase — depending on your actual cycle.</p>
              <p>That said: <strong>symptoms vary widely between people and between cycles.</strong> Tracking patterns over time can help you understand yourself better. If anything feels severe or disruptive, talking to a trusted healthcare professional is always a good idea. Rest, hydration, and comfort matter too.</p>
              <p style="font-style:italic;color:var(--text-medium)">Important: I will never claim that every feeling you have is "caused by" your cycle. Your emotions are real. Your relationship concerns are real. Nothing here is meant to dismiss what you're going through.</p>
            </div>
          </div>

          <h2 class="section-title mt-4" style="font-size:1.5rem">Some things you told me you were feeling...</h2>
          <p class="section-subtitle" style="margin-bottom:1rem">Tap any card — each one is seen and held.</p>
          <div class="feelings-grid">${feelingCards}</div>

          <div class="letter-paper mt-4">
            <div class="letter-text">
              <p>Baby, I don't want you to feel like you have to explain every little thing happening inside your mind to deserve love.</p>
              <p>You can be confused. You can be quiet. You can be emotional. You can have a day when nothing feels right. You don't have to turn every feeling into a perfectly explained sentence.</p>
              <p>I want to understand you, not interrogate you. And if you need comfort, I want to learn how to give you comfort. If you need space, I'll respect that, too.</p>
              <p style="color:var(--burgundy);font-style:italic">You're allowed to have difficult days without feeling that you're becoming difficult to love.</p>
            </div>
          </div>

          <div class="flex-center mt-4">
            <button class="btn btn-soft" id="softness-btn">Okay, I deserve some extra softness today 🥺</button>
          </div>
          <div id="softness-reveal"></div>

          ${navButtons('/understand', '/my-side')}
        </div>
      </div>`;
  }

  function initUnderstandYou() {
    document.querySelectorAll('.feeling-card').forEach((card) => {
      card.addEventListener('click', () => card.classList.toggle('revealed'));
    });
    document.getElementById('softness-btn')?.addEventListener('click', () => {
      document.getElementById('softness-reveal').innerHTML = `
        <div class="reveal-message">Yes, you do. Extra softness granted. No explanations required. Just rest, breathe, and know that someone out here thinks you're worth every bit of patience in the world. 💕</div>`;
    });
  }

  /* --- PAGE 4: MY SIDE --- */
  function pageMySide() {
    return `
      <div class="page soft-bg">
        <div class="page-inner">
          <h1 class="section-title animate-in">There's a little more happening<br>inside my heart.</h1>
          <div class="divider"></div>
          <div class="letter-paper animate-in animate-in-delay-1">
            <div class="letter-text">
              <p>I know things haven't always been perfect, baby. I know there have been moments when I could have understood you better, communicated better, and made you feel more loved.</p>
              <p>I'm genuinely sorry for the times I've made things harder. Not the polite kind of sorry that disappears the next day — the kind that sits with me and makes me want to do better.</p>
              <p>I don't want to keep repeating the same mistakes and then simply apologize. I want my actions to show you that I'm learning. I want the way I show up to slowly match the way I care about you.</p>
              <p>I know you sometimes feel like you cannot do this long-distance thing anymore. And I understand why. Distance isn't just about kilometres. It's about missing someone's presence, their hugs, their voice, and the little ordinary moments that don't need a reason to exist.</p>
              <p>But I don't want us to give up on something simply because we're still learning how to handle it. Learning is messy. Learning takes time. And I believe what we have is worth the patience it asks of us.</p>
              <p>I want us to build better communication. I want us to make time for each other without making it feel like an obligation. I want us to have silly conversations, meaningful conversations, peaceful calls, virtual dates, and beautiful memories that we can look back on and smile about.</p>
              <p>I want to understand your perspective without forgetting to express mine, too. I want both of us to feel heard. I don't want you to feel responsible for keeping this relationship alive alone — I want to put in my effort, too.</p>
              <p>I want to be someone whose presence brings you peace, not pressure.</p>
              <p>I cannot promise that I'll never make a mistake. But I can promise that I want to acknowledge my mistakes, learn from them, communicate, and keep improving. That is a promise I can keep showing you through consistency, not just words.</p>
              <p>And when I think about our future — I think about the day when distance isn't part of our daily conversations anymore. The ordinary mornings. The random food dates. The movie nights where we argue about what to watch and then end up watching something neither of us planned. The silly arguments about what to eat. The little adventures. The quiet evenings. The possibility of building a home and a beautiful future together.</p>
              <p>These are dreams I hold gently. Not obligations. Not pressure. Just the quiet hope of someone who still believes that two people can learn to love each other better — and that someday, the screen between us will become a memory instead of a daily reality.</p>
              <p style="font-style:italic;color:var(--burgundy)">Until then, I'm here. Learning. Trying. Choosing us — with softness, and with honesty.</p>
            </div>
          </div>
          ${navButtons('/understand-you', '/letter', 'Read the main letter →')}
        </div>
      </div>`;
  }

  /* --- PAGE 5: MAIN LETTER --- */
  function pageLetter() {
    return `
      <div class="page soft-bg">
        <div class="page-inner">
          <h1 class="section-title animate-in script" style="font-size:clamp(1.8rem,6vw,2.6rem)">A letter that doesn't need<br>a perfect reply</h1>
          <p class="section-subtitle animate-in animate-in-delay-1">Take your time. There's no quiz at the end.</p>
          <div class="divider"></div>
          <div class="letter-paper animate-in animate-in-delay-2">
            <div class="letter-text">
              <p>My princess,</p>
              <p>Okay. Deep breath. Here we go. I have approximately 847 feelings competing for attention right now and my brain has decided that the best way to handle them is to write you a letter that might accidentally become a novel. HELPPP. 😭</p>
              <p>First of all — hi. I love you. I LOVEEEE YOUUU. Just needed to get that out before my overthinking department files another complaint about "not expressing enough." The imaginary complaint department regarding the distance has officially received 10,000 complaints by the way, and it still refuses to fix anything. Rude.</p>
              <p>I keep thinking about how weird and beautiful it is that someone so far away can feel so close to the softest parts of me. You, my favorite human, have somehow become the person I want to tell everything to — the silly things, the quiet things, the "I don't even know what I'm feeling but I wanted you to know anyway" things.</p>
              <p>And yes, I know I can be dramatic. One minute I'm trying to act mature and thoughtful, and the next minute I'm a complete idiot the second you text me something cute. HAHAHAHA. My brain will overthink 847 different scenarios about a single message, then immediately forget how to type properly when I try to reply. "Hi baby" becomes "Hi babayyy" and somehow that's still the most honest version of me.</p>
              <p>I want you to know something important: I don't need you to be a perfect girlfriend. I don't want a version of you that hides her difficult days just to keep me happy. I want the real you — the human you — the person who sometimes feels everything at once and sometimes doesn't even know what she's feeling. The one who gets quiet. The one who gets overwhelmed. The one who laughs at the dumbest things and then gets shy about it. That person. Always.</p>
              <p>I love the little things about you so much it feels almost unfair. Your personality. Your stories. Your random messages that somehow make an ordinary day feel less ordinary. Your laughter. Your shyness. Even the moments when you don't know what to say — those moments still feel like home to me. You don't have to perform for me. You never did.</p>
              <p>I know long distance is hard. PLSSSS believe me, I know. I want to give you a hug so badly and instead I am geographically defeated by several thousand kilometres. The universe really said "here, have feelings, but make them long-distance" and I said "okay but can I at least complain about it dramatically" and the universe said "yes, endlessly." So here I am. Complaining. Dramatically. With love.</p>
              <p>Sometimes I catch myself planning our future like I'm already the CEO of our imaginary little family. 😭 Morning routines. Food debates. Who gets the comfy side of the couch. What our apartment might smell like when something is cooking. It's ridiculous and soft and I can't stop. And every time I do, I smile at my phone like a complete fool because somewhere on the other side of all this distance is the person those dreams are about.</p>
              <p>I want you to know that you can tell me when something hurts. You can disagree with me. You can tell me when I am wrong. You can ask for space. You can have your own life, your friends, your dreams, and your priorities. Loving me should never mean losing yourself. If it ever starts to feel that way, I want you to say so — not because you're in trouble, but because I care about the version of you that gets to keep growing.</p>
              <p>Love should never be about guilt, fear, emotional pressure, or forcing someone to stay. I want you to choose this relationship because it feels meaningful and because we're both willing to nurture it — not because you feel you owe me something. You don't owe me your time, your energy, or your affection. Those things are gifts when you choose to give them. And I want to keep earning the privilege of receiving them by being someone who is safe to be around, even through a screen.</p>
              <p>I'm still learning how to love you better. I'm still learning how to understand the quiet days and the heavy days and the "I don't know what's wrong but something is" days. I will get it wrong sometimes. I already have. And when I do, I want to come back to you with honesty instead of defensiveness. With effort instead of empty promises.</p>
              <p>You make me ridiculously happy over the tiniest things. A voice note. A meme. A "good morning" that arrives at the exact right second. The way you exist is somehow enough to make my entire day rearrange itself around the thought of you. That is not an exaggeration. That is just what happens when my favorite human does literally anything.</p>
              <p>I don't expect a perfect reply to this. You don't have to write me a novel back. You don't have to have the right words. You can just sit with this for a while. Or smile. Or cry a little if you need to (I'll allow it, but only if I get to be soft about it later). Or call me dramatic in your head — I would deserve it. HAHAHAHA.</p>
              <p>Out of all the little things I dream about, one of the sweetest is simply getting to look at you one day and realize that the person I used to miss through a screen is finally sitting right beside me.</p>
              <p>And until that day, I want us to keep creating little reasons to smile. I'm still learning how to love you better. I'm still learning how to understand you. And I hope we never stop learning about each other.</p>
              <p style="font-size:1.35rem;color:var(--burgundy);font-weight:500">I LOVEEEE YOUUU SOOO MUCHHH, MY PRINCESS. 😭❤️</p>
              <p>Now please stop making me write 14-page emotional essays because your boyfriend is running out of keyboard life. HAHAHAHAHA.</p>
              <p style="margin-top:2rem;font-family:var(--font-script);font-size:1.8rem;color:var(--burgundy)">Yours, always — even from this many kilometres away.</p>
            </div>
          </div>
          ${navButtons('/my-side', '/agreement')}
        </div>
      </div>`;
  }

  /* --- PAGE 6: AGREEMENT --- */
  const AGREEMENTS = [
    { title: 'No more assuming.', body: "Let's ask instead of guessing what the other person is feeling. Curiosity over conclusions." },
    { title: 'No more unnecessary pressure.', body: "Neither of us should feel forced to respond immediately or be emotionally available every second. Presence is a gift, not a demand." },
    { title: 'Communication over assumptions.', body: "If something hurts, let's talk about it calmly. Soft words can still be honest words." },
    { title: 'Small efforts matter.', body: 'A little update, a sweet message, a planned call, or a thoughtful gesture can mean a lot more than we sometimes admit.' },
    { title: 'Individual growth matters.', body: "Our studies, personal goals, family, friendships, and individual lives matter too. Loving each other doesn't mean shrinking our own worlds." },
    { title: 'No threatening the relationship during difficult moments.', body: "Let's try to express what we're feeling without immediately turning every disagreement into a question about whether we should continue." },
    { title: 'Actions over promises.', body: "Let's show improvement through consistency. Words are beautiful; patterns are trustworthy." },
    { title: 'Space without punishment.', body: 'Taking time for ourselves should not become a way of hurting or frightening each other. Space can be care, not distance as a weapon.' },
  ];

  function pageAgreement() {
    const cards = AGREEMENTS.map(
      (a, i) => `
        <div class="agreement-card" data-agree="${i}" role="button" tabindex="0">
          <div class="agreement-num">${i + 1}</div>
          <div>
            <div class="agreement-title">${a.title}</div>
            <div class="agreement-body">${a.body}</div>
          </div>
        </div>`
    ).join('');

    return `
      <div class="page soft-bg">
        <div class="page-inner">
          <h1 class="section-title animate-in">Let's make things a little softer.</h1>
          <p class="section-subtitle animate-in animate-in-delay-1">
            We agreed to give ourselves a 15–20 day period to reflect, understand things, and approach our relationship with more patience. This is a shared understanding — not a countdown, not a deadline, not a test.
          </p>
          <div class="divider"></div>
          <div class="agreement-grid animate-in animate-in-delay-2">${cards}</div>
          <div class="letter-paper mt-4">
            <p class="letter-text" style="margin-bottom:0;text-align:center;font-style:italic;color:var(--burgundy)">
              This isn't a list of rules you have to follow. It's a reminder of the kind of relationship I want us to build together — one that feels safe, mutual, and kind.
            </p>
          </div>
          ${navButtons('/letter', '/future')}
        </div>
      </div>`;
  }

  function initAgreement() {
    document.querySelectorAll('.agreement-card').forEach((card) => {
      card.addEventListener('click', () => card.classList.toggle('open'));
    });
  }

  /* --- PAGE 7: FUTURE --- */
  const MOMENTS = [
    { title: 'Our first real hug', desc: 'The kind that lasts a little longer than necessary. The kind that makes the kilometres feel like they never existed.', emoji: '🤗' },
    { title: 'Our first proper date', desc: "Somewhere ordinary or somewhere special — it won't matter, because you'll be there.", emoji: '🌸' },
    { title: 'Going out for food together', desc: 'Arguing playfully about what to order. Sharing bites. Leaving with full stomachs and fuller hearts.', emoji: '🍜' },
    { title: 'Watching movies beside each other', desc: 'One of us falling asleep. The other pretending not to notice. Blankets. Quiet. Home.', emoji: '🎬' },
    { title: 'Taking silly pictures', desc: "The unflattering ones. The candid ones. The ones we'll look at years later and laugh until we cry.", emoji: '📸' },
    { title: 'Exploring new places', desc: "Getting lost on purpose. Finding little cafés. Collecting memories that don't need a caption.", emoji: '🗺️' },
    { title: 'Celebrating birthdays together', desc: 'Cake, bad singing, and the soft realization that another year of knowing each other has begun.', emoji: '🎂' },
    { title: "Supporting each other's dreams", desc: 'Cheering from the sidelines. Holding space when things get hard. Growing without growing apart.', emoji: '✨' },
    { title: 'Building a peaceful home someday', desc: 'Not perfect. Just warm. A place where both of us can rest, laugh, and be exactly who we are.', emoji: '🏡' },
  ];

  function pageFuture() {
    const items = MOMENTS.map(
      (m) => `
        <div class="timeline-item">
          <div class="card" style="padding:1.1rem 1.3rem">
            <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.4rem">
              <span style="font-size:1.3rem">${m.emoji}</span>
              <span style="font-family:var(--font-serif);font-size:1.15rem;color:var(--deep-burgundy)">${m.title}</span>
            </div>
            <p style="font-size:0.9rem;color:var(--text-medium);margin:0">${m.desc}</p>
          </div>
        </div>`
    ).join('');

    return `
      <div class="page soft-bg">
        <div class="page-inner">
          <h1 class="section-title animate-in">Somewhere, someday, us.</h1>
          <p class="section-subtitle animate-in animate-in-delay-1">
            These are dreams I hold gently — not obligations, not promises you must make. Just soft possibilities I like to imagine when I miss you.
          </p>
          <div class="divider"></div>
          <div class="timeline">${items}</div>
          <p class="text-center mt-3" style="color:var(--text-light);font-size:0.9rem;font-style:italic">
            No pressure. Just hope — held carefully, with both hands open.
          </p>
          ${navButtons('/agreement', '/reminders')}
        </div>
      </div>`;
  }

  /* --- PAGE 8: REMINDERS --- */
  const REMINDERS = [
    { front: "You don't have to be happy every day.", back: "Some days are just for surviving gently. That's still valid." },
    { front: 'You can always tell me when something bothers you.', back: "I'd rather hear the hard thing than lose the chance to understand you." },
    { front: 'You deserve patience.', back: "Not the rushed kind. The kind that sits with you until you're ready." },
    { front: 'Your feelings deserve to be heard.', back: 'Even the messy ones. Especially the messy ones.' },
    { front: "You don't have to compete for my attention.", back: "It's already yours. Quietly, consistently, without a contest." },
    { front: 'You can have your own space.', back: "Space isn't rejection. Sometimes it's how we come back softer." },
    { front: 'I want to understand you, not change your personality.', back: "The way you are is not a problem to solve. It's a person to know." },
    { front: 'We can disagree and still treat each other kindly.', back: 'Kindness during conflict is one of the deepest forms of care.' },
    { front: "A difficult day doesn't define our entire relationship.", back: "One hard chapter doesn't rewrite the whole book." },
    { front: 'You are allowed to grow independently.', back: "Your becoming doesn't threaten us — it enriches us." },
    { front: "You don't have to pretend everything is okay.", back: 'Honesty about hard days is safer than perfect performance.' },
    { front: 'I want us to laugh more.', back: 'At dumb jokes. At ourselves. At the ridiculousness of missing someone this much.' },
    { front: 'I want to keep learning about you.', back: "There's always more to discover. I hope I never stop being curious." },
    { front: 'I want my actions to match my words.', back: "Promises are easy. Patterns take intention — and I'm working on mine." },
    { front: 'You deserve a relationship where you feel safe, respected, and appreciated.', back: "That's the standard. Not a bonus. The baseline." },
  ];

  function pageReminders() {
    const cards = REMINDERS.map(
      (r, i) => `
        <div class="reminder-card" data-reminder="${i}" role="button" tabindex="0">
          <div class="reminder-front">${r.front}</div>
          <div class="reminder-back">${r.back}</div>
        </div>`
    ).join('');

    return `
      <div class="page soft-bg">
        <div class="page-inner page-wide">
          <h1 class="section-title animate-in">Little things I want you to remember</h1>
          <p class="section-subtitle animate-in animate-in-delay-1">Tap any card to reveal a little extra softness.</p>
          <div class="divider"></div>
          <div class="reminders-grid animate-in animate-in-delay-2">${cards}</div>
          ${navButtons('/future', '/final', 'One last thing →')}
        </div>
      </div>`;
  }

  function initReminders() {
    document.querySelectorAll('.reminder-card').forEach((card) => {
      card.addEventListener('click', () => card.classList.toggle('open'));
    });
  }

  /* --- PAGE 9: FINAL --- */
  function pageFinal() {
    return `
      <div class="page soft-bg">
        <div class="page-inner text-center">
          <div class="final-hero animate-in">
            <h1>One last thing, my princess...</h1>
          </div>
          <div class="letter-paper animate-in animate-in-delay-1" style="text-align:left">
            <div class="letter-text">
              <p>I know this website cannot replace a hug. It cannot magically make the distance disappear. It cannot solve every problem between us.</p>
              <p>But I hope it helps you understand something:</p>
              <p>There is someone on the other side of this screen who genuinely wants to understand you, grow with you, and create something beautiful together.</p>
              <p>Not a perfect relationship. A healthy one.</p>
              <p>Not a relationship where we never struggle. One where we learn to handle struggles with kindness.</p>
              <p>And if you ever feel confused, remember that you don't have to figure everything out in one night. Take your time. Take care of yourself. And remember that your happiness matters, too.</p>
              <p style="font-size:1.3rem;color:var(--burgundy);font-weight:500;text-align:center;margin-top:1.5rem">
                I LOVEEEE YOUUUUU SOOO MUCHHHHH, MY PRINCESS. ❤️
              </p>
            </div>
          </div>
          <div class="mt-4 animate-in animate-in-delay-2">
            <p style="color:var(--text-light);margin-bottom:1rem;font-size:0.95rem">Open one last message 🥺</p>
            ${envelopeHTML('env-final', '<span style="font-size:0.8rem;color:var(--burgundy)">P.S.</span>')}
          </div>
          <div id="ps-reveal"></div>
          <p class="mt-4 animate-in animate-in-delay-3" style="font-family:var(--font-script);font-size:1.6rem;color:var(--burgundy);margin-top:2.5rem">
            Made with love, by your ridiculously dramatic boy. ❤️
          </p>
          <div class="flex-center mt-4">
            <button class="btn btn-ghost" data-nav="/reminders">← Back</button>
            <button class="btn btn-soft" data-nav="/">Start over ♡</button>
          </div>
        </div>
      </div>`;
  }

  function initFinal() {
    bindEnvelope('env-final', () => {
      document.getElementById('ps-reveal').innerHTML = `
        <div class="reveal-message" style="max-width:520px;margin:1.5rem auto 0;text-align:left">
          <p style="margin-bottom:1rem">P.S. Your boyfriend would like to formally request one (1) hug, unlimited cuddles, approximately 700 forehead kisses, and a lifetime supply of your random stories.</p>
          <p style="margin-bottom:1rem">Unfortunately, the delivery company called DISTANCE has rejected the shipment.</p>
          <p style="font-weight:500;color:var(--burgundy)">I WILL BE FILING A COMPLAINT. 😭😭</p>
        </div>`;
    });
  }

  /* ===== ROUTER ===== */
  const pages = {
    '/': { render: pageHome, init: initHome },
    '/understand': { render: pageUnderstand, init: null },
    '/understand-you': { render: pageUnderstandYou, init: initUnderstandYou },
    '/my-side': { render: pageMySide, init: null },
    '/letter': { render: pageLetter, init: null },
    '/agreement': { render: pageAgreement, init: initAgreement },
    '/future': { render: pageFuture, init: null },
    '/reminders': { render: pageReminders, init: initReminders },
    '/final': { render: pageFinal, init: initFinal },
  };

  function render() {
    const path = getPath();
    const page = pages[path] || pages['/'];
    app.innerHTML = page.render();
    window.scrollTo(0, 0);
    buildNav();
    bindNavButtons();
    if (page.init) page.init();
  }

  window.addEventListener('hashchange', render);
  spawnHearts();
  render();
})();
