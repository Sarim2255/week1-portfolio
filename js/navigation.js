/*NAVIGATION*/

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('nav-links');
  const header = document.getElementById('site-header');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const scrollTopBtn = document.getElementById('scroll-top');

  // --- Mobile menu toggle ---
  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    burger.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // --- Header background + scroll-to-top visibility ---
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  };
  onScroll();
  window.addEventListener('scroll', onScroll);

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Active link highlighting based on scroll position ---
  const setActiveLink = () => {
    let current = sections[0]?.id;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.4) {
        current = section.id;
      }
    });

    links.forEach((link) => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active-link', href === current);
    });
  };

  setActiveLink();
  window.addEventListener('scroll', setActiveLink);
});
