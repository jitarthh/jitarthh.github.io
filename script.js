const nav=document.querySelector('#nav');
document.querySelector('.menu-toggle')?.addEventListener('click',()=>nav?.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelector('.theme-toggle')?.addEventListener('click',()=>document.body.classList.toggle('light'));

const skillData={
 code:{title:'Programming foundations.',desc:'Building problem-solving skills with C and C++, while exploring Python one concept at a time.',tags:['C · Advanced','C++ · Intermediate','Python · Beginner']},
 web:{title:'Building for the web.',desc:'Creating responsive page layouts and learning how the web comes together.',tags:['HTML · Intermediate','CSS · Intermediate','JavaScript · Beginner']},
 ai:{title:'Exploring intelligent systems.',desc:'Developing a foundation in AI and machine learning as part of my CSE specialisation.',tags:['AI & ML','Python · Beginner','Problem solving']},
 hardware:{title:'Code meets circuits.',desc:'Learning through Arduino projects, sensors, LEDs and simple automation.',tags:['Arduino · Intermediate','Sensors','SG90 Servo','NeoPixel']}
};
document.querySelectorAll('[data-skill]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-skill]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const d=skillData[btn.dataset.skill];document.querySelector('#skill-label').textContent=btn.dataset.skill.toUpperCase();
 document.querySelector('#skill-title').textContent=d.title;document.querySelector('#skill-description').textContent=d.desc;
 document.querySelector('#skill-tags').innerHTML=d.tags.map(t=>`<span>${t}</span>`).join('');
}));
const orbitData={code:['CODE','Code: building strong foundations with C, C++ and Python.'],ai:['AI','AI: exploring machine learning and intelligent systems.'],build:['BUILD','Build: learning through Arduino, sensors and practical projects.'],learn:['LEARN','Learn: staying curious, experimenting and improving every day.']};
document.querySelectorAll('[data-orbit]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-orbit]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const d=orbitData[btn.dataset.orbit];document.querySelector('#orbit-label').textContent='ORBIT / '+d[0];document.querySelector('#orbit-text').textContent=d[1];
}));
const contactForm = document.querySelector('#contact-form');
if (contactForm) contactForm.addEventListener('submit',e=>{
 e.preventDefault();const name=document.querySelector('#sender-name').value.trim(),email=document.querySelector('#sender-email').value.trim(),msg=document.querySelector('#sender-message').value.trim();
 const subject=encodeURIComponent('Portfolio enquiry from '+name),body=encodeURIComponent(`Hi Jitarth,\n\n${msg}\n\nFrom: ${name}\nEmail: ${email}`);
 window.location.href=`mailto:jitarthgoswami555@gmail.com?subject=${subject}&body=${body}`;
});
document.querySelector('#assistant-pill')?.addEventListener('click',()=>{
 const t=document.querySelector('#toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800);
});


// Scroll reveals: sections and project cards animate in as they enter view.
const revealItems = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 90}ms`;
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Subtle reading-progress line at the top of the page.
const progressLine = document.createElement('div');
progressLine.setAttribute('aria-hidden', 'true');
progressLine.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0;z-index:9999;background:linear-gradient(90deg,#84cc16,#d9f99d);box-shadow:0 0 12px #a3e635;transition:width .08s linear;';
document.body.appendChild(progressLine);
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressLine.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();


// Extra interactions: pointer glow, subtle card tilt, and ambient particles.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const glow = document.createElement('div');
    glow.className = 'pointer-glow';
    document.body.appendChild(glow);
    let raf = 0;
    window.addEventListener('pointermove', (event) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        glow.style.left = `${event.clientX}px`;
        glow.style.top = `${event.clientY}px`;
      });
    }, { passive: true });

    const tiltTargets = document.querySelectorAll('.project-card, .repo, .data-panel, .skill-panel');
    tiltTargets.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  // Small, low-contrast particles drifting in the background.
  for (let i = 0; i < 18; i++) {
    const particle = document.createElement('span');
    particle.className = 'motion-particle';
    particle.setAttribute('aria-hidden', 'true');
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.bottom = `${Math.random() * 35 - 10}%`;
    particle.style.setProperty('--duration', `${10 + Math.random() * 14}s`);
    particle.style.setProperty('--delay', `${-Math.random() * 22}s`);
    particle.style.setProperty('--drift', `${Math.round(Math.random() * 100 - 50)}px`);
    document.body.appendChild(particle);
  }
})();


// Extra micro-interactions: tap ripples, animated section entrances, and hero tilt.
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  // Add a subtle ripple wherever the visitor taps/clicks.
  document.addEventListener('pointerdown', (event) => {
    const target = event.target.closest('a, button, .project-card, .repo, .tags span');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'tap-ripple';
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
    target.style.overflow = 'hidden';
    target.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  }, { passive: true });

  // Reveal every major section smoothly as it enters the viewport.
  const sections = document.querySelectorAll('main > .section:not(.hero)');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    sections.forEach(section => {
      section.classList.add('motion-ready');
      sectionObserver.observe(section);
    });
  }

  // Tilt the hero card with pointer movement, and reset smoothly on exit.
  const heroCard = document.querySelector('.profile-card');
  if (heroCard && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    heroCard.addEventListener('pointermove', event => {
      const r = heroCard.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - .5;
      const y = (event.clientY - r.top) / r.height - .5;
      heroCard.style.transform =
        `perspective(850px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-5px)`;
    });
    heroCard.addEventListener('pointerleave', () => { heroCard.style.transform = ''; });
  }

  // Gentle magnetic pull on the main call-to-action buttons.
  document.querySelectorAll('.actions .button, .contact-actions .button').forEach(button => {
    button.addEventListener('pointermove', event => {
      if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
      const r = button.getBoundingClientRect();
      const dx = (event.clientX - (r.left + r.width / 2)) * .08;
      const dy = (event.clientY - (r.top + r.height / 2)) * .10;
      button.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    button.addEventListener('pointerleave', () => { button.style.transform = ''; });
  });
})();
