const canHover = window.matchMedia('(hover: hover)').matches;

if (canHover) {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    let tiltFrame;
    card.addEventListener('pointermove', (event) => {
      if (tiltFrame) return;
      tiltFrame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(1000px) rotateX(${-y * 3}deg) rotateY(${x * 4}deg) translateY(-2px)`;
        tiltFrame = null;
      });
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
  revealObserver.observe(element);
});

const motionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.target.classList.toggle('motion-active', entry.isIntersecting));
}, { rootMargin: '120px 0px', threshold: 0 });

document.querySelectorAll('.hero, .marquee, .experience, .science').forEach((section) => motionObserver.observe(section));

document.addEventListener('visibilitychange', () => {
  document.documentElement.classList.toggle('page-hidden', document.hidden);
});

document.querySelectorAll('[data-scroll]').forEach((button) => {
  button.addEventListener('click', () => document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' }));
});

const soundButton = document.querySelector('.sound-button');
const playIcon = soundButton.querySelector('.play-icon');
soundButton.addEventListener('click', () => {
  const playing = soundButton.getAttribute('aria-pressed') !== 'true';
  soundButton.setAttribute('aria-pressed', String(playing));
  playIcon.textContent = playing ? 'Ⅱ' : '▶';
  document.querySelector('.wave').classList.toggle('paused', !playing);
});

document.querySelectorAll('.mood-selector button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.mood-selector button').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    document.querySelector('.mini-liquid').style.filter = `hue-rotate(${button.textContent.length * 11}deg)`;
  });
});

document.querySelectorAll('a[href="#"]').forEach(link => link.addEventListener('click', event => event.preventDefault()));
