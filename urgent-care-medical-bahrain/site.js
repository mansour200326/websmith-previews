/* Urgent Care Medical Center, concept by Websmith. Small page logic on top of kit.js. */
(function(){
  var ar=document.documentElement.lang==='ar';
  // header border on scroll
  var hdr=document.querySelector('.hdr');
  if(hdr){var f=function(){hdr.classList.toggle('is-scrolled',scrollY>8)};f();addEventListener('scroll',f,{passive:true})}
  // phone menu
  var mb=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  if(mb&&nav){mb.addEventListener('click',function(){var o=nav.classList.toggle('is-open');mb.setAttribute('aria-expanded',o)})}

  // live status in the header, Bahrain time. Sat-Thu 8:00-21:00, Fri closed (Google listing)
  var H={0:[8,21],1:[8,21],2:[8,21],3:[8,21],4:[8,21],6:[8,21]};
  var st=document.querySelector('[data-status]');
  if(st){
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Bahrain',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var g=function(t){return(p.find(function(x){return x.type===t})||{}).value};
    var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
    var s=H[d],open=s&&now>=s[0]&&now<s[1],txt;
    if(open){txt=ar?'مفتوح الآن، حتى 9 مساءً':'Open now, until 9pm'}
    else{
      var nd=d,early=s&&now<s[0];
      if(!early){nd=(d+1)%7;if(!H[nd])nd=(nd+1)%7}
      var en=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],an=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
      var when=early?(ar?'اليوم':'today'):(nd===(d+1)%7?(ar?'غداً':'tomorrow'):(ar?an[nd]:en[nd]));
      txt=ar?'مغلق الآن، نفتح '+when+' 8 صباحاً':'Closed now, opens '+when+' 8am';
    }
    st.classList.add(open?'is-open':'is-shut');
    st.querySelector('span').textContent=txt;
    st.hidden=false;
  }

  // what we treat: tabs + type-to-find
  var box=document.querySelector('[data-treat]');
  if(box){
    var items=[].slice.call(box.querySelectorAll('.treat__list li')),tabs=[].slice.call(box.querySelectorAll('[data-cat]'));
    var input=box.querySelector('input'),none=box.querySelector('.treat__none'),cat='all';
    var norm=function(x){return x.toLowerCase().normalize('NFKD').replace(/[ً-ٟ]/g,'')};
    function run(){
      var q=norm(input.value.trim()),n=0;
      items.forEach(function(li){
        var ok=(cat==='all'||li.getAttribute('data-c')===cat)&&(!q||norm(li.textContent+' '+(li.getAttribute('data-k')||'')).indexOf(q)>-1);
        li.hidden=!ok;if(ok)n++;
      });
      none.hidden=n>0;
    }
    var list=box.querySelector('.treat__list'),more=box.querySelector('.treat__more');
    function expand(){list.classList.remove('is-clipped');if(more)more.hidden=true}
    if(more&&matchMedia('(max-width:860px)').matches){list.classList.add('is-clipped');more.hidden=false;more.addEventListener('click',function(){expand();items[12]&&items[12].setAttribute('tabindex','-1');items[12]&&items[12].focus({preventScroll:true})})}
    tabs.forEach(function(b){b.addEventListener('click',function(){expand();cat=b.getAttribute('data-cat');tabs.forEach(function(t){t.setAttribute('aria-pressed',t===b)});run()})});
    input.addEventListener('input',function(){expand();run()});
    box.querySelector('form').addEventListener('submit',function(e){e.preventDefault()});
  }
})();
