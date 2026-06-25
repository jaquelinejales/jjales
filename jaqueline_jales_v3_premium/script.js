
const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
if (menu && links) menu.addEventListener('click', () => links.classList.toggle('open'));
document.querySelectorAll('.links a').forEach(a => a.addEventListener('click', () => links?.classList.remove('open')));

const reveal = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, {threshold:.12});

document.querySelectorAll('.glass,.service-card,.step,.content-card,.light-card').forEach(el=>{
  el.style.opacity = .001;
  el.style.transform = 'translateY(22px)';
  el.style.transition = 'opacity .7s ease, transform .7s ease';
  reveal.observe(el);
});
