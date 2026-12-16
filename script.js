document.documentElement.classList.add('js');
if(/tiiny\.site$/.test(location.hostname)){var st=document.createElement('style');st.textContent='.bot{bottom:64px}.slide{padding-bottom:160px}';document.head.appendChild(st)}

// ===== البيانات =====
const LS='ghala_5g_v2', IMG='ghala_5g_img_';
const SAMPLE=['ابتسام عسيري','اسماء عسيري','أسيل فيصل','الما عسيري','الما الشهري','الين المنتشري','الين ابو عجمة','ايلان خالد','جوان صالح','داليا الشهري','ديالا حجازي','دينا الاسمري','راما القحطاني','رسيل أحمد','رغد القحطاني','رفيف ياسر','ريناد محمد','سلسبيل خالد','شريفة عبدالرحيم','شيخة إبراهيم','لمى محمد','ليان محمد','لينا الشهراني','منيرة عسيري','ميادة محمد'];

const QDEF=[
 {type:'mcq',q:'ما المقصود بالجيل الرابع 4G؟',opts:['اختصار لتقنية الاتصالات من الجيل الرابع، وهي أساس اتصالات النطاق العريض المتنقل','شبكة سلكية لربط أجهزة الحاسب','نظام تشغيل للهواتف الذكية','تقنية للاتصال بالأقمار الصناعية فقط'],a:0},
 {type:'mcq',q:'ما المقصود بالجيل الخامس 5G؟',opts:['التطور التالي لتقنية شبكة الهاتف المحمول، ويَعِد بزيادة عرض النطاق الترددي','نوع جديد من الشواحن السريعة','شبكة Wi-Fi منزلية','الإصدار الخامس من نظام أندرويد'],a:0},
 {type:'mcq',q:'أيهما أسرع في نقل البيانات؟',opts:['4G','5G','كلاهما بنفس السرعة','3G'],a:1},
 {type:'mcq',q:'كم تصل سرعة البيانات في معيار 4G المذكور بالكتاب؟',opts:['حتى 1 ميجابت في الثانية','حتى 20 جيجابت في الثانية','حتى 100 ميجابت في الثانية','حتى 100 جيجابت في الثانية'],a:2},
 {type:'mcq',q:'كم تصل السرعة القصوى للجيل الخامس 5G؟',opts:['1 جيجابت في الثانية','20 جيجابت في الثانية','100 ميجابت في الثانية','500 ميجابت في الثانية'],a:1},
 {type:'mcq',q:'ما المقصود بزمن الوصول؟',opts:['الوقت الذي تستغرقه البيانات للانتقال عبر الشبكة والرد','مدة شحن بطارية الجوال','عدد الأبراج في المدينة','حجم الملف المرسل'],a:0},
 {type:'mcq',q:'أي الاستخدامات التالية يحتاج زمن وصول منخفضاً جداً؟',opts:['قراءة كتاب إلكتروني','الجراحة عن بُعد','إرسال بريد إلكتروني','تحميل صورة'],a:1},
 {type:'mcq',q:'من الجهة التي تحدد معيار 4G في سرعات البيانات؟',opts:['الاتحاد الدولي للاتصالات (ITU)','منظمة الصحة العالمية','شركة سامسونج','وكالة ناسا'],a:0},
 {type:'mcq',q:'أيٌّ مما يلي ليس من مزايا 5G؟',opts:['زمن وصول أقل','ازدحام أقل','استهلاك أعلى للطاقة','زيادة عرض النطاق الترددي'],a:2},
 {type:'mcq',q:'في أي المجالات أحدث 4G و5G تحولاً بحسب الكتاب؟',opts:['الترفيه والأعمال والطب','الزراعة فقط','الطبخ','الرياضة فقط'],a:0},
 {type:'mcq',q:'ما وحدة قياس سرعة نقل البيانات؟',opts:['ميجابت في الثانية','كيلوغرام','ميلي أمبير','بكسل'],a:0},
 {type:'tf',q:'صح أو خطأ: الجيل الخامس يتميز بزمن وصول أقل من الجيل الرابع.',opts:['صح','خطأ'],a:0},
 {type:'tf',q:'صح أو خطأ: الجيل الرابع أحدث من الجيل الخامس.',opts:['صح','خطأ'],a:1},
 {type:'tf',q:'صح أو خطأ: يستطيع 5G ربط عدد أجهزة أكبر بكثير من 4G.',opts:['صح','خطأ'],a:0},
 {type:'tf',q:'صح أو خطأ: السيارات ذاتية القيادة من استخدامات الجيل الخامس.',opts:['صح','خطأ'],a:0},
 {type:'tf',q:'صح أو خطأ: الجيل الرابع لا يسمح بمشاهدة الفيديو على الجوال.',opts:['صح','خطأ'],a:1},
 {type:'tf',q:'صح أو خطأ: من مزايا 5G استهلاك أقل للطاقة.',opts:['صح','خطأ'],a:0},
 {type:'tf',q:'صح أو خطأ: شبكة 5G تعاني ازدحاماً أكبر من 4G.',opts:['صح','خطأ'],a:1},
 {type:'tf',q:'صح أو خطأ: يُعد 4G أساس اتصالات النطاق العريض المتنقل.',opts:['صح','خطأ'],a:0},
 {type:'open',q:'اذكري ميزتين من مميزات 5G.',a:'زيادة عرض النطاق الترددي (حتى 20 جيجابت/ث)، زمن وصول أقل، ازدحام أقل، استهلاك أقل للطاقة.'},
 {type:'open',q:'اذكري استخدامين للجيل الخامس في المدن الذكية.',a:'إشارات مرور ذكية، إنارة وعدادات ذكية، مراقبة جودة الهواء، كاميرات وأمن ذكي.'},
 {type:'open',q:'ما المقصود بالأجهزة المتصلة (إنترنت الأشياء)؟',a:'أجهزة يومية متصلة بالإنترنت تتبادل البيانات تلقائياً مثل الساعات والأجهزة المنزلية الذكية.'},
 {type:'open',q:'اذكري استخداماً واحداً للجيل الرابع.',a:'بث الفيديو عالي الدقة، مكالمات الفيديو، الألعاب عبر الإنترنت، الخرائط والتطبيقات.'},
 {type:'open',q:'كيف يساعد الجيل الخامس في المجال الطبي؟',a:'متابعة المرضى عن بُعد عبر الأجهزة الطبية القابلة للارتداء التي ترسل المؤشرات الحيوية إلى المختصين.'}
].map((q,i)=>({id:'d'+i,...q}));

