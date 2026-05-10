document.addEventListener('DOMContentLoaded', function () {
  // Page fade-in
  document.body.classList.add('loaded');

  // Hamburger toggle
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
    });
    // Close mobile menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Smooth scroll to top on logo/home nav clicks
  document.querySelectorAll('a[href="index.html"], a[href="./index.html"], .nav-logo').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  // Contact form
  const form = document.querySelector('.contact-form');
  const successMsg = document.getElementById('form-success');
  if (form && successMsg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      successMsg.style.display = 'block';
      form.reset();
      setTimeout(function () {
        successMsg.style.display = 'none';
      }, 4000);
    });
  }
});
