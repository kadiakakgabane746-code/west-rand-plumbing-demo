const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));
document.querySelector('#quote-form').addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const text=['Plumbing quote request','Name: '+data.get('name'),'Phone: '+data.get('phone'),'Area: '+data.get('area'),'Service: '+data.get('service'),'Details: '+(data.get('message')||'Not provided')].join('\n');
  document.querySelector('#form-status').textContent='Your enquiry is ready in WhatsApp.';
  window.open('https://wa.me/27700000000?text='+encodeURIComponent(text),'_blank','noopener');
});
