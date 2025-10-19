window.addEventListener('DOMContentLoaded', function() {
  setTimeout(function() {
    const loader = document.getElementById('loader-overlay');
    if (loader) {
      loader.classList.add('hide');
      setTimeout(() => {
        const spinner = loader.querySelector('.shopping-loader');
        if (spinner) spinner.style.animation = 'none';
        loader.style.display = 'none';
      }, 500);
    }
  }, 1500);

  // Language toggle button
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', function() {
      const isEnglish = this.textContent === 'English';
      document.querySelectorAll('[data-en]').forEach(function(el) {
        el.textContent = isEnglish ? el.getAttribute('data-en') : el.getAttribute('data-bn');
      });
      document.title = isEnglish
        ? document.querySelector('title').getAttribute('data-en')
        : document.querySelector('title').getAttribute('data-bn');
      this.textContent = isEnglish ? 'বাংলা' : 'English';
    });
  }
});