function fresh(){return{students:SAMPLE.map((n,i)=>({id:'s'+i,name:n})),absent:[],results:[],questions:QDEF.map(q=>({...q})),usedQ:[],timerOn:false,timerSec:30,sound:true,sample:false}}

let S;
try{S=JSON.parse(localStorage.getItem(LS))}catch(e){}
if(!S||!Array.isArray(S.students))S=fresh();

function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const remaining=()=>S.students.filter(s=>!S.absent.includes(s.id)&&!S.results.some(r=>r.id===s.id));

// ===== الصوت =====
let AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,d=.12,type='sine',v=.15,when=0){if(!S.sound)return;const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+when;o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}
const SFX={
 tick:()=>tone(1500,.035,'triangle',.07),
 reveal:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.25,'sine',.14,i*.09)),
 ok:()=>[659,784,988,1319].forEach((f,i)=>tone(f,.3,'triangle',.14,i*.08)),
 bad:()=>{tone(392,.3,'sine',.13);tone(330,.45,'sine',.13,.2)},
 buzz:()=>tone(180,.5,'sawtooth',.08),
 click:()=>tone(900,.05,'sine',.06)
};

// ===== الشرائح =====
const deck=$('#deck'), slides=$$('.slide');
let cur=0;

$('#dots').innerHTML=slides.map((_,i)=>`<b data-i="${i}"></b>`).join('');
$('#menuG').innerHTML=slides.map((s,i)=>`<button data-i="${i}"><small>${i+1}</small>${esc(s.dataset.title)}</button>`).join('');

function go(i){
 i=Math.max(0,Math.min(slides.length-1,i));
 slides[i].scrollIntoView({behavior:'smooth',inline:'start',block:'nearest'});
}

function setCur(i){
 cur=i;
 slides.forEach((s,j)=>s.classList.toggle('active',j===i));
 $('#prog').style.width=((i+1)/slides.length*100)+'%';
 $('#cnt').textContent=`${i+1} / ${slides.length}`;
 $$('#dots b').forEach((b,j)=>b.classList.toggle('on',j===i));
 $$('#menuG button').forEach((b,j)=>b.classList.toggle('on',j===i));
 $('#prev').disabled=i===0;
 $('#next').disabled=i===slides.length-1;
 countUp(slides[i]);
 if(slides[i].dataset.title==='الإحصائيات والشكر')renderStats();
 if(slides[i].id==='wheelSlide')drawWheel();
}

const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(e.isIntersecting)setCur(slides.indexOf(e.target))
}),{root:deck,threshold:.6});

slides.forEach(s=>io.observe(s));

$('#prev').onclick=()=>go(cur-1);
$('#next').onclick=()=>go(cur+1);

$('#dots').onclick=e=>{
 if(e.target.dataset.i)go(+e.target.dataset.i);
};

$('#menuG').onclick=e=>{
 const b=e.target.closest('button');
 if(b){closeOv('#menuOv');go(+b.dataset.i)}
};

$$('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));

document.addEventListener('keydown',e=>{
 if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||$('#qOv').classList.contains('show'))return;
 if(e.key==='ArrowLeft'||e.key==='PageDown'){e.preventDefault();go(cur+1)}
 if(e.key==='ArrowRight'||e.key==='PageUp'){e.preventDefault();go(cur-1)}
});

