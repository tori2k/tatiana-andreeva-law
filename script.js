const progressBar = document.querySelector('.page-progress span');
const cursor = document.querySelector('.cursor-dot');
const revealItems = document.querySelectorAll('.reveal');
const parallaxItems = document.querySelectorAll('[data-parallax]');

const updateProgress = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll <= 0 ? 0 : (window.scrollY / maxScroll) * 100;
  progressBar.style.width = `${progress}%`;
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item, index) => {
  if (!item.style.getPropertyValue('--delay')) {
    item.style.setProperty('--delay', `${Math.min(index * 35, 220)}ms`);
  }
  revealObserver.observe(item);
});

window.addEventListener('scroll', () => {
  updateProgress();

  parallaxItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const center = rect.top + rect.height / 2 - window.innerHeight / 2;
    const shift = Math.max(Math.min(center * -0.025, 22), -22);
    item.style.transform = `translateY(${shift}px)`;
  });
});

window.addEventListener('mousemove', (event) => {
  cursor.classList.add('is-visible');
  cursor.style.transform = `translate(${event.clientX - 17}px, ${event.clientY - 17}px)`;
});

document.querySelectorAll('a, button, input, textarea').forEach((element) => {
  element.addEventListener('mouseenter', () => cursor.classList.add('is-active'));
  element.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
});

document.querySelectorAll('.service-card, .step, .proof-item').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.backgroundImage = `radial-gradient(circle at ${x}px ${y}px, rgba(182, 138, 69, 0.16), transparent 140px)`;
  });

  card.addEventListener('pointerleave', () => {
    card.style.backgroundImage = '';
  });
});

updateProgress();
