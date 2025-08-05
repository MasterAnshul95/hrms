document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-link, .dropdown-item').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      if (!this.classList.contains('dropdown-toggle')) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const targetId = href.substring(1);
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 70,
              behavior: 'smooth',
            });
          }
        }
      }
    });
  });
});