function openOv(s){$(s).classList.add('show')}
function closeOv(s){$(s).classList.remove('show')}

$('#bMenu').onclick=()=>openOv('#menuOv');
$('#menuOv').onclick=e=>{
 if(e.target.id==='menuOv'||e.target.closest('[data-close]'))closeOv('#menuOv');
};

$('#bFull').onclick=async()=>{
 try{
  if(!document.fullscreenElement)await document.documentElement.requestFullscreen();
  else await document.exitFullscreen();
 }catch(e){}
};

document.addEventListener('fullscreenchange',()=>{
 $('#bFull i').className=document.fullscreenElement?'fa-solid fa-compress':'fa-solid fa-expand';
});

function soundIcon(){
 $('#bSound i').className=S.sound?'fa-solid fa-volume-high':'fa-solid fa-volume-xmark';
}

$('#bSound').onclick=()=>{
 S.sound=!S.sound;
 save();
 soundIcon();
 ac();
 SFX.click();
};

soundIcon();

// ===== عدّاد الأرقام =====
function countUp(sl){
 sl.querySelectorAll('[data-count]').forEach(el=>{
  const t=+el.dataset.count,st=performance.now();
  (function f(n){
   const p=Math.min(1,(n-st)/1300);
   el.textContent=Math.round(t*(1-Math.pow(1-p,3)));
   if(p<1)requestAnimationFrame(f);
  })(st);
 });
}

// ===== الصور =====
function fileToData(file){
 return new Promise((res,rej)=>{
  const img=new Image(),u=URL.createObjectURL(file);
  img.onload=()=>{
   const sc=Math.min(1,1400/Math.max(img.width,img.height)),c=document.createElement('canvas');
   c.width=img.width*sc;
   c.height=img.height*sc;
   c.getContext('2d').drawImage(img,0,0,c.width,c.height);
   URL.revokeObjectURL(u);
   res(c.toDataURL('image/jpeg',.82));
  };
  img.onerror=rej;
  img.src=u;
 });
}

function setImg(fig,data){
 fig.querySelector('img')?.remove();
 if(data){
  const im=document.createElement('img');
  im.src=data;
  im.alt='';
  fig.prepend(im);
  fig.classList.add('has');
 }else fig.classList.remove('has');
}

// ===== الاستخدامات =====
$$('.use').forEach(u=>u.onclick=()=>{
 u.classList.toggle('flip');
 SFX.click();
});

// ===== العجلة =====
const cv=$('#wheel'),cx=cv.getContext('2d');
let rot=0,spinning=false;
const COLS=['#5b21b6','#4a1a94','#6527c2','#521da6'];

function sizeCv(){
 const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;
 if(!r.width)return false;
 cv.width=r.width*d;
 cv.height=r.width*d;
 return true;
}

function drawWheel(){
 if(!sizeCv())return;
 const L=remaining(),W=cv.width,R=W/2,c=cx;
 c.clearRect(0,0,W,W);
 c.save();
 c.translate(R,R);

 c.beginPath();
 c.arc(0,0,R-2,0,Math.PI*2);
 c.fillStyle='#2e1065';
 c.fill();
 c.strokeStyle='#a78bfa';
 c.lineWidth=3*(devicePixelRatio||1);
 c.stroke();

 if(!L.length){
  c.beginPath();
  c.arc(0,0,R-12,0,Math.PI*2);
  c.fillStyle='#2e1065';
  c.fill();
  c.restore();
  return;
 }

 const n=L.length,seg=Math.PI*2/n,rr=R-12;

 for(let i=0;i<n;i++){
  const a0=rot+i*seg;
  c.beginPath();
  c.moveTo(0,0);
  c.arc(0,0,rr,a0,a0+seg);
  c.closePath();

  let col=COLS[i%COLS.length];
  if(n%COLS.length===1&&i===n-1&&n>1)col=COLS[2];

  c.fillStyle=col;
  c.fill();
  c.strokeStyle='rgba(167,139,250,.45)';
  c.lineWidth=2*(devicePixelRatio||1);
  c.stroke();

  c.save();
  c.rotate(a0+seg/2);
  c.fillStyle='#fff';
  const fs=Math.max(11,Math.min(rr*.11,rr*seg*.42));
  c.font=`800 ${fs}px Tajawal, sans-serif`;
  c.textAlign='right';
  c.textBaseline='middle';

  let t=L[i].name;
  if(t.length>14)t=t.slice(0,13)+'…';

  c.fillText(t,rr-16*(devicePixelRatio||1),0);
  c.restore();
 }

 for(let i=0;i<n;i++){
  const a=rot+i*seg;
  c.beginPath();
  c.arc(Math.cos(a)*(rr-4),Math.sin(a)*(rr-4),3*(devicePixelRatio||1),0,7);
  c.fillStyle='#c4b5fd';
  c.fill();
 }

 c.restore();
}

