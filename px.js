/* Meta Pikseli + çerez onayı.
   Piksel yalnızca ziyaretçi "Kabul et" dedikten sonra yüklenir.
   Olaylar: PageView (her sayfa), Contact (WhatsApp bağlantısına tıklama). */
(function(){
  var PIXEL_ID='1534969655153626',KEY='ssa-cerez',loaded=false;
  var en=(document.documentElement.lang||'tr').toLowerCase().indexOf('en')===0;

  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}

  function loadPixel(){
    if(loaded)return;loaded=true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init',PIXEL_ID);fbq('track','PageView');
  }

  document.addEventListener('click',function(e){
    if(!loaded||!window.fbq)return;
    var a=e.target.closest&&e.target.closest('a');if(!a)return;
    if((a.getAttribute('href')||'').indexOf('wa.me')>-1)fbq('track','Contact',{sayfa:location.pathname});
  },true);

  function banner(){
    var css='.ssa-cz{position:fixed;left:12px;right:12px;bottom:98px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#14224A;'
      +'border:1px solid #ECE5D8;border-radius:18px;box-shadow:0 10px 30px rgba(20,34,74,.18);padding:14px 16px;font:14px/1.5 "Plus Jakarta Sans",system-ui,sans-serif}'
      +'.ssa-cz p{margin:0 0 10px}.ssa-cz div{display:flex;gap:8px;justify-content:flex-end}'
      +'.ssa-cz button{font:inherit;font-weight:700;border-radius:999px;padding:9px 16px;cursor:pointer;border:1px solid #1B3478}'
      +'.ssa-cz .no{background:#fff;color:#1B3478}.ssa-cz .ok{background:#1B3478;color:#fff}'
      +'@media(min-width:900px){.ssa-cz{bottom:20px;left:auto;right:20px;margin:0}}';
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var box=document.createElement('div');box.className='ssa-cz';box.setAttribute('role','dialog');
    box.setAttribute('aria-label',en?'Cookie preferences':'Çerez tercihi');
    var p=document.createElement('p');
    p.textContent=en?'We use a Meta advertising cookie to measure which ads bring visitors here. It is only switched on if you accept.'
      :'Reklamlarımızın işe yarayıp yaramadığını ölçmek için Meta reklam çerezi kullanıyoruz. Yalnızca kabul ederseniz açılır.';
    var row=document.createElement('div');
    var no=document.createElement('button');no.type='button';no.className='no';no.textContent=en?'Decline':'Reddet';
    var ok=document.createElement('button');ok.type='button';ok.className='ok';ok.textContent=en?'Accept':'Kabul et';
    no.onclick=function(){set('hayir');box.remove()};
    ok.onclick=function(){set('evet');box.remove();loadPixel()};
    row.appendChild(no);row.appendChild(ok);box.appendChild(p);box.appendChild(row);document.body.appendChild(box);
  }

  function start(){var c=get();if(c==='evet')loadPixel();else if(c!=='hayir')banner()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
