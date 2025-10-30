// small interactive bits: year, mobile menu, simple form "fake" send
document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
if(menuToggle){
  menuToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
}

// simple contact handler (no backend)
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim() || 'Friend';
    alert(`Thanks, ${name}! I received your message (demo).`);
    form.reset();
  });
}