new ResizeObserver(()=>{
 if(!spinning)drawWheel();
}).observe(cv);

document.fonts&&document.fonts.ready.then(drawWheel);

$('#spin').onclick=()=>{
 if(spinning)return;

 const L=remaining();
 ac();

 if(!L.length){
  $('#wMsg').textContent='انتهت الأسماء';
  go(9);
  return;
 }

 spinning=true;
 $('#spin').disabled=true;
 $('#wMsg').textContent='...';

 const n=L.length,seg=Math.PI*2/n,pick=Math.floor(Math.random()*n),P=Math.PI*1.5;
 let target=P-(pick+.5)*seg+(Math.random()-.5)*seg*.6;
 const TAU=Math.PI*2;
 let diff=((target-rot)%TAU+TAU)%TAU;
 const end=rot+diff+TAU*(6+Math.floor(Math.random()*3));
 const start=rot,dur=5200+Math.random()*1200,t0=performance.now();
 let lastSeg=null;

 (function f(now){
  const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,4);
  rot=start+(end-start)*e;
  drawWheel();

  const s=Math.floor((((P-rot)%TAU+TAU)%TAU)/seg);
  if(s!==lastSeg){
   if(lastSeg!==null)SFX.tick();
   lastSeg=s;
  }

  if(p<1)requestAnimationFrame(f);
  else{
   rot=rot%TAU;
   spinning=false;
   $('#spin').disabled=false;
   openStudent(L[pick]);
  }
 })(t0);
};

// ===== نافذة الطالبة =====
const GOOD=['صح، أحسنت','إجابة ممتازة','برافو','صح، شاطر','ما شاء الله، إجابة صحيحة'];
const NICE=['قريبة، بس الإجابة غير','ما عليه، شكراً على المشاركة','مو مشكلة، المرة الجاية','حلوة المحاولة'];

let curSt=null,curQ=null,tmr=null,revealed=false;

const TYPE={
 mcq:'اختيار من متعدد',
 tf:'صح أو خطأ',
 open:'سؤال مباشر'
};

function pickQ(){
 let pool=S.questions.filter(q=>!S.usedQ.includes(q.id));
 if(!pool.length){
  S.usedQ=[];
  pool=S.questions.slice();
 }
 if(!pool.length)return null;
 const q=pool[Math.floor(Math.random()*pool.length)];
 S.usedQ.push(q.id);
 save();
 return q;
}

function openStudent(st){
 curSt=st;
 revealed=false;
 $('#mLbl').textContent='الطالبة المختارة';

 const nm=$('#mName');
 nm.className='mname';
 nm.textContent=st.name;

 void nm.offsetWidth;
 $('#mPhrase').textContent='';
 $('#qArea').innerHTML='';
 $('#mAct').innerHTML='';

 openOv('#qOv');
 SFX.reveal();
 $('#wMsg').textContent=`تم اختيار: ${st.name}`;

 setTimeout(()=>showQ(pickQ()),900);
}

function showQ(q){
 stopTimer();
 curQ=q;
 revealed=false;

 if(!q){
  $('#qArea').innerHTML='<div class="qbox">لا توجد أسئلة في البنك — أضف أسئلة من لوحة التحكم.</div>';
  resultBtns();
  return;
 }

 const ansTxt=q.type==='open'?q.a:q.opts[q.a];

 $('#qArea').innerHTML=`
 <div class="qbox">
  <span class="qtype">${TYPE[q.type]}</span>
  <div class="qtext">${esc(q.q)}</div>
  ${q.type!=='open'?`<div class="opts">${q.opts.map((o,i)=>`<button data-i="${i}">${esc(o)}</button>`).join('')}</div>`:''}
  <div class="ans" id="ansBox"><i class="fa-solid fa-key"></i> الإجابة الصحيحة: ${esc(ansTxt)}</div>
 </div>`;

 $('#mAct').innerHTML=`
 <button class="btn ghost" id="revBtn"><i class="fa-solid fa-eye"></i> إظهار الإجابة</button>
 <button class="btn ghost" id="swapBtn"><i class="fa-solid fa-shuffle"></i> سؤال آخر</button>`;

 $('#revBtn').onclick=reveal;
 $('#swapBtn').onclick=()=>showQ(pickQ());

 $$('#qArea .opts button').forEach(b=>b.onclick=()=>{
  if(revealed)return;
  const i=+b.dataset.i;
  if(i!==q.a)b.classList.add('wrong');
  reveal();
 });

 startTimer();
}

function reveal(){
 if(revealed)return;
 revealed=true;
 stopTimer();
 SFX.click();

 if(curQ&&curQ.type!=='open')$$('#qArea .opts button')[curQ.a].classList.add('correct');

 $('#ansBox')?.classList.add('show');
 resultBtns();
}

