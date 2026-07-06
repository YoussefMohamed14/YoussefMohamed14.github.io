const roles = [
  'Junior .NET Backend Developer',
  'ASP.NET Core API Builder',
  'SQL Server & EF Core Learner',
  'Business-Focused Developer'
];
const roleText = document.getElementById('roleText');
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;

function animateRole() {
  const current = roles[roleIndex];
  if (deleting) {
    charIndex--;
    roleText.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(animateRole, 350);
      return;
    }
  } else {
    charIndex++;
    roleText.textContent = roles[roleIndex].slice(0, charIndex);
    if (charIndex === roles[roleIndex].length) {
      deleting = true;
      setTimeout(animateRole, 1700);
      return;
    }
  }
  setTimeout(animateRole, deleting ? 38 : 62);
}
setTimeout(animateRole, 1800);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const header = document.querySelector('.site-header');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = [...document.querySelectorAll('main section[id]')];
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  const current = sections.findLast(section => window.scrollY >= section.offsetTop - 180);
  navLinks.forEach(link => link.classList.toggle('active', current && link.getAttribute('href') === `#${current.id}`));
});

const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav-toggle');
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});
navLinks.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

const projectData = {
  inventory: {
    kicker: 'REST API / Business System',
    title: 'Inventory & Sales API',
    intro: 'A structured backend system designed to manage inventory operations and sales workflows through clear API endpoints and maintainable application layers.',
    problem: 'Businesses need reliable stock visibility, organized product data, and accurate sales records. This project centralizes those operations in one backend system.',
    features: ['Product and category management', 'Stock quantity tracking', 'Sales transaction workflows', 'Search and pagination', 'Repository and Unit of Work structure'],
    stack: ['C#', 'ASP.NET Core Web API', 'Entity Framework Core', 'SQL Server', 'Swagger', 'AutoMapper']
  },
  jdsp: {
    kicker: 'MVC / Legal Marketplace',
    title: 'Judicial Digital Support Platform',
    intro: 'A lawyer marketplace and digital legal-support platform built to connect clients with lawyers and organize case-related workflows.',
    problem: 'Clients need a clearer way to find legal professionals and manage requests, while lawyers need an organized workflow for reviewing and handling cases.',
    features: ['Lawyer discovery and selection', 'Case and request management', 'Role-based user journeys', 'Lawyer-client workflow', 'MVC frontend and backend integration'],
    stack: ['C#', 'ASP.NET MVC', 'Entity Framework Core', 'SQL Server', 'Identity', 'Bootstrap']
  }
};

const modal = document.getElementById('projectModal');
const modalKicker = document.getElementById('modalKicker');
const modalTitle = document.getElementById('modalTitle');
const modalIntro = document.getElementById('modalIntro');
const modalProblem = document.getElementById('modalProblem');
const modalFeatures = document.getElementById('modalFeatures');
const modalStack = document.getElementById('modalStack');

function openProjectModal(key) {
  const data = projectData[key];
  modalKicker.textContent = data.kicker;
  modalTitle.textContent = data.title;
  modalIntro.textContent = data.intro;
  modalProblem.textContent = data.problem;
  modalFeatures.innerHTML = data.features.map(item => `<li>${item}</li>`).join('');
  modalStack.innerHTML = data.stack.map(item => `<span>${item}</span>`).join('');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}
function closeProjectModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}
document.querySelectorAll('.project-details-btn').forEach(btn => btn.addEventListener('click', () => openProjectModal(btn.dataset.project)));
document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeProjectModal));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeProjectModal(); });

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=youssefmohamedsahaht4@gmail.com&su=${subject}&body=${body}`;
  window.open(gmailUrl, '_blank', 'noopener,noreferrer');
});
