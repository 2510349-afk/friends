/* ========================================================
   MAIN APPLICATION SCRIPT
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initEntryPage();
  initParticleCanvas();
  initEntryWhales();
});

/* ========================================================
   ENTRY PAGE — Password & Transition
   ======================================================== */
function initEntryPage() {
  const entryPage = document.getElementById('entry-page');
  const mainContent = document.getElementById('main-content');
  const passwordInput = document.getElementById('password-input');
  const enterBtn = document.getElementById('enter-btn');
  const errorMsg = document.getElementById('error-msg');
  const entryCard = document.getElementById('entry-card');
  const PASSWORD = '1122';

  function attemptEntry() {
    if (passwordInput.value === PASSWORD) {
      errorMsg.textContent = '';
      entryPage.classList.add('fade-out');
      setTimeout(() => {
        mainContent.classList.remove('hidden');
        mainContent.setAttribute('aria-hidden', 'false');
        entryPage.style.display = 'none';
        initMainContent();
      }, 1200);
    } else {
      errorMsg.textContent = 'كلمة المرور غير صحيحة';
      entryCard.classList.add('shake');
      setTimeout(() => entryCard.classList.remove('shake'), 500);
      passwordInput.value = '';
      passwordInput.focus();
    }
  }

  enterBtn.addEventListener('click', attemptEntry);
  passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') attemptEntry();
  });

  passwordInput.focus();
}

/* ========================================================
   CANVAS — Stars & Particles for Entry Page
   ======================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('entry-canvas');
  const ctx = canvas.getContext('2d');
  let w, h;
  const particles = [];
  const stars = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  // Create stars
  for (let i = 0; i < 120; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.005 + 0.002,
      phase: Math.random() * Math.PI * 2
    });
  }

  // Create floating particles
  for (let i = 0; i < 40; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.2 - 0.1,
      alpha: Math.random() * 0.3 + 0.05,
      color: Math.random() > 0.5
        ? `rgba(74, 144, 217, ALPHA)`
        : `rgba(167, 139, 250, ALPHA)`
    });
  }

  let time = 0;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    time += 0.016;

    // Draw stars
    for (const s of stars) {
      const twinkle = Math.sin(time * s.speed * 600 + s.phase) * 0.4 + 0.6;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * twinkle})`;
      ctx.fill();
    }

    // Draw particles
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10;
      if (p.y > h + 10) p.y = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color.replace('ALPHA', p.alpha.toString());
      ctx.fill();
    }

    // Slowly move stars
    for (const s of stars) {
      s.x -= 0.02;
      if (s.x < -5) {
        s.x = w + 5;
        s.y = Math.random() * h;
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
}

/* ========================================================
   ENTRY PAGE WHALES
   ======================================================== */
function initEntryWhales() {
  const container = document.getElementById('entry-whales');
  const count = 8;

  for (let i = 0; i < count; i++) {
    const whale = document.createElement('span');
    whale.className = 'entry-whale';
    whale.textContent = '🐳';
    whale.style.left = Math.random() * 90 + 5 + '%';
    whale.style.top = Math.random() * 80 + 10 + '%';
    whale.style.fontSize = (Math.random() * 1.2 + 1.2) + 'rem';
    whale.style.opacity = Math.random() * 0.2 + 0.1;
    whale.style.animationDuration = (Math.random() * 15 + 15) + 's';
    whale.style.animationDelay = -(Math.random() * 15) + 's';
    container.appendChild(whale);
  }
}

/* ========================================================
   MAIN CONTENT INITIALIZATION
   ======================================================== */
function initMainContent() {
  initSectionObservers();
  initWelcomeWhales();
  initBreathingCycle();
  initWhaleWorld();
  initCalmSection();
  initJourneyButton();
  initTimelineAnimation();
}

/* ========================================================
   JOURNEY BUTTON — Smooth Scroll
   ======================================================== */
function initJourneyButton() {
  const btn = document.getElementById('start-journey');
  btn.addEventListener('click', () => {
    document.getElementById('breathe').scrollIntoView({ behavior: 'smooth' });
  });
}

/* ========================================================
   INTERSECTION OBSERVER — Fade-in Sections
   ======================================================== */
