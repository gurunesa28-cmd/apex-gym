let previewMode='login';
const gate=document.createElement('section');
gate.className='login-preview';
gate.setAttribute('aria-label','APEX welcome preview');
document.body.appendChild(gate);
document.getElementById('app').inert=true;
function showPreview(mode){
 previewMode=mode;
 cancelAnimationFrame(sceneFrame);
 gate.innerHTML=`
  <div class="login-shell">
   <div class="login-visual hero">
    <div class="login-brand"><div class="mark"></div><div><strong>APEX</strong><small>TRAINING OS</small></div></div>
    <div class="login-title"><div class="eyebrow">PERFORMANCE / 01</div><h1>Train beyond<br>limits.</h1><p>Strength. Focus. Progress.</p></div>
    <canvas id="login-scene" aria-label="Animated 3D dumbbell"></canvas>
    <div class="login-art-label">APEX LAB / MOTION STUDY</div>
   </div>
   <div class="login-panel">
    <div class="login-panel-inner">
     <div class="eyebrow positive">MEMBER EXPERIENCE</div>
     <h2>${mode==='login'?'Welcome back.':'Join APEX.'}</h2>
     <p class="muted">${mode==='login'?'Your training space awaits.':'Explore your new training space.'}</p>
     <div class="login-tabs" role="group" aria-label="Preview mode">
      <button class="${mode==='login'?'selected':''}" aria-pressed="${mode==='login'}" onclick="showPreview('login')">Sign in</button>
      <button class="${mode==='signup'?'selected':''}" aria-pressed="${mode==='signup'}" onclick="showPreview('signup')">Sign up</button>
     </div>
     ${mode==='signup'?'<label for="preview-name">Display name</label><input id="preview-name" placeholder="Your name" autocomplete="off">':''}
     <label for="preview-email">Email address</label><input id="preview-email" type="email" placeholder="you@example.com" autocomplete="off">
     <label for="preview-password">Password</label><div class="password-wrap"><input id="preview-password" type="password" placeholder="••••••••••" autocomplete="off"><button type="button" onclick="togglePreviewPassword(this)">Show</button></div>
     <button class="primary demo-enter" onclick="enterPreview()">Enter demo <span aria-hidden="true">→</span></button>
     <p class="preview-note">Visual preview only. Fields are never submitted or saved. No account is created.</p>
    </div>
   </div>
  </div>`;
 initScene('login-scene')
}
function togglePreviewPassword(button){
 const input=document.getElementById('preview-password');
 const show=input.type==='password';input.type=show?'text':'password';button.textContent=show?'Hide':'Show'
}
function enterPreview(){
 gate.querySelectorAll('input').forEach(input=>input.value='');
 gate.remove();document.getElementById('app').inert=false;cancelAnimationFrame(sceneFrame);
 if(page==='Overview')initScene()
}
showPreview('login');
