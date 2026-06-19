const WHATSAPP_NUMBER='5528999999999';
const menu=document.querySelector('.side-menu');
document.querySelectorAll('[data-menu]').forEach(b=>b.addEventListener('click',()=>menu.classList.toggle('open')));
document.querySelectorAll('.reveal').forEach(el=>{new IntersectionObserver((entries,obs)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}})},{threshold:.13}).observe(el)});
window.addEventListener('scroll',()=>{const h=document.documentElement;const p=(h.scrollTop)/(h.scrollHeight-h.clientHeight)*100;const bar=document.querySelector('.progress');if(bar)bar.style.width=p+'%'});
function openWhatsApp(msg='Olá! Quero atendimento da RB Informática.'){window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,'_blank')}
document.querySelectorAll('[data-whats]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openWhatsApp(a.dataset.whats||undefined)}));
const form=document.querySelector('#contactForm');if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const msg=`Olá! Meu nome é ${data.get('nome')}. Preciso de atendimento para: ${data.get('servico')}. Mensagem: ${data.get('mensagem')}`;openWhatsApp(msg);});}
document.querySelectorAll('.card,.step,.stat').forEach(card=>{card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(700px) rotateX(${-y*5}deg) rotateY(${x*5}deg) translateY(-6px)`});card.addEventListener('mouseleave',()=>card.style.transform='')});