function resultBtns(){
 $('#mAct').innerHTML=`
 <button class="rbtn ok" id="rOk"><i class="fa-solid fa-check"></i> إجابة صحيحة</button>
 <button class="rbtn bad" id="rBad"><i class="fa-solid fa-xmark"></i> إجابة خاطئة</button>`;

 $('#rOk').onclick=()=>record(true);
 $('#rBad').onclick=()=>record(false);
}

function record(ok){
 if(!curSt)return;

 stopTimer();

 S.results.push({
  id:curSt.id,
  name:curSt.name,
  ok,
  q:curQ?curQ.q:''
 });

 save();

 const nm=$('#mName');
 nm.className='mname '+(ok?'ok':'bad');
 void nm.offsetWidth;

 $('#mLbl').textContent=ok?'إجابة صحيحة':'إجابة خاطئة';

 const arr=ok?GOOD:NICE;
 $('#mPhrase').textContent=arr[Math.floor(Math.random()*arr.length)];
 $('#qArea').innerHTML='';

 const fl=$('#flash');
 fl.className='flash';
 void fl.offsetWidth;
 fl.className='flash '+(ok?'ok':'bad');

 ok?(SFX.ok(),confetti()):SFX.bad();

 if(!ok){
  const m=$('#modal');
  m.style.animation='shake .12s 4';
  setTimeout(()=>m.style.animation='',600);
 }

 const left=remaining().length;

 $('#mAct').innerHTML=left
  ?`<button class="btn" id="nxt"><i class="fa-solid fa-dharmachakra"></i> الطالبة التالية (${left})</button>`
  :`<button class="btn" id="fin"><i class="fa-solid fa-chart-pie"></i> انتهت الأسماء — عرض النتائج</button>`;

 if(left){
  $('#nxt').onclick=()=>{
   closeQ();
   setTimeout(()=>$('#spin').click(),350);
  };
 }else{
  $('#fin').onclick=()=>{
   closeQ();
   go(9);
  };
 }

 curSt=null;
 renderAll();
}

function closeQ(){
 stopTimer();
 closeOv('#qOv');
 curSt=null;
 drawWheel();
 if(remaining().length)$('#wMsg').textContent='اضغط «ابدأ» للطالبة التالية';
}

$('#mClose').onclick=closeQ;

function confetti(){
 const cs=['#22c55e','#a78bfa','#ede9fe','#facc15','#c4b5fd'];

 for(let i=0;i<70;i++){
  const d=document.createElement('i');
  d.className='conf';
  d.style.left=Math.random()*100+'vw';
  d.style.background=cs[i%cs.length];
  d.style.animationDuration=(1.6+Math.random()*1.6)+'s';
  d.style.animationDelay=Math.random()*.4+'s';
  document.body.appendChild(d);
  setTimeout(()=>d.remove(),3800);
 }
}

function startTimer(){
 const el=$('#timer');

 if(!S.timerOn){
  el.classList.remove('show');
  return;
 }

 let t=S.timerSec;
 const total=t;

 el.classList.add('show');
 el.classList.remove('low');

 const draw=()=>{
  const p=t/total*360;
  el.style.background=`conic-gradient(${t<=5?'#ef4444':'#a78bfa'} ${p}deg, rgba(196,181,253,.15) 0)`;
  el.innerHTML=`<span style="background:#2e1065;width:44px;height:44px;border-radius:50%;display:grid;place-items:center">${t}</span>`;
 };

 draw();

 tmr=setInterval(()=>{
  t--;
  draw();

  if(t<=5&&t>0){
   el.classList.add('low');
   SFX.tick();
  }

  if(t<=0){
   clearInterval(tmr);
   tmr=null;
   SFX.buzz();
   el.innerHTML='<span style="background:#7f1d1d;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:.7rem">انتهى</span>';
  }
 },1000);
}

function stopTimer(){
 if(tmr){
  clearInterval(tmr);
  tmr=null;
 }
 const el=$('#timer');
 el.classList.remove('low');
}

// ===== الغائبات السريع =====
function markAbsent(name){
 name=name.trim();
 if(!name)return;

 let st=S.students.find(s=>s.name===name);

 if(!st){
  st={id:uid(),name};
  S.students.push(st);
 }

 if(!S.absent.includes(st.id))S.absent.push(st.id);

 save();
 renderAll();
}

$('#absForm').onsubmit=e=>{
 e.preventDefault();
 markAbsent($('#absIn').value);
 $('#absIn').value='';
};

$('#absQuick').onclick=e=>{
 const id=e.target.dataset.id;
 if(id){
  S.absent=S.absent.filter(x=>x!==id);
  save();
  renderAll();
 }
};

// ===== الإحصائيات =====
function chipsOf(list){
 return list.map(r=>`<span class="${r.ok?'ok':'bad'}">${esc(r.name)}</span>`).join('');
}

