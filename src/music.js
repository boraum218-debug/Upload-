import src from './assets/music.mp3'
let a,on=false
export function music(){
 document.body.insertAdjacentHTML('beforeend','<button id="music" aria-label="music">♪</button>')
 const b=document.querySelector('#music'),paint=()=>{b.style.opacity=on?1:.5;b.textContent=on?'♪':'♪̸'}
 a=new Audio(src);a.loop=true;a.volume=.7
 a.play().then(()=>{on=true;paint()}).catch(paint)
 b.onclick=()=>{on?a.pause():a.play();on=!on;paint()}
}
