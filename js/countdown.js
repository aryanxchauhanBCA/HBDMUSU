document.addEventListener('DOMContentLoaded',()=>{
 const root=document.getElementById('countdown');if(!root)return;
 // Change this year if you want to target a specific birthday. If already passed, next year's birthday is used.
 const CONFIG={month:11,day:9,year:null}; // JavaScript months: 0 = January, 11 = December
 const now=new Date();let year=CONFIG.year??now.getFullYear();let target=new Date(year,CONFIG.month,CONFIG.day,0,0,0);
 if(target<now&&CONFIG.year===null)target=new Date(year+1,CONFIG.month,CONFIG.day,0,0,0);
 const status=document.getElementById('birthdayStatus');
 function tick(){const diff=target-new Date();if(diff<=0){root.innerHTML='<div class="card">🎉 Happy Birthday, Musu! Today is your day! ❤️</div>';if(status)status.textContent='Let the birthday celebrations begin!';return}
 const vals=[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];
 root.innerHTML=vals.map((v,i)=>`<div class="count-box"><strong>${String(v).padStart(2,'0')}</strong><span>${['Days','Hours','Minutes','Seconds'][i]}</span></div>`).join('');
 }tick();setInterval(tick,1000);
});
