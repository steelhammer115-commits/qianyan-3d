/* Visitor statistics (Google Analytics 4), loaded only after the visitor agrees.
   Sends anonymous events only: no names, phone numbers or message text. */
(function(){
  var ID='G-YCR763ZR04',KEY='qy-stats',on=false,off=false,q=[];
  var mem={get:function(){try{return localStorage.getItem(KEY)}catch(e){return null}},set:function(v){try{localStorage.setItem(KEY,v)}catch(e){}}};
  var en=function(){return document.documentElement.lang==='en'};
  var T=function(z,x){return en()?x:z};
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}
  function ev(n,p){if(off)return;if(on)gtag('event',n,p||{});else q.push([n,p])}
  function start(){
    if(on)return;on=true;off=false;window['ga-disable-'+ID]=false;
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
    q.forEach(function(a){gtag('event',a[0],a[1]||{})});q=[];
  }
  function stop(){
    window['ga-disable-'+ID]=true;on=false;off=true;q=[];
    try{document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_ga/.test(n))document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain='+location.hostname})}catch(e){}
  }

  var css=document.createElement('style');
  css.textContent='#ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:6;max-width:720px;margin:0 auto;background:#131517;color:#f1ede6;border:1px solid #b5985a;padding:16px 18px;display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center;font-size:15px;line-height:1.55}#ck p{flex:1 1 260px;margin:0}#ck div{display:flex;gap:10px;flex-wrap:wrap}#ck button{min-height:44px;padding:8px 18px;border:1px solid #b5985a;background:none;color:inherit;font:inherit;cursor:pointer;border-radius:2px}#ck button.y{background:#d0b06c;color:#1d1a16}#ck a{color:#d0b06c}@media(max-width:599px){#ck{bottom:calc(68px + env(safe-area-inset-bottom,0px))}}#pv{color:inherit;background:none;border:0;padding:11px 0;font:inherit;text-decoration:underline;cursor:pointer}#dv p{margin:0 0 12px;line-height:1.7;overflow-wrap:anywhere}#dv a{color:var(--blue,#8a6d2f)}';
  document.head.appendChild(css);

  var bar,dlg,link;
  function text(){
    if(bar){bar.querySelector('p').innerHTML=T('我們想用 Google Analytics 統計有多少人來訪、看了什麼產品，會用到 cookie。不收集你的姓名、電話或訊息內容。','We would like to use Google Analytics to count visits and see which products people view. It uses cookies. We never collect your name, phone number or messages.')+' <a href="#" data-pv>'+T('了解更多','Learn more')+'</a>';
      bar.querySelector('.y').textContent=T('同意','Accept');bar.querySelector('.n').textContent=T('不同意','Decline')}
    if(link)link.textContent=T('私隱與 cookie','Privacy & cookies');
    if(dlg){var s=mem.get();
      dlg.querySelector('h2').textContent=T('私隱與 cookie','Privacy & cookies');
      dlg.querySelector('[data-x]').textContent=T('關閉','Close');
      dlg.querySelector('.b').innerHTML=T(
        '<p>這個網站在你同意後，會使用 Google Analytics（由 Google 提供）統計訪客人數、來源地區、使用的裝置，以及看了哪些產品、按了哪些按鈕。這會在你的瀏覽器儲存 cookie。</p><p>我們不會把你的姓名、電話、電郵或你寫的訊息內容傳給 Google Analytics，也不會用這些資料投放個人化廣告。</p><p>你經 WhatsApp 或 Instagram 聯絡我們時，訊息由該平台按它自己的私隱政策處理。</p><p>Google 如何使用這些資料：<a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a></p><p>你隨時可以在這裡改變選擇。目前：<b>',
        '<p>If you agree, this site uses Google Analytics (provided by Google) to count visitors, their region and device, and which products they view and buttons they press. This stores cookies in your browser.</p><p>We never send your name, phone number, email or the text of your messages to Google Analytics, and we do not use this data for personalised advertising.</p><p>When you contact us on WhatsApp or Instagram, your message is handled by that platform under its own privacy policy.</p><p>If you sign in with Google, we keep your name, email, saved cart and the order forms you send, in Google Firebase, so you can come back to them. Every order form you create is also emailed to the studio. You can delete your saved cart and details in the account panel, and ask us to delete your order forms.</p><p>How Google uses this data: <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a></p><p>You can change your choice here at any time. Current choice: <b>')
        +(s==='yes'?T('已同意','accepted'):s==='no'?T('不同意','declined'):T('未選擇','not chosen'))+'</b></p>';
      dlg.querySelector('.y').textContent=T('同意統計','Allow statistics');dlg.querySelector('.n').textContent=T('不同意統計','Do not allow')}
  }
  function choose(v){mem.set(v);if(v==='yes')start();else stop();if(bar){bar.remove();bar=null}text()}
  function banner(){
    bar=document.createElement('div');bar.id='ck';bar.setAttribute('role','region');bar.setAttribute('aria-label','Cookies');
    bar.innerHTML='<p></p><div><button type="button" class="n"></button><button type="button" class="y"></button></div>';
    document.body.appendChild(bar);
    bar.querySelector('.y').onclick=function(){choose('yes')};bar.querySelector('.n').onclick=function(){choose('no')};
  }
  function policy(){
    if(!dlg){dlg=document.createElement('dialog');dlg.id='dv';
      dlg.innerHTML='<div class="dh"><h2></h2><button class="small" data-x type="button"></button></div><div class="b"></div><div class="row"><button type="button" class="n"></button><button type="button" class="main y"></button></div>';
      document.body.appendChild(dlg);
      dlg.querySelector('[data-x]').onclick=function(){dlg.close()};
      dlg.querySelector('.y').onclick=function(){choose('yes');dlg.close()};dlg.querySelector('.n').onclick=function(){choose('no');dlg.close()}}
    text();dlg.showModal();
  }
  function init(){
    var f=document.querySelector('footer .f>div');
    if(f){f.appendChild(document.createElement('br'));link=document.createElement('button');link.type='button';link.id='pv';link.onclick=policy;f.appendChild(link)}
    var s=mem.get();if(s==='yes')start();else if(s==='no')off=true;else banner();
    text();
    new MutationObserver(text).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

    /* which products are seen */
    var seen={},list=document.getElementById('list');
    var name=function(a){var h=a&&a.querySelector('h3');return h?h.textContent.trim().slice(0,90):''};
    if(list&&'IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){var a=e.target,id=a.dataset.id;if(e.isIntersecting&&id&&!seen[id]){seen[id]=1;ev('view_item',{item_id:id,item_name:name(a)})}})},{threshold:.6});
      var watch=function(){[].forEach.call(list.querySelectorAll('.item'),function(a){io.observe(a)})};
      watch();new MutationObserver(watch).observe(list,{childList:true});
    }
    document.addEventListener('click',function(e){
      var t=e.target;if(!t.closest)return;
      if(t.closest('[data-pv]')){e.preventDefault();return policy()}
      var b=t.closest('#list [data-do]');
      if(b){var a=b.closest('.item'),k=b.dataset.do,p={item_id:a.dataset.id,item_name:name(a)};
        if(k==='buy')ev('add_to_cart',p);if(k==='pic')ev('view_item_photo',p);return}
      var v=t.closest('#list .item a');if(v)return ev('product_video_click',{item_name:name(v.closest('.item'))});
      var pk=t.closest('[data-pick]');if(pk)return ev('select_printer',{printer:['','A1 Combo','A2L','P1S'][+pk.dataset.pick]||pk.dataset.pick});
      if(t.id==='order')return ev('begin_checkout');
      if(t.closest('#wa'))return ev('contact_send',{method:'whatsapp'});
      if(t.closest('#go'))return ev('contact_send',{method:'instagram'});
      if(t.closest('[data-cart]'))return ev('view_cart');
      if(t.closest('#lang'))return ev('switch_language');
      var rs=t.closest('[data-add]');if(rs)return ev('add_to_cart',{item_id:rs.dataset.add,item_name:(rs.closest('article').querySelector('h3')||{}).textContent||'',preorder:true});
      var l=t.closest('a[href]');if(l){var h=l.href;
        if(/wa\.me/.test(h))return ev('contact_click',{method:'whatsapp'});
        if(/^tel:/.test(h))return ev('contact_click',{method:'phone'});
        if(/instagram\.com|ig\.me/.test(h))return ev('social_click',{network:'instagram'});
        if(/youtube\.com|youtu\.be/.test(h))return ev('social_click',{network:'youtube'});
        if(/bambulab/.test(h))return ev('printer_spec_click')}
    },true);
    document.addEventListener('qy-order',function(e){var d=e.detail||{};ev('order_sent',{method:d.how,item_count:(d.items||[]).length,preorder:(d.items||[]).some(function(x){return x.pre})})});
    var qf=document.getElementById('qf');
    if(qf)qf.addEventListener('submit',function(){var g=function(i){var x=document.getElementById(i);return x?x.value:''};ev('generate_lead',{service:g('qs'),material:g('qm'),printer:g('qp')})},true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
