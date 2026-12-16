(()=>{'use strict';
// Theme expires at midnight on 7 January 2027, Paris time.
const end=Date.parse('2027-01-07T00:00:00+01:00');
if(Date.now()>=end)return;
const header=document.querySelector('header'),logo=header?.querySelector('.brand img');if(!header||!logo)return;
const key='fcd-noel-2026-off';let off=false;try{off=localStorage.getItem(key)==='1'}catch{}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let frame=0,canvas=null,wrap=null,lights=null,greeting=null,restore=null,expiry=0;
function el(tag,cls){const n=document.createElement(tag);n.className=cls;return n}
function save(v){off=v;try{localStorage.setItem(key,v?'1':'0')}catch{}}
function clear(){cancelAnimationFrame(frame);frame=0;canvas?.remove();canvas=null;lights?.remove();greeting?.remove();restore?.remove();if(wrap){wrap.replaceWith(logo);wrap=null}document.documentElement.classList.remove('fcd-xmas-on')}
function snow(){if(reduced.matches)return;canvas=el('canvas','fcd-xmas-snow');canvas.setAttribute('aria-hidden','true');document.body.append(canvas);const ctx=canvas.getContext('2d');if(!ctx)return;let w=0,h=0,flakes=[],last=0;
function resize(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);flakes=Array.from({length:w<650?38:85},()=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*2.2,s:18+Math.random()*42,p:Math.random()*6.28,a:.35+Math.random()*.55}))}resize();
function draw(t){if(!canvas)return;if(w!==innerWidth||h!==innerHeight)resize();const dt=last?Math.min((t-last)/1000,.05):0;last=t;ctx.clearRect(0,0,w,h);for(const f of flakes){f.y+=f.s*dt;f.x+=Math.sin(t/1400+f.p)*13*dt;if(f.y>h+5){f.y=-5;f.x=Math.random()*w}if(f.x< -5)f.x=w+5;if(f.x>w+5)f.x=-5;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,255,255,${f.a})`;ctx.shadowColor='#7896b5';ctx.shadowBlur=3;ctx.fill()}frame=requestAnimationFrame(draw)}frame=requestAnimationFrame(draw)}
function render(){clear();if(Date.now()>=end)return;if(off){restore=el('button','fcd-xmas-restore');restore.type='button';restore.textContent='❄ Activer Noël';restore.onclick=()=>{save(false);render()};document.body.append(restore);return}
document.documentElement.classList.add('fcd-xmas-on');wrap=el('span','fcd-xmas-logo');logo.replaceWith(wrap);wrap.append(logo);wrap.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 64 48"><path d="M8 36Q10 10 32 6Q43 4 54 22L42 25Q37 17 34 19L44 36Z" fill="#d7111a" stroke="#8f0b18" stroke-width="2"/><rect x="5" y="32" width="43" height="12" rx="6" fill="#fff"/><circle cx="55" cy="24" r="8" fill="#fff"/></svg>');
lights=el('div','fcd-xmas-lights');lights.setAttribute('aria-hidden','true');const colors=['#ff465b','#ffcf69','#63e5a0','#8fcaff'];for(let i=0;i<36;i++){const bulb=el('i','');bulb.style.setProperty('--bulb',colors[i%4]);bulb.style.setProperty('--delay',`${-(i%7)*.43}s`);lights.append(bulb)}header.prepend(lights);
greeting=el('div','fcd-xmas-greeting');const stars=el('span','fcd-xmas-stars');stars.setAttribute('aria-hidden','true');stars.textContent='✦ ❄ ✦';const msg=el('span','');msg.textContent='Le FC Dunières vous souhaite de joyeuses fêtes !';const toggle=el('button','');toggle.type='button';toggle.textContent='Désactiver les effets';toggle.onclick=()=>{save(true);render();restore?.focus()};greeting.append(stars,msg,toggle);header.append(greeting);snow()}
render();reduced.addEventListener?.('change',render);expiry=setTimeout(clear,Math.max(0,end-Date.now()));
})();
