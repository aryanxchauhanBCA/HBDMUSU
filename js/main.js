document.addEventListener('DOMContentLoaded',()=>{
  // Fun client-side gate only. Change the password here; it is not secure authentication.
  const SECRET_PASSWORD='musu123';
  const page=document.body.dataset.page;
  if(page && page!=='index.html' && sessionStorage.getItem('musuUnlocked')!=='yes'){location.replace('index.html');return;}

  const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav-links');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}
  const enter=document.getElementById('enterWorld');
  if(enter)enter.addEventListener('click',()=>{
    const input=document.getElementById('sitePassword'),error=document.getElementById('passwordError');
    if(input && input.value!==SECRET_PASSWORD){error.textContent='Not quite, lovely. Try the secret password again ♡';input.classList.remove('shake');void input.offsetWidth;input.classList.add('shake');return;}
    sessionStorage.setItem('musuUnlocked','yes');enter.disabled=true;enter.textContent='Opening your little world… ♡';document.body.classList.add('fade-in');setTimeout(()=>location.href='birthday.html',650);
  });
  const toast=document.getElementById('toast');window.showToast=(msg)=>{if(!toast)return;toast.textContent=msg;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)};
});
