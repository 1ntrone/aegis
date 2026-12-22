document.querySelector('.mobile-toggle')?.addEventListener('click',()=>document.querySelector('.navlinks')?.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(x=>io.observe(x));
const nav=document.querySelectorAll('.navlinks a');nav.forEach(a=>{if(location.pathname.endsWith(a.getAttribute('href')))a.classList.add('active')});
