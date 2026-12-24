/* Customer accounts for the public site: Google sign-in, a cart that follows the account,
   a record of sent order forms, and an email to the studio for each order form.
   Firebase is loaded only when someone signs in (or was signed in before). */
const CFG={apiKey:'AIzaSyAXbsz7Gi0G3u62dDxZyLP4ZIX1A72xGO4',authDomain:'qianyan-3d.firebaseapp.com',projectId:'qianyan-3d',appId:'1:516212396000:web:e90745eb77aa0888b82585'};
const HOOK='https://script.google.com/macros/s/AKfycbynSN82Ap78aWNUyfmq_8hgLWUUSZwDOB_K9aC-kDrrGKHNL6nzh4WIop0vbYm8DIOh/exec';
const OWNER='steelhammer115@gmail.com';
const B='https://www.gstatic.com/firebasejs/10.12.2/';
const $=i=>document.getElementById(i),QY=window.QY;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const flag={get(){try{return localStorage.getItem('qy-acct')}catch{return null}},set(v){try{v?localStorage.setItem('qy-acct','1'):localStorage.removeItem('qy-acct')}catch{}}};
let fb=null,user=null,timer=null,busy=false;

async function load(){
  if(fb)return fb;
  const [a,au,fs]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]);
  const app=a.initializeApp(CFG);
  fb={au,fs,auth:au.getAuth(app),db:fs.getFirestore(app)};
  au.onAuthStateChanged(fb.auth,onUser);
  return fb;
}
const say=s=>{const m=$('dam');if(m)m.textContent=s};
const CID='516212396000-g4jruemqgf3hfbmd114l93fncjbkagnu.apps.googleusercontent.com',BACK='https://steelhammer115-commits.github.io/qianyan-3d/';
const ss={get(k){try{return sessionStorage.getItem(k)}catch{return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch{}},del(k){try{sessionStorage.removeItem(k)}catch{}}};
function signIn(){
  if(busy)return;busy=true;paint();
  const n=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
  ss.set('qy-nonce',n);ss.set('qy-back',$('do')&&$('do').open?'order':'');
  location.assign('https://accounts.google.com/o/oauth2/v2/auth?client_id='+CID+'&redirect_uri='+encodeURIComponent(BACK)+'&response_type=id_token&scope=openid%20email%20profile&prompt=select_account&nonce='+n+'&state='+n);
}
async function back(){
  const q=new URLSearchParams(window.__qyAuth||'');window.__qyAuth='';
  const t=q.get('id_token'),n=ss.get('qy-nonce'),where=ss.get('qy-back');ss.del('qy-nonce');ss.del('qy-back');
  if(!t)return;
  const fail=m=>{busy=false;paint();panel();$('da').showModal();say(m)};
  let claim={};try{claim=JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))}catch{}
  if(!n||q.get('state')!==n||claim.nonce!==n)return fail('Sign-in did not work. Please try again.');
  busy=true;paint();
  try{const f=await load();await f.au.signInWithCredential(f.auth,f.au.GoogleAuthProvider.credential(t));busy=false;paint();if(where==='order')$('cartBtn').click()}
  catch(e){fail('Sign-in did not work. Please try again.')}
}
const key=c=>c.id+'|'+(c.o||'');
async function onUser(u){
  user=u;flag.set(!!u);QY.user=u?{name:u.displayName||'',email:u.email||''}:null;QY.onCart=null;paint();
  if(!u)return;
  try{
    const s=await fb.fs.getDoc(fb.fs.doc(fb.db,'users',u.uid)),d=s.exists()?s.data():{},m=new Map();
    for(const c of [...(d.cart||[]),...QY.getCart()]){const k=key(c),x=m.get(k);m.set(k,x?{...x,n:Math.max(x.n,c.n)}:{id:c.id,o:c.o||'',n:c.n,s:c.s!==false})}
    QY.profile={contact:d.contact||'',region:d.region||''};
    QY.onCart=()=>{clearTimeout(timer);timer=setTimeout(save,900)};
    QY.setCart([...m.values()]);
  }catch(e){QY.onCart=()=>{clearTimeout(timer);timer=setTimeout(save,900)}}
  if($('da').open)panel();
}
async function save(extra){
  if(!user||!fb)return;
  try{await fb.fs.setDoc(fb.fs.doc(fb.db,'users',user.uid),{name:user.displayName||'',email:user.email||'',cart:QY.getCart().slice(0,60).map(c=>({id:c.id,o:c.o||'',n:c.n,s:c.s!==false})),updated:fb.fs.serverTimestamp(),...(extra||{})},{merge:true})}catch(e){}
}
function paint(){
  const n=user?(user.displayName||'Account').split(' ')[0]:'';
  $('acct').textContent=busy?'Signing in…':user?n:'Sign in';
  const h=$('acct2');if(h){h.hidden=!!user;$('acct2n').textContent=user?'Signed in as '+(user.email||n)+'.':'Sign in to fill this in and keep your cart on every device.'}
}
async function panel(){
  const b=$('dab');say('');
  if(!user){b.innerHTML='<p>Sign in with your Google account and this website remembers you: your cart follows you to any device, and you can see the order forms you have sent.</p><p class="note">We keep your name, email, cart and order forms. We never see your Google password.</p><button class="main" type="button" id="dai">Sign in with Google</button>';$('dai').onclick=signIn;return}
  const boss=user.email===OWNER&&user.emailVerified;
  b.innerHTML='<p>Signed in as <b>'+esc(user.displayName||'')+'</b><br><span style="color:var(--dim)">'+esc(user.email||'')+'</span></p><h3 style="margin:18px 0 6px">'+(boss?'All order forms':'Your order forms')+'</h3><div id="dao"><p class="note">Loading…</p></div><div class="row" style="margin-top:18px"><button type="button" id="dax">Sign out</button><button type="button" class="small" id="dad">Delete my saved cart and details</button></div>';
  $('dax').onclick=async()=>{await fb.au.signOut(fb.auth);$('da').close()};
  $('dad').onclick=async()=>{try{QY.onCart=null;await fb.fs.deleteDoc(fb.fs.doc(fb.db,'users',user.uid));say('Deleted. To remove order forms you sent, message us and we will delete them.')}catch(e){say('Could not delete. Please try again.')}};
  try{
    const {collection,query,where,limit,getDocs}=fb.fs,c=collection(fb.db,'orders');
    const s=await getDocs(boss?query(c,limit(200)):query(c,where('uid','==',user.uid),limit(50)));
    const a=s.docs.map(d=>d.data()).sort((x,y)=>String(y.date).localeCompare(String(x.date)));
    $('dao').innerHTML=a.length?a.map(o=>'<details class="ord"><summary><b>'+esc(o.no)+'</b> <span>'+esc(String(o.date||'').slice(0,10))+(boss?' · '+esc(o.name||''):'')+' · '+(o.items||[]).reduce((n,x)=>n+(x.qty||0),0)+' item(s)</span></summary><pre>'+esc(o.text||'')+'</pre></details>').join(''):'<p class="note">'+(boss?'No order forms yet.':'No order forms yet. They appear here after you send one while signed in.')+'</p>';
  }catch(e){$('dao').innerHTML='<p class="note">Could not load order forms.</p>'}
}
function ui(){
  const st=document.createElement('style');
  st.textContent='#acct{border-color:#f1ede688;color:inherit}.ord{border-top:1px solid var(--line)}.ord summary{cursor:pointer;padding:12px 0;min-height:44px}.ord summary span{color:var(--dim);font-size:15px}.ord pre{white-space:pre-wrap;font:14px/1.5 inherit;background:var(--soft);padding:12px;margin:0 0 12px;overflow-wrap:anywhere}#dab p{margin-bottom:12px}.sig{border:1px solid var(--line);padding:12px 14px;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;justify-content:space-between}.sig span{font-size:15px;color:var(--dim);flex:1 1 200px}';
  document.head.appendChild(st);
  const a=document.createElement('button');a.type='button';a.className='small';a.id='acct';a.textContent='Sign in';
  $('cartBtn').before(a);
  const d=document.createElement('dialog');d.id='da';d.setAttribute('aria-labelledby','dat');
  d.innerHTML='<div class="dh"><h2 id="dat">Your account</h2><button class="small" type="button" id="dac">Close</button></div><div id="dab"></div><p class="msg" id="dam" role="status"></p>';
  document.body.appendChild(d);$('dac').onclick=()=>d.close();
  a.onclick=()=>{panel();d.showModal()};
  const f=$('of');
  if(f){const s=document.createElement('div');s.className='sig';s.innerHTML='<span id="acct2n"></span><button type="button" class="small" id="acct2">Sign in with Google</button>';f.prepend(s);$('acct2').onclick=signIn}
  $('do')&&new MutationObserver(()=>{if($('do').open&&user&&QY.profile){if(!$('oc').value&&QY.profile.contact)$('oc').value=QY.profile.contact;if(!$('or').value)$('or').value=QY.profile.region||''}}).observe($('do'),{attributes:true,attributeFilter:['open']});
  paint();
}
document.addEventListener('qy-order',e=>{
  const o=e.detail||{},body={no:o.no,date:o.date,items:o.items,subtotal:o.subtotal,currency:o.currency,name:o.name,contact:o.contact,region:o.region,address:o.address,notes:o.notes,text:o.text,how:o.how};
  if(user&&fb){fb.fs.addDoc(fb.fs.collection(fb.db,'orders'),{...body,uid:user.uid,email:user.email||'',created:fb.fs.serverTimestamp()}).catch(()=>{});QY.profile={contact:o.contact||'',region:o.region||''};save({contact:String(o.contact||'').slice(0,120),region:String(o.region||'').slice(0,80)})}
  if(HOOK)fetch(HOOK,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...body,email:user&&user.email||''})}).catch(()=>{});
});
if(QY&&$('cartBtn')){ui();if(window.__qyAuth)back();else if(flag.get())load().catch(()=>{})}
addEventListener('pageshow',e=>{if(e.persisted){busy=false;paint()}});