function initSectionObservers() {
  // General fade-in targets
  const fadeTargets = document.querySelectorAll('.fade-target');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  fadeTargets.forEach(el => fadeObserver.observe(el));

  // Healing cards with staggered delay
  const healingCards = document.querySelectorAll('.healing-card');
  const healingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay) || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay * 200);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  healingCards.forEach(card => healingObserver.observe(card));

  // Calm text stagger
  const calmTexts = document.querySelectorAll('.calm-text');
  const calmObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const allCalm = document.querySelectorAll('.calm-text');
        allCalm.forEach((el, i) => {
          setTimeout(() => el.classList.add('visible'), i * 600);
        });
        calmObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });

  if (calmTexts.length > 0) calmObserver.observe(calmTexts[0]);

  // Letter section — typewriter
  const letterSection = document.getElementById('letter');
  const letterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        initTypewriter();
        letterObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });

  letterObserver.observe(letterSection);

  // Final section
  const finalSection = document.getElementById('final');
  const finalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        initFinalSection();
        finalObserver.disconnect();
      }
    });
  }, { threshold: 0.15 });

  finalObserver.observe(finalSection);
}

/* ========================================================
   WELCOME WHALES — Floating 🐳
   ======================================================== */
function initWelcomeWhales() {
  const container = document.querySelector('#welcome .section-whales');
  const count = 6;

  for (let i = 0; i < count; i++) {
    const whale = document.createElement('span');
    whale.className = 'entry-whale';
    whale.textContent = '🐳';
    whale.style.left = Math.random() * 85 + 5 + '%';
    whale.style.top = Math.random() * 70 + 15 + '%';
    whale.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
    whale.style.opacity = Math.random() * 0.2 + 0.08;
    whale.style.animationDuration = (Math.random() * 20 + 18) + 's';
    whale.style.animationDelay = -(Math.random() * 18) + 's';
    container.appendChild(whale);
  }
}

/* ========================================================
   BREATHING ANIMATION
   ======================================================== */
function initBreathingCycle() {
  const textEl = document.getElementById('breathe-text');
  const phases = [
    { text: 'شهيق', duration: 4000 },
    { text: 'احتفاظ', duration: 4000 },
    { text: 'زفير', duration: 4000 }
  ];

  let index = 0;

  function cycle() {
    textEl.textContent = phases[index].text;
    index = (index + 1) % phases.length;
    setTimeout(cycle, phases[index === 0 ? 2 : index - 1].duration);
  }

  cycle();
}

/* ========================================================
   WHALE WORLD — Interactive Whales
   ======================================================== */
function initWhaleWorld() {
  const ocean = document.getElementById('whale-ocean');
  const popup = document.getElementById('whale-popup');
  const popupText = document.getElementById('whale-popup-text');

  const messages = [
    'أنتِ أقوى مما تتخيلين.',
    'ما زالت هناك أيام جميلة بانتظارك.',
    'العالم يحتاج وجودك.',
    'خطوة صغيرة اليوم أفضل من الاستسلام.',
    'ثقي بنفسك أكثر.',
    'مستقبلك ما زال مليئاً بالمفاجآت الجميلة.',
    'كل يوم جديد فرصة جديدة.',
    'لا تدعي أحداً يحدد حدودك.',
    'الأمل موجود دائماً حتى في أحلك اللحظات.',
    'أنتِ تستحقين كل شيء جميل.',
    'لا بأس أن تبكي، البكاء ليس ضعفاً.',
    'كل عاصفة لها نهاية.',
    'أنتِ أجمل مما تظنين.',
    'الألم مؤقت والأمل دائم.',
    'ستأتي أيام تضحكين فيها من القلب.',
    'أنتِ لستِ وحدك في هذا العالم.',
    'كوني لطيفة مع نفسك اليوم.',
    'أنتِ نور لا يعرف الانطفاء.',
    'لا تقارني حزنك بحزن أحد.',
    'كل خطوة صغيرة تقربك من أحلامك.',
    'الشفاء ليس خطاً مستقيماً، وهذا طبيعي.',
    'سيأتي يوم تفتخرين فيه بنفسك.',
    'أنتِ معجزة تمشي على الأرض.',
    'لا تتوقفي عن الحلم أبداً.',
    'قلبك يستحق السلام.',
    'الغد يحمل ما لا تتوقعينه من الجمال.',
    'كوني صبورة مع نفسك، الشفاء يحتاج وقتاً.',
    'أنتِ أهم مما تعتقدين.'
  ];

  let usedMessages = [];
  const whaleCount = 12;

  for (let i = 0; i < whaleCount; i++) {
    const whale = document.createElement('button');
    whale.className = 'interactive-whale';
    whale.textContent = '🐳';
    whale.setAttribute('aria-label', 'اضغط لاكتشاف رسالة');

    // Position whales in a scattered pattern
    const cols = 4;
    const rows = 3;
    const col = i % cols;
    const row = Math.floor(i / cols);

    const baseX = (col / cols) * 80 + 5;
    const baseY = (row / rows) * 70 + 10;
    const offsetX = (Math.random() - 0.5) * 12;
    const offsetY = (Math.random() - 0.5) * 12;

    whale.style.left = (baseX + offsetX) + '%';
    whale.style.top = (baseY + offsetY) + '%';
    whale.style.fontSize = (Math.random() * 0.8 + 1.8) + 'rem';
    whale.style.animationDuration = (Math.random() * 8 + 8) + 's';
    whale.style.animationDelay = -(Math.random() * 8) + 's';

    whale.addEventListener('click', () => {
      showRandomMessage();
    });

    ocean.appendChild(whale);
  }

  function showRandomMessage() {
    if (usedMessages.length >= messages.length) {
      usedMessages = [];
    }

    let available = messages.filter(m => !usedMessages.includes(m));
    const msg = available[Math.floor(Math.random() * available.length)];
    usedMessages.push(msg);

    popupText.textContent = msg;
    popup.classList.remove('show');

    // Force reflow for re-trigger
    void popup.offsetWidth;

    popup.classList.add('show');

    clearTimeout(popup._timer);
    popup._timer = setTimeout(() => {
      popup.classList.remove('show');
    }, 4000);
  }
}

