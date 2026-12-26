const icons={
home:'<path d="M3 10 12 3l9 7v10h-6v-7H9v7H3z"/>',
workout:'<path d="m6 8 10 10m-12-7 7-7m2 16 7-7M2 8l6-6m8 20 6-6"/>',
meal:'<path d="M5 3v7m3-7v7M3 7h7v3a3 3 0 0 1-3 3v8m12-18c-4 3-5 7-5 11h5m0-11v18"/>',
coach:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
gym:'<path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h2m3 0h2m-7 4h2m3 0h2m-6 7v-4h4v4"/>',
flame:'<path d="M12 2c2 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-6 4-8 0 3 1 4 2 5 2-4 2-7 1-10z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-8z"/>',
chart:'<path d="M3 20h18M6 16v-5m6 5V5m6 11V8"/>',
play:'<path d="m8 4 12 8-12 8z"/>',
check:'<path d="m4 12 5 5L20 6"/>',
arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 2v6m10-6v6M3 11h18"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
};
function icon(k){return '<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24">'+(icons[k]||icons.target)+'</svg></span>'}
const pages=[['Overview','home'],['Workouts','workout'],['Nutrition','meal'],['Coaching','coach'],['Gym','gym']];
const plans=[{name:'Upper body strength',detail:'Chest · Back · Arms',min:45},{name:'Lower body power',detail:'Quads · Glutes · Hamstrings',min:50},{name:'Full body conditioning',detail:'Strength · Cardio',min:35}];
const defaults={name:'Alex',sessions:[],meals:[{name:'Greek yogurt & berries',cal:280,protein:22},{name:'Chicken rice bowl',cal:540,protein:42}],bookings:[],visits:[],member:true};
function read(){try{return {...defaults,...JSON.parse(localStorage.getItem('apex-data')||'{}')}}catch{return structuredClone(defaults)}}
let data=read(),page='Overview',active=null;
const save=()=>localStorage.setItem('apex-data',JSON.stringify(data));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Date().toLocaleDateString('en-CA');
const sameDay=x=>x.day===today();
function toast(s){let el=document.getElementById('toast');el.textContent=s;el.style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.style.display='none',2400)}
function go(p){page=p;render();window.scrollTo(0,0)}
function action(label,fn,cls='primary',ic=''){return '<button class="'+cls+'" onclick="'+fn+'">'+(ic?icon(ic):'')+label+'</button>'}
function heading(t,extra=''){return '<div class="heading"><h2>'+t+'</h2>'+extra+'</div>'}
function link(t,fn){return '<button class="link" onclick="'+fn+'">'+t+' →</button>'}
function exercise(p,i){return '<div class="exercise"><div class="tile">'+icon('workout')+'</div><div><strong>'+p.name+'</strong><p class="muted">'+p.detail+' · '+p.min+' min</p></div><button class="link push" aria-label="Start '+p.name+'" onclick="start('+i+')">'+icon('play')+'</button></div>'}
function stat(label,value,note,ic){return '<div class="card stat"><div class="stat-top"><span>'+label+'</span><span class="stat-icon">'+icon(ic)+'</span></div><div class="stat-value">'+value+'</div><div class="stat-note">'+note+'</div></div>'}
function chart(){let bars='';for(let i=6;i>=0;i--){let d=new Date();d.setDate(d.getDate()-i);let key=d.toLocaleDateString('en-CA'),n=data.sessions.filter(s=>s.day===key).reduce((a,s)=>a+s.min,0);let h=Math.min(100,n/60*100);bars+='<div class="barcol" title="'+n+' minutes"><div class="bar" style="height:'+Math.max(4,h)+'%"></div>'+d.toLocaleDateString('en',{weekday:'short'})+'</div>'}return '<div class="chart">'+bars+'</div>'}
function overview(){let mins=data.sessions.filter(s=>{let d=new Date();d.setDate(d.getDate()-6);return s.ts>=d.setHours(0,0,0,0)}).reduce((a,s)=>a+s.min,0);let protein=data.meals.filter(s=>!s.day||sameDay(s)).reduce((a,s)=>a+s.protein,0);return '<section class="hero"><div class="hero-copy"><div class="eyebrow">TRAINING EXPERIENCE / 01</div><h2>Build your<br>strongest self.</h2><p>Your training, nutrition and recovery in one focused space.</p>'+action('Start workout','start(0)','primary','play')+'</div><canvas id="scene" aria-label="Animated three dimensional dumbbell"></canvas><span class="hero-tag">APEX LAB / 3D</span></section>'+heading('Your performance')+'<div class="stats">'+stat('Workouts',data.sessions.length,'Total completed','workout')+stat('Training time',mins+'<small style="font-size:14px"> min</small>','Last 7 days','clock')+stat('Protein',protein+'<small style="font-size:14px"> g</small>','Today · 140 g goal','bolt')+stat('Gym visits',data.visits.length,'Total check-ins','flame')+'</div>'+heading('Training dashboard')+'<div class="lower"><section class="card"><h3>Training plans</h3><p class="muted">Choose your next session</p>'+plans.slice(0,2).map(exercise).join('')+link('All workouts',"go('Workouts')")+'</section><section class="card"><div class="chart-caption"><div><h3>Activity</h3><p class="muted">Minutes over 7 days</p></div>'+icon('chart')+'</div>'+chart()+'</section></div>'}
function workouts(){return heading('Training plans')+'<div class="page-grid">'+plans.map((p,i)=>'<section class="card"><div class="tile">'+icon('workout')+'</div><h3 style="margin-top:15px">'+p.name+'</h3><p class="muted">'+p.detail+' · '+p.min+' min</p><div class="actions">'+action('Start session','start('+i+')','primary','play')+'</div></section>').join('')+'</div>'+heading('Session history')+'<section class="card">'+(data.sessions.length?data.sessions.slice().reverse().map(s=>'<div class="listrow">'+icon('check')+'<div><strong>'+esc(s.name)+'</strong><p class="muted">'+esc(s.day)+' · '+s.min+' min</p></div></div>').join(''):'<p class="empty">Completed sessions will appear here.</p>')+'</section>'}
function nutrition(){let meals=data.meals.filter(s=>!s.day||sameDay(s)),cal=meals.reduce((a,s)=>a+s.cal,0),pro=meals.reduce((a,s)=>a+s.protein,0);return heading('Daily nutrition',link('Log meal','mealForm()'))+'<div class="page-grid"><section class="card"><p class="muted">Calories</p><div class="big-number">'+cal+' <small>kcal</small></div><div class="progress"><i style="width:'+Math.min(100,cal/2200*100)+'%"></i></div><p class="muted">Goal 2,200 kcal</p></section><section class="card"><p class="muted">Protein</p><div class="big-number">'+pro+' <small>g</small></div><div class="progress"><i style="width:'+Math.min(100,pro/140*100)+'%"></i></div><p class="muted">Goal 140 g</p></section></div>'+heading('Meal log')+'<section class="card">'+(meals.map(s=>'<div class="listrow"><div class="tile">'+icon('meal')+'</div><div><strong>'+esc(s.name)+'</strong><p class="muted">'+s.cal+' kcal · '+s.protein+' g protein</p></div></div>').join('')||'<p class="empty">No meals logged today.</p>')+'</section>'}
function coaching(){return heading('Coach directory')+'<div class="page-grid">'+[['Maya Chen','Strength & conditioning'],['Jordan Ellis','Mobility & recovery']].map((c,i)=>'<section class="card"><div class="tile" style="border-radius:50%;width:54px;height:54px">'+icon('coach')+'</div><h3 style="margin-top:15px">'+c[0]+'</h3><p class="muted">'+c[1]+'</p><div class="actions">'+action('Book session','bookForm('+i+')','primary','calendar')+'</div></section>').join('')+'</div>'+heading('Your bookings')+'<section class="card">'+(data.bookings.map((b,i)=>'<div class="listrow"><div><strong>'+esc(b.name)+'</strong><p class="muted">'+esc(b.date)+'</p></div><button class="link push" onclick="cancelBooking('+i+')">Cancel</button></div>').join('')||'<p class="empty">No sessions booked yet.</p>')+'</section>'}
function gym(){return heading('Membership')+'<section class="card"><span class="pill"><span class="dot"></span>'+(data.member?'Active':'Inactive')+'</span><h3 style="margin-top:16px">Apex Fitness Club</h3><p class="muted">Demo membership · Club access</p><div class="actions">'+action('Check in','checkin()','primary','check')+action(data.member?'Pause membership':'Activate membership','toggleMember()','secondary')+'</div></section>'+heading('Visit history')+'<section class="card">'+(data.visits.slice().reverse().map(v=>'<div class="listrow">'+icon('gym')+'<strong>'+esc(v.day)+'</strong></div>').join('')||'<p class="empty">No visits yet.</p>')+'</section>'}
function render(){let content=({Overview:overview,Workouts:workouts,Nutrition:nutrition,Coaching:coaching,Gym:gym})[page]();document.getElementById('app').innerHTML='<div class="shell"><aside class="side"><div class="brand"><div class="mark"></div><div><strong>APEX</strong><small>TRAINING OS</small></div></div><div class="section-label">WORKSPACE</div><nav class="nav">'+pages.map(([p,ic])=>'<button class="'+(page===p?'active':'')+'" onclick="go(\''+p+'\')">'+icon(ic)+p+'</button>').join('')+'</nav><div class="sidefoot"><span class="pill"><span class="dot"></span> Personal space</span><strong>Training hub</strong><p>Your fitness workspace</p></div></aside><main class="main"><header class="top"><div><div class="mobilebrand">APEX / TRAINING OS</div><div class="eyebrow">'+(page==='Overview'?'PERSONAL DASHBOARD':'APEX WORKSPACE')+'</div><h1>'+(page==='Overview'?'Welcome back, '+esc(data.name):page)+'</h1></div><div class="topright"><span class="date">'+new Date().toLocaleDateString('en',{month:'short',day:'numeric',year:'numeric'})+'</span><button class="avatar" aria-label="Edit profile" onclick="profileForm()">'+esc(data.name.slice(0,1).toUpperCase())+'</button></div></header>'+content+'</main></div>';if(page==='Overview')initScene()}
const modal=document.getElementById('modal');
function form(title,fields,submit){modal.innerHTML='<form id="form"><h2>'+title+'</h2>'+fields+'<div class="actions"><button class="primary" type="submit">Save</button><button type="button" class="secondary" onclick="modal.close()">Cancel</button></div></form>';modal.showModal();document.getElementById('form').onsubmit=e=>{e.preventDefault();submit(new FormData(e.target));modal.close();save();render()}}
function field(label,name,type='text',val='',extra=''){return '<label for="f-'+name+'">'+label+'</label><input id="f-'+name+'" name="'+name+'" type="'+type+'" value="'+esc(val)+'" required '+extra+'>'}
function start(i){active=i;let p=plans[i];form('Complete session', '<p class="muted">'+p.name+' · Log your finished workout.</p>'+field('Duration (minutes)','min','number',p.min,'min="1" max="600"'),f=>{data.sessions.push({name:p.name,min:Number(f.get('min')),day:today(),ts:Date.now()});toast('Workout saved')})}
function mealForm(){form('Log a meal',field('Meal name','name')+field('Calories (kcal)','cal','number','','min="0" max="10000"')+field('Protein (g)','protein','number','','min="0" max="1000"'),f=>{data.meals.push({name:f.get('name'),cal:Number(f.get('cal')),protein:Number(f.get('protein')),day:today()});toast('Meal logged')})}
function bookForm(i){let name=['Maya Chen','Jordan Ellis'][i];form('Book with '+name,field('Session date and time','date','datetime-local'),f=>{data.bookings.push({name,date:f.get('date')});toast('Booking saved locally')})}
function cancelBooking(i){data.bookings.splice(i,1);save();render();toast('Booking cancelled')}
function checkin(){if(!data.member){toast('Activate membership first');return}if(data.visits.some(sameDay)){toast('Already checked in today');return}data.visits.push({day:today()});save();render();toast('Checked in')}
function toggleMember(){data.member=!data.member;save();render();toast('Membership updated')}
function profileForm(){form('Your profile',field('Display name','name','text',data.name,'maxlength="24"'),f=>{data.name=String(f.get('name')).trim()||'Athlete';toast('Profile updated')})}

