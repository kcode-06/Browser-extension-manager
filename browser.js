
function toggleTheme() {
  document.body.classList.toggle('dark-theme');

  const themeIcon = document.querySelector('.theme-btn img');
  const isDark = document.body.classList.contains('dark-theme');

  themeIcon.src = isDark
    ? './assets/images/icon-sun.svg'
    : './assets/images/icon-moon.svg';

  themeIcon.alt = isDark ? 'A sun icon' : 'A moon icon';

  const logoText = document.getElementById('logo-text');
  if (logoText) {
    logoText.setAttribute('fill', isDark ? '#ffffff' : '#091540');
  }

  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}


(function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    window.addEventListener('DOMContentLoaded', () => {
      const themeIcon = document.querySelector('.theme-btn img');
      if (themeIcon) {
        themeIcon.src = './assets/images/icon-sun.svg';
        themeIcon.alt = 'A sun icon';
      }

      const logoText = document.getElementById('logo-text');
      if (logoText) {
        logoText.setAttribute('fill', '#ffffff');
      }
    });
  }
})();

function filter(status) {
  const cards = document.querySelectorAll('#grid .card');

  cards.forEach((card) => {
    const checkbox = card.querySelector('.toggle input[type="checkbox"]');
    const isActive = checkbox.checked;

    let show = true;
    if (status === 'Active') show = isActive;
    if (status === 'Inactive') show = !isActive;
    

    card.style.display = show ? 'flex' : 'none';
  });

  
  document.querySelectorAll('.button-filter').forEach((btn) => {
    btn.classList.remove('active');
  });
  document.querySelector(`.button-filter.${status}`).classList.add('active');
}


document.addEventListener('DOMContentLoaded', () => {
  const toggles = document.querySelectorAll('.toggle input[type="checkbox"]');

  toggles.forEach((toggle) => {
    toggle.addEventListener('change', () => {
      const activeFilterBtn = document.querySelector('.button-filter.active');
      const currentFilter = activeFilterBtn
        ? activeFilterBtn.classList[1] 
        : 'All';
      filter(currentFilter);
    });
  });


  document.querySelectorAll('.remove-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.card');
      card.remove();
    });
  });
});