function renderSide(){
 const ok=S.results.filter(r=>r.ok),bad=S.results.filter(r=>!r.ok);

 $('#kRem').textContent=remaining().length;
 $('#kOk').textContent=ok.length;
 $('#kBad').textContent=bad.length;
 $('#doneList').innerHTML=chipsOf(S.results);

 $('#nameList').innerHTML=S.students.map(s=>`<option value="${esc(s.name)}">`).join('');

 $('#absQuick').innerHTML=S.absent.map(id=>{
  const s=S.students.find(x=>x.id===id);
  return s?`<span data-id="${id}">${esc(s.name)}</span>`:'';
 }).join('');
}

function renderStats(){
 const ok=S.results.filter(r=>r.ok),bad=S.results.filter(r=>!r.ok);
 const tot=S.results.length,pct=tot?Math.round(ok.length/tot*100):0;

 $('#fTot').textContent=tot;
 $('#fOk').textContent=ok.length;
 $('#fBad').textContent=bad.length;
 $('#fPct').textContent=pct+'%';

 $('#donut').style.background=`conic-gradient(#22c55e ${pct*3.6}deg, ${tot?'#ef4444':'rgba(196,181,253,.2)'} 0)`;

 $('#fOkL').innerHTML=chipsOf(ok)||'<small style="color:var(--mut)">لا يوجد بعد</small>';
 $('#fBadL').innerHTML=chipsOf(bad)||'<small style="color:var(--mut)">لا يوجد بعد</small>';
}

// ===== لوحة التحكم =====
let tab='names';

$('#bPanel').onclick=()=>{
 $('#panel').classList.add('open');
 renderPanel();
};

$('#pClose').onclick=()=>$('#panel').classList.remove('open');

$('#pTabs').onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;

 tab=b.dataset.t;
 $$('#pTabs button').forEach(x=>x.classList.toggle('on',x===b));
 renderPanel();
};

function stTag(s){
 if(S.absent.includes(s.id))return'<span class="tag abs">غائبة</span>';

 const r=S.results.find(r=>r.id===s.id);
 return r?`<span class="tag ${r.ok?'ok':'bad'}">${r.ok?'صحيحة':'خاطئة'}</span>`:'';
}

