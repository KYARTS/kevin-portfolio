document.addEventListener('DOMContentLoaded', () => {
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const smoothScrollLinks = document.querySelectorAll(
    '.nav-links a, .brand-mark, .hero-actions a, .site-footer a'
  );
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const revealTargets = document.querySelectorAll(
    '.section, .skill-card, .project-card, .social-card, .hero-card, .hero-text'
  );
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const revealElement = (element) => {
    if (!element) {
      return;
    }

    element.classList.add('is-visible');
    element.style.opacity = '1';
    element.style.transform = 'translateY(0)';
  };

  smoothScrollLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');

      if (!targetId || !targetId.startsWith('#')) {
        return;
      }

      const targetSection = document.querySelector(targetId);

      if (!targetSection) {
        return;
      }

      event.preventDefault();
      targetSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  });

  const setActiveLink = () => {
    if (!navLinks.length || !sections.length) {
      return;
    }

    let currentSectionId = sections[0].id;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 180;

      if (window.scrollY >= sectionTop) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
    });
  };

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          revealElement(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.2,
      }
    );

    revealTargets.forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = `opacity 0.7s ease ${index * 0.08}s, transform 0.7s ease ${index * 0.08}s`;
      revealObserver.observe(element);
    });
  } else {
    revealTargets.forEach(revealElement);
  }

  revealElement(document.querySelector('.hero-card'));
  revealElement(document.querySelector('.hero-text'));

  window.addEventListener('scroll', setActiveLink);
  window.addEventListener('load', setActiveLink);
  setActiveLink();
});