let running=null;
const moves=[['Bench press','Lat pulldown','Shoulder press','Biceps curl'],['Squat','Romanian deadlift','Walking lunge','Calf raise'],['Goblet squat','Push-up','Dumbbell row','Plank']];
function start(i){
 if(running && running.i!==i){toast('Finish your current session first');return}
 if(!running)running={i,at:Date.now(),sets:moves[i].map(()=>0)};
 sessionView()
}
function sessionView(){
 const r=running;if(!r)return;
 modal.innerHTML='<h2>'+plans[r.i].name+'</h2><p class="muted">Session in progress · '+Math.max(1,Math.ceil((Date.now()-r.at)/60000))+' min</p>'+
 moves[r.i].map((m,j)=>'<div class="listrow"><div><strong>'+m+'</strong><p class="muted">'+r.sets[j]+' sets logged</p></div><button class="secondary push" onclick="logSet('+j+')">+ Set</button></div>').join('')+
 '<div class="actions"><button class="primary" onclick="finishSession()">Finish session</button><button class="secondary" onclick="modal.close()">Minimize</button></div>';
 if(!modal.open)modal.showModal()
}
function logSet(j){running.sets[j]++;sessionView()}
function finishSession(){
 const r=running;if(!r)return;
 modal.close();
 form('Save workout',field('Duration (minutes)','min','number',Math.max(1,Math.ceil((Date.now()-r.at)/60000)),'min="1" max="600"'),f=>{
  data.sessions.push({name:plans[r.i].name,min:Number(f.get('min')),day:today(),ts:Date.now(),sets:r.sets.reduce((a,b)=>a+b,0)});
  running=null;toast('Workout saved')
 })
}
if(!localStorage.getItem('apex-data')){data.meals=data.meals.map(m=>({...m,day:today()}));save()}
render(); if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("./sw.js").catch(()=>{});
