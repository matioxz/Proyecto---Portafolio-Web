const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18,
    rootMargin: '0px 0px -20px 0px'
  }
);

revealElements.forEach((element) => observer.observe(element));

document.getElementById('year').textContent = new Date().getFullYear();
