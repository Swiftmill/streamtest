const scrollRows = document.querySelectorAll('.scroll-row');

scrollRows.forEach(row => {
  row.addEventListener('wheel', event => {
    if (event.deltaY === 0) return;
    event.preventDefault();
    row.scrollBy({ left: event.deltaY < 0 ? -120 : 120 });
  }, { passive: false });
});

const currentPath = window.location.pathname.split('/').pop();
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
  const href = link.getAttribute('href');
  if (currentPath === '' && href === 'index.html') {
    link.classList.add('active');
  } else if (href === currentPath) {
    link.classList.add('active');
  }
});

const filterButtons = document.querySelectorAll('.filter-bar button');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
  });
});
