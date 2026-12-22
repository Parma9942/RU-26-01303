const toggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav-links a')];

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });

sections.forEach((section) => observer.observe(section));

const revealTargets = document.querySelectorAll('.about-grid, .section-heading, .timeline article, .skill-grid article, .contact-inner');
revealTargets.forEach((target) => target.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealTargets.forEach((target, index) => {
  target.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
  revealObserver.observe(target);
});

async function loadPortfolioData() {
  try {
    const response = await fetch('data.json');
    if (!response.ok) throw new Error('Could not load portfolio data');
    const data = await response.json();

    const nameParts = data.name.split(' ');
    document.getElementById('first-name').textContent = nameParts[0];
    document.getElementById('last-name').textContent = `${nameParts.slice(1).join(' ')}.`;
    document.getElementById('hero-role').textContent = data.role;
    document.getElementById('intro').textContent = data.intro;

    const emailLink = document.getElementById('email-link');
    emailLink.href = `mailto:${data.email}`;
    document.getElementById('email-address').textContent = `${data.email} ↗`;

    const phoneLink = document.getElementById('phone-link');
    phoneLink.href = `tel:${data.phoneLink}`;
    document.getElementById('phone-number').textContent = `${data.phone} ↗`;

    document.getElementById('timeline').innerHTML = data.education.map((item) => `
      <article>
        <span class="year">${item.year}</span>
        <div class="timeline-dot"></div>
        <div>
          <h3>${item.degree}</h3>
          <p>${item.institution}</p>
          <small>${item.detail}</small>
        </div>
      </article>
    `).join('');

    document.getElementById('skill-grid').innerHTML = data.skills.map((skill, index) => `
      <article>
        <span>${String(index + 1).padStart(2, '0')}</span>
        <h3>${skill.name}</h3>
        <p>${skill.description}</p>
        <i style="--level:${skill.level}"></i>
      </article>
    `).join('');
  } catch (error) {
    console.warn(error.message);
  }
}

loadPortfolioData();
