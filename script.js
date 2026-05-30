const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const form = document.getElementById('registration-form');
const faqItems = document.querySelectorAll('.faq-item');
const animatedItems = document.querySelectorAll('[data-animate]');

navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const whatsapp = document.getElementById('whatsapp')?.value.trim();
  const program = document.getElementById('program')?.value;
  const message = document.getElementById('message')?.value.trim();

  if (!name || !email || !whatsapp || !program || !message) {
    alert('Silakan lengkapi semua field pendaftaran sebelum mengirim.');
    return;
  }

  alert(`Terima kasih, ${name}! Pendaftaran untuk program ${program} telah berhasil dikirim. Tim kami akan menghubungi ${whatsapp} segera.`);
  form.reset();
});

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  button?.addEventListener('click', () => {
    item.classList.toggle('open');
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  },
  { threshold: 0.2 }
);

// Ensure animated items are visible immediately (disable hide-by-default)
animatedItems.forEach((el) => el.classList.add('animate'));

// Keep observer for progressive enhancement but still add class on load
animatedItems.forEach((element) => observer.observe(element));