function renderPanel(){
 const B=$('#pBody');

 if(tab==='names'){
  B.innerHTML=`
  ${S.sample?'<p class="hint" style="background:rgba(250,204,21,.12);padding:8px 10px;border-radius:10px">الأسماء الحالية تجريبية — احذفها وأضف أسماء الطالبات.</p>':''}
  <h4>إضافة طالبة</h4>
  <form class="row" id="fAdd"><input class="fld" id="iAdd" placeholder="اسم الطالبة"><button class="sbtn">إضافة</button></form>
  <h4>إضافة عدة أسماء (اسم في كل سطر)</h4>
  <textarea class="fld" id="iBulk" placeholder="سارة&#10;نورة&#10;..."></textarea>
  <div class="row" style="margin-top:8px"><button class="sbtn" id="bBulk">إضافة الكل</button><button class="sbtn dn" id="bClr">حذف كل الأسماء</button></div>
  <h4>قائمة الطالبات (${S.students.length}) — المتبقيات في العجلة: ${remaining().length}</h4>
  ${S.students.map(s=>`
   <div class="li">
    <span class="n">${esc(s.name)}</span>
    ${stTag(s)}
    <button title="${S.absent.includes(s.id)?'إرجاع للعجلة':'غائبة'}" data-abs="${s.id}"><i class="fa-solid ${S.absent.includes(s.id)?'fa-user-check':'fa-user-slash'}"></i></button>
    <button title="حذف" data-del="${s.id}"><i class="fa-solid fa-trash"></i></button>
   </div>
  `).join('')||'<p class="hint">لا توجد أسماء.</p>'}`;
 }

 if(tab==='abs'){
  const ab=S.students.filter(s=>S.absent.includes(s.id));

  B.innerHTML=`
  <h4>تسجيل غائبة</h4>
  <form class="row" id="fAbs"><input class="fld" id="iAbs" list="nameList" placeholder="اسم الطالبة الغائبة"><button class="sbtn">غائبة</button></form>
  <p class="hint">الطالبة الغائبة تُستبعد تلقائياً من العجلة ولا تدخل في الاختيار.</p>
  <h4>الغائبات (${ab.length})</h4>
  ${ab.map(s=>`
   <div class="li">
    <span class="n">${esc(s.name)}</span>
    <button title="إرجاع للعجلة" data-abs="${s.id}"><i class="fa-solid fa-rotate-left"></i></button>
   </div>
  `).join('')||'<p class="hint">لا توجد غائبات</p>'}
  <h4>الحاضرات</h4>
  ${S.students.filter(s=>!S.absent.includes(s.id)).map(s=>`
   <div class="li">
    <span class="n">${esc(s.name)}</span>
    ${stTag(s)}
    <button title="غائبة" data-abs="${s.id}"><i class="fa-solid fa-user-slash"></i></button>
   </div>
  `).join('')}`;
 }

 if(tab==='qs'){
  B.innerHTML=`
  <h4>إضافة سؤال جديد</h4>
  <select class="fld" id="qT">
   <option value="mcq">اختيار من متعدد</option>
   <option value="tf">صح أو خطأ</option>
   <option value="open">سؤال مباشر</option>
  </select>
  <textarea class="fld" id="qQ" placeholder="نص السؤال" style="margin-top:8px;min-height:60px"></textarea>
  <div id="qExtra"></div>
  <button class="sbtn" id="qAddB" style="margin-top:8px;width:100%">إضافة السؤال</button>
  <h4>بنك الأسئلة (${S.questions.length}) — المستخدم في هذه الجولة: ${S.usedQ.length}</h4>
  ${S.questions.map(q=>`
   <div class="li q">
    <span class="n">${esc(q.q)}<small>✔ ${esc(q.type==='open'?q.a:q.opts[q.a])}</small></span>
    <span class="tag abs">${TYPE[q.type]}</span>
    <button title="حذف" data-dq="${q.id}"><i class="fa-solid fa-trash"></i></button>
   </div>
  `).join('')}
  <div class="row" style="margin-top:10px"><button class="sbtn gh" id="qReset">استعادة الأسئلة الأصلية</button></div>`;
 }

 if(tab==='res'){
  const ok=S.results.filter(r=>r.ok).length,bad=S.results.length-ok;

  B.innerHTML=`
  <div class="kpis">
   <div class="kpi glass"><b>${remaining().length}</b><small>متبقيات</small></div>
   <div class="kpi glass ok"><b>${ok}</b><small>صحيحة</small></div>
   <div class="kpi glass bad"><b>${bad}</b><small>خاطئة</small></div>
  </div>
  <h4>المشاركات (${S.results.length})</h4>
  ${S.results.map((r,i)=>`
   <div class="li q">
    <span class="n">${esc(r.name)}<small style="color:var(--mut)">${esc(r.q)}</small></span>
    <span class="tag ${r.ok?'ok':'bad'}">${r.ok?'صحيحة':'خاطئة'}</span>
    <button title="تبديل النتيجة" data-flip="${i}"><i class="fa-solid fa-arrows-rotate"></i></button>
    <button title="إلغاء وإرجاعها للعجلة" data-undo="${i}"><i class="fa-solid fa-rotate-left"></i></button>
   </div>
  `).join('')||'<p class="hint">لم تُسجَّل نتائج بعد.</p>'}
  <h4>المتبقيات</h4>
  <p class="hint">${remaining().map(s=>esc(s.name)).join('، ')||'—'}</p>`;
 }

 if(tab==='set'){
  B.innerHTML=`
  <h4>المؤقت</h4>
  <div class="sw"><span>مؤقت لكل سؤال</span><input type="checkbox" id="sTm" ${S.timerOn?'checked':''} style="width:22px;height:22px;accent-color:#8b5cf6"></div>
  <div class="sw"><span>مدة المؤقت (ثانية)</span><input type="number" id="sSec" min="5" max="300" value="${S.timerSec}" class="fld" style="width:90px"></div>
  <h4>الصوت</h4>
  <div class="sw"><span>المؤثرات الصوتية</span><input type="checkbox" id="sSnd" ${S.sound?'checked':''} style="width:22px;height:22px;accent-color:#8b5cf6"></div>
  <h4>إعادة الضبط</h4>
  <button class="sbtn" id="rWheel" style="width:100%;margin-bottom:8px"><i class="fa-solid fa-rotate"></i> إعادة العجلة من البداية</button>
  <p class="hint" style="margin-bottom:10px">تُرجع جميع الطالبات الحاضرات للعجلة وتمسح نتائج الجولة الحالية.</p>
  <button class="sbtn dn" id="rAll" style="width:100%"><i class="fa-solid fa-broom"></i> إعادة تعيين لعرض جديد</button>
  <p class="hint">تمسح النتائج والغائبات وسجل الأسئلة، مع الاحتفاظ بالأسماء والأسئلة.</p>
  <div id="cfm"></div>`;
 }

 bindPanel();
}

