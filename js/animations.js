document.addEventListener('DOMContentLoaded',()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced)return;
 setInterval(()=>{const p=document.createElement('span');p.className='petal';p.textContent=['✿','❀','♡'][Math.floor(Math.random()*3)];p.style.left=Math.random()*100+'vw';p.style.fontSize=(12+Math.random()*15)+'px';p.style.animationDuration=(7+Math.random()*6)+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),14000)},1150);
});
window.makeConfetti=(count=70)=>{for(let i=0;i<count;i++){const el=document.createElement('i');el.className='confetti-piece';el.style.left=Math.random()*100+'vw';el.style.background=['#e58caf','#b59ad9','#e6bf82','#f7dbe7'][i%4];el.style.setProperty('--drift',(Math.random()*180-90)+'px');el.style.animationDelay=(Math.random()*.7)+'s';document.body.appendChild(el);setTimeout(()=>el.remove(),3500)}};
