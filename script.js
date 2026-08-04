// ============ Mobile nav toggle ============
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ============ Category filtering ============
const filterButtons = document.querySelectorAll('.filter-chip');
const postCards = document.querySelectorAll('.post-card');
const emptyState = document.getElementById('emptyState');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('is-active'));
    button.classList.add('is-active');

    const filter = button.dataset.filter;
    let visibleCount = 0;

    postCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.style.display = matches ? '' : 'none';
      if (matches) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount !== 0;
    }
  });
});

// ============ Newsletter form ============
const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');
const formStatus = document.getElementById('formStatus');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      formStatus.textContent = 'Enter a valid email before subscribing.';
      formStatus.className = 'form-status error';
      emailInput.focus();
      return;
    }

    formStatus.textContent = `Subscribed. The audit checklist is heading to ${email}.`;
    formStatus.className = 'form-status success';
    newsletterForm.reset();
  });
}