function bindPanel(){
 const B=$('#pBody');

 $('#fAdd')&&($('#fAdd').onsubmit=e=>{
  e.preventDefault();
  const v=$('#iAdd').value.trim();
  if(v){
   S.students.push({id:uid(),name:v});
   S.sample=false;
   save();
   renderAll();
  }
 });

 $('#bBulk')&&($('#bBulk').onclick=()=>{
  $('#iBulk').value.split(/\n|،|,/).map(x=>x.trim()).filter(Boolean).forEach(n=>{
   if(!S.students.some(s=>s.name===n))S.students.push({id:uid(),name:n});
  });
  S.sample=false;
  save();
  renderAll();
 });

 $('#bClr')&&($('#bClr').onclick=e=>{
  if(e.target.dataset.c){
   S.students=[];
   S.absent=[];
   S.results=[];
   S.sample=false;
   save();
   renderAll();
  }else{
   e.target.dataset.c=1;
   e.target.textContent='اضغط مرة ثانية للتأكيد';
  }
 });

 $('#fAbs')&&($('#fAbs').onsubmit=e=>{
  e.preventDefault();
  markAbsent($('#iAbs').value);
 });

 B.querySelectorAll('[data-abs]').forEach(b=>b.onclick=()=>{
  const id=b.dataset.abs;
  S.absent.includes(id)
   ?S.absent=S.absent.filter(x=>x!==id)
   :S.absent.push(id);
  save();
  renderAll();
 });

 B.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{
  const id=b.dataset.del;
  S.students=S.students.filter(s=>s.id!==id);
  S.absent=S.absent.filter(x=>x!==id);
  save();
  renderAll();
 });

 B.querySelectorAll('[data-dq]').forEach(b=>b.onclick=()=>{
  S.questions=S.questions.filter(q=>q.id!==b.dataset.dq);
  save();
  renderPanel();
 });

 B.querySelectorAll('[data-flip]').forEach(b=>b.onclick=()=>{
  const r=S.results[+b.dataset.flip];
  r.ok=!r.ok;
  save();
  renderAll();
 });

 B.querySelectorAll('[data-undo]').forEach(b=>b.onclick=()=>{
  S.results.splice(+b.dataset.undo,1);
  save();
  renderAll();
 });

 if($('#qT')){
  const ex=()=>{
   const t=$('#qT').value;

   $('#qExtra').innerHTML=t==='mcq'
    ?[0,1,2,3].map(i=>`
      <div class="row" style="margin-top:6px">
       <input type="radio" name="qa" value="${i}" ${i?'':'checked'} style="accent-color:#22c55e">
       <input class="fld qo" placeholder="الخيار ${i+1}">
      </div>
     `).join('')+'<p class="hint">حدد الدائرة بجانب الإجابة الصحيحة</p>'
    :t==='tf'
     ?'<div class="row" style="margin-top:8px"><label class="sw" style="flex:1"><span>صح</span><input type="radio" name="qa" value="0" checked></label><label class="sw" style="flex:1"><span>خطأ</span><input type="radio" name="qa" value="1"></label></div>'
     :'<input class="fld" id="qAns" placeholder="الإجابة النموذجية" style="margin-top:8px">';
  };

  $('#qT').onchange=ex;
  ex();

  $('#qAddB').onclick=()=>{
   const t=$('#qT').value,q=$('#qQ').value.trim();
   if(!q)return;

   let o={id:uid(),type:t,q};

   if(t==='open'){
    o.a=$('#qAns').value.trim()||'—';
   }else if(t==='tf'){
    o.opts=['صح','خطأ'];
    o.a=+document.querySelector('[name=qa]:checked').value;
   }else{
    const ops=$$('.qo').map(x=>x.value.trim());
    const a=+document.querySelector('[name=qa]:checked').value;
    if(!ops[a])return;

    const keep=ops.map((v,i)=>({v,i})).filter(x=>x.v);
    o.opts=keep.map(x=>x.v);
    o.a=keep.findIndex(x=>x.i===a);

    if(o.opts.length<2)return;
   }

   S.questions.push(o);
   save();
   renderPanel();
  };

  $('#qReset').onclick=()=>{
   S.questions=QDEF.map(q=>({...q}));
   S.usedQ=[];
   save();
   renderPanel();
  };
 }

 $('#sTm')&&($('#sTm').onchange=e=>{
  S.timerOn=e.target.checked;
  save();
 });

 $('#sSec')&&($('#sSec').onchange=e=>{
  S.timerSec=Math.max(5,Math.min(300,+e.target.value||30));
  save();
 });

 $('#sSnd')&&($('#sSnd').onchange=e=>{
  S.sound=e.target.checked;
  save();
  soundIcon();
 });

 $('#rWheel')&&($('#rWheel').onclick=()=>{
  S.results=[];
  save();
  renderAll();
  $('#wMsg').textContent='تمت إعادة العجلة';
 });

 $('#rAll')&&($('#rAll').onclick=e=>{
  const b=e.currentTarget;

  if(b.dataset.c){
   S.results=[];
   S.absent=[];
   S.usedQ=[];
   save();
   renderAll();
   b.dataset.c='';
   b.innerHTML='<i class="fa-solid fa-check"></i> تمت إعادة التعيين';
  }else{
   b.dataset.c=1;
   b.textContent='اضغط مرة ثانية للتأكيد';
  }
 });
}

function renderAll(){
 renderSide();
 renderStats();
 if(!spinning)drawWheel();
 if($('#panel').classList.contains('open'))renderPanel();
}

renderAll();
setCur(0);