/* ========================================================
   TIMELINE ANIMATION
   ======================================================== */
function initTimelineAnimation() {
  const timeline = document.getElementById('timeline');
  const progress = document.getElementById('timeline-progress');
  const nodes = document.querySelectorAll('.timeline-node');
  const isMobile = window.innerWidth <= 768;

  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Animate progress bar
        setTimeout(() => {
          if (isMobile) {
            progress.classList.add('animate');
          } else {
            progress.style.width = '100%';
          }
        }, 300);

        // Animate nodes with stagger
        nodes.forEach((node, i) => {
          setTimeout(() => {
            node.classList.add('visible');
          }, 600 + i * 400);
        });

        timelineObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });

  timelineObserver.observe(timeline);
}

/* ========================================================
   CALM SECTION — Music Notes & Whales
   ======================================================== */
function initCalmSection() {
  const notesContainer = document.getElementById('calm-notes');
  const whalesContainer = document.getElementById('calm-whales');

  // Music notes
  const noteSymbols = ['♪', '♫', '♬', '♩', '𝅘𝅥𝅮'];
  for (let i = 0; i < 15; i++) {
    const note = document.createElement('span');
    note.className = 'calm-note';
    note.textContent = noteSymbols[Math.floor(Math.random() * noteSymbols.length)];
    note.style.left = Math.random() * 90 + 5 + '%';
    note.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    note.style.animationDuration = (Math.random() * 15 + 12) + 's';
    note.style.animationDelay = -(Math.random() * 15) + 's';
    notesContainer.appendChild(note);
  }

  // Calm whales
  for (let i = 0; i < 5; i++) {
    const whale = document.createElement('span');
    whale.className = 'entry-whale';
    whale.textContent = '🐳';
    whale.style.left = Math.random() * 85 + 5 + '%';
    whale.style.top = Math.random() * 70 + 15 + '%';
    whale.style.fontSize = (Math.random() * 1 + 1.2) + 'rem';
    whale.style.opacity = Math.random() * 0.15 + 0.05;
    whale.style.animationDuration = (Math.random() * 20 + 20) + 's';
    whale.style.animationDelay = -(Math.random() * 20) + 's';
    whalesContainer.appendChild(whale);
  }
}

/* ========================================================
   TYPEWRITER — Letter from the Heart
   ======================================================== */
