// Sharjah Indian School concept: header shadow + accessible mobile menu. Everything else comes from kit.js.
(function(){
var h=document.querySelector('.hd');if(!h)return;
var on=false;
addEventListener('scroll',function(){var s=scrollY>8;if(s!==on){on=s;h.classList.toggle('is-scrolled',s)}},{passive:true});
var b=h.querySelector('.hd__menu'),n=h.querySelector('.hd__nav');
if(!b||!n)return;
var outside=[].slice.call(document.querySelectorAll('main,footer,.mbar,.skip'));
var FOC='a[href],button:not([disabled])';
function vis(e){return e.offsetWidth>0||e.offsetHeight>0||e.getClientRects().length>0}
function items(){return [].slice.call(h.querySelectorAll(FOC)).filter(vis)}
function set(o,ret){
  h.classList.toggle('is-open',o);b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';
  document.body.classList.toggle('nav-open',o);
  outside.forEach(function(e){if(o)e.setAttribute('inert','');else e.removeAttribute('inert')});
  if(o){var f=n.querySelector('a');if(f)f.focus()}else if(ret){b.focus()}
}
b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true',true)});
n.addEventListener('click',function(e){if(e.target.closest('a'))set(false,false)});
document.addEventListener('keydown',function(e){
  if(!h.classList.contains('is-open'))return;
  if(e.key==='Escape'){set(false,true);return}
  if(e.key!=='Tab')return;
  var l=items();if(!l.length)return;var f=l[0],z=l[l.length-1],a=document.activeElement;
  if(!h.contains(a)){e.preventDefault();f.focus();return}
  if(e.shiftKey&&a===f){e.preventDefault();z.focus()}
  else if(!e.shiftKey&&a===z){e.preventDefault();f.focus()}
});
matchMedia('(min-width:981px)').addEventListener('change',function(m){if(m.matches&&h.classList.contains('is-open'))set(false,false)});
})();
