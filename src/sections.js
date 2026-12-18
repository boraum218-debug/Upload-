import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis'
import w from './data/wedding.js';import qr from './assets/qr.jpg'
gsap.registerPlugin(ScrollTrigger)
const g=import.meta.glob('./assets/g/*.webp',{eager:true,import:'default'}),P=n=>g[`./assets/g/${n}.webp`]
const $=s=>document.querySelector(s),H=(k,tag='h2')=>`<${tag} data-t="${k}"></${tag}>`
const crest=()=>$('#cover .crest').outerHTML,logo=()=>`<div class="logo">${$('#cover .logo').innerHTML}</div>`
const parents=(k,p)=>`<div class="par">${H(k,'h3')}<p><span data-t="mr"></span> ${p[0]}<br><span data-t="mrs"></span> ${p[1]}</p></div>`
const person=(k,o,p,n)=>`<figure class="scallop"><img loading="lazy" src="${P(n)}" alt="${o.en}"></figure>${H(k,'h3')}<h2 class="name">${o.full}</h2><p class="en">${o.en}</p>`
export function sections(calm){
 $('#cover').insertAdjacentHTML('afterend',`<div id="bar">${logo()}</div>
<section class="cream paper" id="words">${crest()}${H('bless')}<p class="words" data-t="words"></p><figure class="arch"><img loading="lazy" src="${P('0251')}" alt=""></figure><div class="pair">${parents('gp',w.groomParents)}${parents('bp',w.brideParents)}</div></section>
<section id="couple">${H('couple')}<div class="pair"><div>${person('groom',w.groom,w.groomParents,'9182')}</div><div>${person('bride',w.bride,w.brideParents,'9198')}</div></div></section>
<section id="count"><div class="marquee"><span>${'សិរីសួស្តី ជ័យមង្គល ✦ '.repeat(8)}</span></div>${H('count')}<div id="cd"></div></section>
<section class="cream paper" id="prog">${H('prog')}<div class="pl">${w.programme.map(d=>`<h3 class="pd">${d.day}</h3>`+d.items.map(([t,x])=>`<div class="pi"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/><path d="M20 9l6 11-6 11-6-11z"/><path d="M20 14v12M14 20h12"/></svg><b>${t}</b><span>${x}</span></div>`).join('')).join('')}</div></section>
<section id="story">${H('story')}<div class="strip">${[['9885',1],['9662',2],['0085',3],['0233',4]].map(([n,i])=>`<figure><img src="${P(n)}" alt=""><figcaption data-t="s${i}"></figcaption></figure>`).join('')}</div></section>
<section id="water" style="background-image:url(${P('9880')})">${H('wish')}<p data-t="touch"></p></section>
<section class="cream paper" id="gallery">${H('gallery')}<div class="grid">${Object.values(g).map((s,i)=>`<img loading="lazy" src="${s}" data-i="${i}" alt="">`).join('')}</div></section>
<section id="place">${crest()}${H('place')}<p>${w.place}</p><iframe class="map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Google Maps" src="https://maps.google.com/maps?q=${w.map?w.map.join(','):encodeURIComponent(w.place)}&hl=km&z=15&output=embed"></iframe><a class="btn" id="map" target="_blank" rel="noopener" href="${w.mapsLink}" data-t="map"></a><button id="ics" data-t="cal"></button></section>
<section class="cream paper" id="gift">${H('gift')}<img src="${qr}" alt="ABA KHQR Bora Um"><a download="aba-qr.jpg" href="${qr}" data-t="save"></a></section>
<section id="thanks"><div class="candles">${'<i></i>'.repeat(7)}</div>${H('thanks')}${logo()}<div class="share"></div><footer>Design inspired by Someth Phay · <a href="https://somethphay.me">somethphay.me</a></footer></section>
<dialog id="view"><img alt=""><button data-d="-1">‹</button><button data-d="0">✕</button><button data-d="1">›</button></dialog>`)
 $('.bottom').insertAdjacentHTML('beforeend','<p class="cue" data-t="scroll"></p>')
 const tick=()=>{const km=document.documentElement.lang==='km';let s=Math.max(0,(new Date(w.date+'T00:00:00+07:00')-Date.now())/1000)
  const v=[s/86400,s/3600%24,s/60%60,s%60].map(n=>{const x=String(Math.floor(n)).padStart(2,'0');return km?x.replace(/\d/g,d=>'០១២៣៤៥៦៧៨៩'[d]):x})
  const l=km?['ថ្ងៃ','ម៉ោង','នាទី','វិនាទី']:['days','hours','min','sec'];$('#cd').innerHTML=v.map((n,i)=>`<div><b>${n}</b><small>${l[i]}</small></div>`).join('')}
 tick();setInterval(tick,1000)
 $('#ics').onclick=()=>{const a=document.createElement('a');a.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//wedding//EN\r\nBEGIN:VEVENT\r\nUID:bora-naka-2027\r\nDTSTAMP:20261214T000000Z\r\nDTSTART;VALUE=DATE:20270108\r\nDTEND;VALUE=DATE:20270110\r\nSUMMARY:Um Bora & Hai Naka Wedding\r\nEND:VEVENT\r\nEND:VCALENDAR`);a.download='wedding.ics';a.click()}
 const u=encodeURIComponent(location.href.split('#')[0])
 $('.share').innerHTML=[['Telegram',`https://t.me/share/url?url=${u}`],['Messenger',`fb-messenger://share?link=${u}`],['Facebook',`https://www.facebook.com/sharer/sharer.php?u=${u}`]].map(([n,h])=>`<a href="${h}" target="_blank" rel="noopener">${n}</a>`).join('')+'<button id="copy" data-t="copy"></button>'
 $('#copy').onclick=e=>navigator.clipboard?.writeText(location.href).then(()=>e.target.textContent='✓')
 const imgs=Object.values(g),v=$('#view');let k=0,x0
 const go=n=>{k=(n+imgs.length)%imgs.length;v.firstElementChild.src=imgs[k]}
 $('.grid').onclick=e=>{if(e.target.dataset.i){go(+e.target.dataset.i);v.showModal()}}
 v.onclick=e=>{const d=e.target.dataset.d;if(d==='0')v.close();else if(d)go(k+ +d)}
 v.ontouchstart=e=>x0=e.touches[0].clientX;v.ontouchend=e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(k+(d<0?1:-1))}
 $('#water').onpointerdown=e=>{const r=e.currentTarget.getBoundingClientRect();if(calm)return
  for(const c of ['ripple','lotus']){const i=document.createElement('i');i.className=c;i.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px`;e.currentTarget.append(i);setTimeout(()=>i.remove(),6000)}}
}
export function motion(calm){
 ScrollTrigger.create({start:80,onToggle:s=>$('#bar').classList.toggle('on',s.isActive),end:'max'})
 if(calm){document.body.classList.add('lit');document.querySelectorAll('.pi').forEach(e=>e.classList.add('lit'));return}
 if(matchMedia('(pointer:fine)').matches){const l=new Lenis();l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000))}
 const on=(el,vars,more)=>gsap.from(el,{...vars,scrollTrigger:{trigger:more||el,start:'top 82%'}})
 on('.words',{clipPath:'inset(-10% -5% 110% -5%)',duration:2.2,clearProps:'clipPath'})
 on('.arch',{clipPath:'inset(100% 0 0 0)',duration:1.6,ease:'power3.inOut',clearProps:'clipPath'})
 gsap.utils.toArray('.scallop').forEach((e,i)=>on(e,{rotation:i?9:-9,scale:.8,opacity:0,duration:1.4}))
 gsap.fromTo('.pl',{'--p':0},{'--p':1,ease:'none',scrollTrigger:{trigger:'.pl',start:'top 70%',end:'bottom 60%',scrub:1}})
 gsap.utils.toArray('.pi').forEach(e=>ScrollTrigger.create({trigger:e,start:'top 68%',onEnter:()=>{e.classList.add('lit');gsap.from(e.querySelectorAll('svg *'),{drawSVG:0,duration:1,stagger:.15})}}))
 const s=$('.strip'),dist=()=>s.scrollWidth-innerWidth
 gsap.timeline({scrollTrigger:{trigger:'#story',pin:true,scrub:1,end:()=>'+='+dist(),invalidateOnRefresh:true}}).to(s,{x:()=>-dist(),ease:'none'},0).to('#story',{backgroundColor:'#3b1f2b',ease:'none'},0)
 on('.grid',{y:60,scale:.96,opacity:0,duration:1.2})
 on('#place .crest',{scale:0,rotation:-40,duration:1.4,ease:'back.out(1.6)'})
 ScrollTrigger.create({trigger:'#thanks',start:'top 70%',onEnter:()=>document.body.classList.add('lit')})
}
export function scallop(){const p=[...Array(160)].map((_,i)=>{const a=i/160*Math.PI*2,r=46+4*Math.abs(Math.sin(a*10));return `${50+r*Math.cos(a)}% ${50+r*Math.sin(a)}%`});document.querySelectorAll('.scallop').forEach(e=>e.style.clipPath=`polygon(${p})`)}