function initTypewriter() {
  const container = document.getElementById('letter-container');
  const cursor = document.getElementById('letter-cursor');

  const lines = [
    { text: 'إذا وصلتِ إلى هنا...', type: 'normal' },
    { text: '', type: 'break' },
    { text: 'فربما تحتاجين أن تسمعي هذه الكلمات.', type: 'normal' },
    { text: '', type: 'break' },
    { text: 'الشخص الذي فقدته سيبقى جزءاً جميلاً من قصتك.', type: 'highlight' },
    { text: '', type: 'break' },
    { text: 'لكن قصتك لم تنتهِ بعد.', type: 'strong' },
    { text: '', type: 'break' },
    { text: 'ما زالت هناك صفحات لم تُكتب.', type: 'normal' },
    { text: 'وأحلام لم تتحقق.', type: 'normal' },
    { text: 'وأماكن لم تزوريها.', type: 'normal' },
    { text: 'وأشخاص سيفتخرون بك يوماً ما.', type: 'normal' },
    { text: '', type: 'break' },
    { text: 'لا تسمحي للحزن أن يقنعك أن النهاية قد وصلت.', type: 'highlight' },
    { text: '', type: 'break' },
    { text: 'لقد نجحتِ في تجاوز أيام صعبة من قبل.', type: 'normal' },
    { text: 'وستنجحين مرة أخرى.', type: 'strong' },
    { text: '', type: 'break' },
    { text: 'اعتني بنفسك.', type: 'normal' },
    { text: 'نامي جيداً.', type: 'normal' },
    { text: 'اهتمي بصحتك.', type: 'normal' },
    { text: 'وواصلي دراستك.', type: 'normal' },
    { text: '', type: 'break' },
    { text: 'فالعالم يحتاج النسخة الأفضل منك.', type: 'highlight' },
    { text: '', type: 'break' },
    { text: 'يوماً ما...', type: 'normal' },
    { text: '', type: 'break' },
    { text: 'سنسمع عن دكتورة بصريات ناجحة.', type: 'strong' },
    { text: 'شخصية قوية.', type: 'normal' },
    { text: 'وملهمة للآخرين.', type: 'normal' },
    { text: '', type: 'break' },
    { text: 'وعندما تصلين إلى ذلك اليوم...', type: 'normal' },
    { text: '', type: 'break' },
    { text: 'ستشكرين نفسك لأنك لم تستسلمي.', type: 'strong' }
  ];

  let lineIndex = 0;

  function typeNextLine() {
    if (lineIndex >= lines.length) {
      cursor.style.display = 'none';
      return;
    }

    const line = lines[lineIndex];
    lineIndex++;

    if (line.type === 'break') {
      const br = document.createElement('div');
      br.style.height = '16px';
      container.insertBefore(br, cursor);
      setTimeout(typeNextLine, 300);
      return;
    }

    const lineEl = document.createElement('p');
    lineEl.className = 'letter-line';
    if (line.type === 'highlight') lineEl.classList.add('highlight');
    if (line.type === 'strong') lineEl.classList.add('strong');

    container.insertBefore(lineEl, cursor);

    let charIndex = 0;
    const text = line.text;

    function typeChar() {
      if (charIndex < text.length) {
        lineEl.textContent += text[charIndex];
        charIndex++;
        setTimeout(typeChar, 35);
      } else {
        // Pause between lines
        setTimeout(typeNextLine, 500);
      }
    }

    typeChar();

    // Scroll the letter section to keep cursor visible
    const letterSection = document.getElementById('letter');
    const containerRect = container.getBoundingClientRect();
    const sectionRect = letterSection.getBoundingClientRect();
    if (containerRect.bottom > sectionRect.bottom - 50) {
      cursor.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  typeNextLine();
}

/* ========================================================
   FINAL SECTION — Sky Transition, Whales, Sparkles
   ======================================================== */
function initFinalSection() {
  const sky = document.getElementById('final-sky');
  const sparklesContainer = document.getElementById('final-sparkles');
  const whalesContainer = document.getElementById('final-whales');
  const content = document.querySelector('.final-content');

  // Show content
  setTimeout(() => {
    content.classList.add('visible');
  }, 500);

  // Transition sky after delay
  setTimeout(() => {
    sky.classList.add('bright');
  }, 2500);

  // Create sparkles
  for (let i = 0; i < 60; i++) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.width = (Math.random() * 4 + 2) + 'px';
    sparkle.style.height = sparkle.style.width;
    sparkle.style.animationDuration = (Math.random() * 3 + 2) + 's';
    sparkle.style.animationDelay = (Math.random() * 5 + 2) + 's';
    sparklesContainer.appendChild(sparkle);
  }

  // Create many whales
  const whaleCount = 80;
  for (let i = 0; i < whaleCount; i++) {
    const whale = document.createElement('span');
    whale.className = 'final-whale';
    whale.textContent = '🐳';
    whale.style.left = Math.random() * 95 + '%';
    whale.style.top = Math.random() * 90 + 5 + '%';
    whale.style.fontSize = (Math.random() * 1.2 + 0.6) + 'rem';
    whale.style.animationDuration = (Math.random() * 15 + 12) + 's';
    whale.style.animationDelay = -(Math.random() * 15) + 's';
    whalesContainer.appendChild(whale);

    // Stagger whale appearance
    setTimeout(() => {
      whale.classList.add('show');
    }, 1500 + i * 40);
  }
}
