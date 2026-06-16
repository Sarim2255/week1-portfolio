/*EFFECTS*/

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Role typewriter effect ---------- */
  const roleEl = document.getElementById('role-text');
  const roles = [
    'Frontend Developer',
    'Backend Developer',
    'Web Developer',
    'Python Developer',
    'Java Developer',
    'Full Stack Developer',
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = false;

  const typeLoop = () => {
    const current = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      roleEl.textContent = current.slice(0, charIndex);

      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      charIndex--;
      roleEl.textContent = current.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    const speed = deleting ? 35 : 60;
    setTimeout(typeLoop, speed);
  };

  if (roleEl) {
    roleEl.textContent = roles[0];
    charIndex = 0;
    setTimeout(typeLoop, 1500);
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------- Animated skill bars ---------- */
  const skillBars = document.querySelectorAll('.skill-bar');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const level = bar.getAttribute('data-level');
        const fill = bar.querySelector('.skill-fill');
        fill.style.width = `${level}%`;
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach((bar) => skillObserver.observe(bar));

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById('contact-form');
  const successMessage = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let isValid = true;

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');

      const nameGroup = nameInput.closest('.form-group');
      const emailGroup = emailInput.closest('.form-group');
      const messageGroup = messageInput.closest('.form-group');

      if (nameInput.value.trim() === '') {
        nameGroup.classList.add('invalid');
        isValid = false;
      } else {
        nameGroup.classList.remove('invalid');
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        emailGroup.classList.add('invalid');
        isValid = false;
      } else {
        emailGroup.classList.remove('invalid');
      }

      if (messageInput.value.trim() === '') {
        messageGroup.classList.add('invalid');
        isValid = false;
      } else {
        messageGroup.classList.remove('invalid');
      }

      if (isValid) {
        successMessage.classList.add('visible');
        form.reset();
        document.querySelectorAll('.form-input').forEach((input) => input.blur());
      } else {
        successMessage.classList.remove('visible');
      }
    });
  }
});
