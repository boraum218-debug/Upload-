import '@fontsource/moul/khmer-400.css';import '@fontsource/moulpali/khmer-400.css'
import '@fontsource/kantumruy-pro/khmer-400.css';import '@fontsource/kantumruy-pro/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css';import './style.css'
import gsap from 'gsap';import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';import w from './data/wedding.js';import t from './i18n.js'
import back from './assets/back.webp'
import {music} from './music.js'
import {sections,motion,scallop} from './sections.js'
gsap.registerPlugin(DrawSVGPlugin)
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
const gold='<defs><linearGradient id="G" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8a6422"/><stop offset=".45" stop-color="#f8e7ae"/><stop offset="1" stop-color="#a47a2c"/></linearGradient></defs>'
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute">${gold}</svg>`)
const fan=[...Array(9)].map((_,i)=>`<path transform="rotate(${(i-4)*19} 50 52)" d="M50 52C43 36 43 ${14+Math.abs(i-4)*3} 50 ${6+Math.abs(i-4)*3}C57 ${14+Math.abs(i-4)*3} 57 36 50 52"/>`).join('')
all('.crest').forEach(e=>e.innerHTML=`<svg viewBox="0 0 100 60">${fan}<path d="M20 55Q35 48 50 55T80 55"/></svg>`)
const scroll='<path d="M6 94V40C6 18 20 6 42 6H94M6 60C24 56 32 40 24 30S8 34 16 40M40 6C44 24 60 32 70 24S66 8 60 16M14 78q16-4 20-20q-18 2-20 20M58 12q6 18 24 18q-4-17-24-18"/>'
all('.corner').forEach((e,i)=>e.innerHTML=`<svg viewBox="0 0 100 100"><g ${i?'transform="matrix(-1 0 0 1 100 0)"':''}>${scroll}</g></svg>`)
all('.logo').forEach(e=>e.innerHTML=`<span class="g foil">${w.groom.km}</span><svg viewBox="0 0 200 40"><path class="line" d="M8 8C45 44 75 2 98 22S160 38 192 26"/><path class="heart" d="M100 30c-14-9-10-19-4-19q3 0 4 4q1-4 4-4c6 0 10 10-4 19z"/><g class="fly"><path d="M164 13c-6-14-20-10-12 0c-7 3-1 12 12 2c13 10 19 1 12-2c8-10-6-14-12 0z"/></g></svg><span class="b foil">${w.bride.km}</span>`)
const logo=e=>gsap.timeline()
 .fromTo(e.querySelectorAll('.foil'),{clipPath:'inset(-40% 110% -40% -10%)'},{clipPath:'inset(-40% -10% -40% -10%)',duration:1.1,stagger:.5,clearProps:'clipPath'})
 .from(e.querySelector('.line'),{drawSVG:0,duration:1},.4).from(e.querySelector('.heart'),{scale:0,transformOrigin:'50% 50%',ease:'back.out(3)'},1.2)
 .from(e.querySelector('.fly'),{x:50,y:-35,opacity:0,duration:1.2,ease:'power2.out'},1)

// scalloped flap edge, shared by the clip and the gold line
const pts=[...Array(97)].map((_,i)=>{const u=i/96,x=u*100,v=1-Math.abs(2*u-1);return [x,v*90+Math.abs(Math.sin(u*Math.PI*16))*5*Math.min(1,v*5)]})
all('.face').forEach(f=>{f.style.clipPath=`polygon(${pts.map(p=>`${p[0]}% ${p[1]}%`)})`;f.insertAdjacentHTML('beforeend',`<svg class="edge" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts.map(p=>[p[0],p[1]-3])}"/></svg>`)})
// poured wax: uneven outline, specular light, pressed crest
const blob=[...Array(40)].map((_,i)=>{const a=i/40*6.283,r=45+Math.sin(a*5)*2+Math.sin(a*3+1)*2.5;return `${50+Math.cos(a)*r},${50+Math.sin(a)*r}`})
$('#seal').innerHTML=`<svg viewBox="0 0 100 100"><filter id="wax" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="h"/><feSpecularLighting in="h" surfaceScale="6" specularConstant=".9" specularExponent="18" lighting-color="#fff3c4" result="s"><feDistantLight azimuth="230" elevation="40"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k2="1" k3="1"/></filter><g filter="url(#wax)"><polygon points="${blob.join(' ')}" fill="#a77e2c"/><circle cx="50" cy="50" r="31" fill="none" stroke="#c9a04a" stroke-width="4"/><g transform="translate(20 29) scale(.6)" fill="none" stroke="#e2bd66" stroke-width="3.5">${fan}</g></g></svg>`
$('#gate .bg').style.backgroundImage=`url(${back})`

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
sections(calm);scallop()
let lang='km'
const paint=()=>{const s=t[lang];document.documentElement.lang=lang;all('[data-t]').forEach(e=>e.textContent=s[e.dataset.t]);$('#date').innerHTML=s.d.map((d,i)=>`<div><small>${d}</small><b>${s.v[i]}</b></div>`).join('');$('#lang').textContent=s.other}
paint();$('#lang').onclick=()=>{lang=lang==='km'?'en':'km';paint()}

document.fonts.ready.then(()=>logo($('.flap .logo')))
const float=calm?null:gsap.to('#env',{y:-9,duration:2.8,yoyo:true,repeat:-1,ease:'sine.inOut'})
const tilt=(x,y)=>!opened&&!calm&&gsap.to('#env',{rotationY:x*7,rotationX:-y*5,duration:1})
let opened=false
addEventListener('pointermove',e=>tilt(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5))
addEventListener('deviceorientation',e=>e.gamma!=null&&tilt(e.gamma/45,(e.beta-45)/45))
const show=()=>{$('#gate').remove();document.body.classList.add('open');motion(calm);if(!calm){logo($('#cover .logo'));gsap.from('#cover picture',{scale:1.12,duration:3,ease:'power2.out'})}}
$('#seal').onclick=()=>{if(opened)return;opened=true;music();float?.kill();if(calm)return show()
 window.tl=gsap.timeline({defaults:{ease:'power2.inOut'},onComplete:show})
 .to('#env',{rotationX:0,rotationY:0,y:0,duration:.3},0).to('.hint,#gate header',{opacity:0,duration:.5},0)
 .to('#seal',{scale:.9,duration:.25},0).to('#seal',{scale:1.18,z:70,filter:'drop-shadow(0 22px 14px #0009)',duration:.55},.3)
 .to('#seal',{x:'110vw',y:-90,rotation:35,duration:.8,ease:'power2.in'},.85)
 .to('.flap',{rotationX:180,duration:1.3},1.3).set('.flap',{z:.5},1.95)
 .to('.card',{y:'-78%',rotation:-2.5,duration:1.2},2.5).to('#env',{y:70,duration:1.2},2.5)
 .to('.back,.pocket,.flap',{y:'110vh',duration:.9,ease:'power2.in'},3.7)
 .to('.card',{y:'-8%',z:120,rotation:0,scale:1.25,duration:1.1},3.9)
 .add(logo($('.card .logo')),3.4).to('#gate',{backgroundColor:'#0d1510',duration:.4},4.7).to('#env,#gate .bg',{opacity:0,duration:.6},4.9)
}
