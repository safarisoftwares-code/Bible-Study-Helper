(function(){
  if(window.__bshMusic) return; window.__bshMusic = true;
  var state={cur:'',vol:40,auto:false,audio:null,playing:false,duck:false,ui:null,slider:null,gain:null,ctx:null};
  function ensureGain(){ if(state.gain) return state.gain; try{ var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return null; if(!state.ctx) state.ctx=new AC(); var src=state.ctx.createMediaElementSource(state.audio); var g=state.ctx.createGain(); g.gain.value=0.4; src.connect(g); g.connect(state.ctx.destination); state.gain=g; return g; }catch(e){ return null; } }
  function applyVol(){ var v=(state.duck? state.vol*0.3 : state.vol)/100; var g=ensureGain(); if(g){ g.gain.value=v; } else if(state.audio){ state.audio.volume=Math.min(1,v); } }
  function css(){
    var st=document.createElement('style');
    st.textContent='.bsh-music{display:inline-flex;flex-direction:row;align-items:center;gap:4px;flex-wrap:nowrap;font-family:system-ui,sans-serif;}'+
    '.bsh-music-btn{width:40px;height:40px;border-radius:50%;border:2px solid #c9a227;background:rgba(201,162,39,.12);color:#c9a227;font-size:1.15rem;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;}'+
    '.bsh-music-btn:hover{background:rgba(201,162,39,.35);color:#f5f3ea;}'+
    '.bsh-music-vol{display:flex;background:rgba(201,162,39,.10);border:1px solid #c9a227;border-radius:10px;padding:3px 6px;align-items:center;gap:4px;}'+
    ''+
    '.bsh-music-vol input{width:64px;accent-color:#c9a227;}'+
    '.bsh-music-vol span{color:#c9a227;font-size:.7rem;min-width:22px;text-align:right;}';
    document.head.appendChild(st);
  }
  function build(){
    css();
    var wrap=document.createElement('div'); wrap.className='bsh-music';
    var btn=document.createElement('button'); btn.className='bsh-music-btn'; btn.type='button'; btn.title='Background music'; btn.textContent='🎵';
    var vol=document.createElement('div'); vol.className='bsh-music-vol';
    var rng=document.createElement('input'); rng.type='range'; rng.min='0'; rng.max='200'; rng.value=state.vol;
    var lab=document.createElement('span'); lab.textContent=state.vol+'%';
    vol.appendChild(rng); vol.appendChild(lab);
    wrap.appendChild(btn); wrap.appendChild(vol);
    var tb=document.querySelector('.header-btns,.jc-top,.header-actions,.jc-tts');
    if(tb){ btn.style.width='auto'; btn.style.height='32px'; btn.style.borderRadius='12px'; btn.style.padding='0 12px'; btn.style.fontSize='.9rem'; wrap.style.position='static'; wrap.style.margin='0'; wrap.style.gap='4px'; wrap.style.display='inline-flex'; wrap.style.flexDirection='row'; wrap.style.alignItems='center'; wrap.style.flexWrap='nowrap'; wrap.appendChild(btn); wrap.appendChild(vol); tb.insertBefore(wrap, tb.firstChild); }
    else { wrap.style.position='fixed'; wrap.style.top='12px'; wrap.style.left='12px'; wrap.style.zIndex='80'; document.body.appendChild(wrap); }
    state.ui=btn; state.slider=rng; state.volBox=vol; state.volLab=lab;
    btn.addEventListener('click', function(){ toggle(); });
    rng.addEventListener('input', function(){
      state.vol=parseInt(rng.value,10)||0; lab.textContent=state.vol+'%';
      applyVol();
    });
    // long-press / double-tap toggles volume box
    btn.addEventListener('contextmenu', function(e){ e.preventDefault(); });
  }
  function setAudioSrc(name){
    if(!state.audio){ state.audio=new Audio(); state.audio.loop=true; state.audio.preload='none'; document.body.appendChild(state.audio); }
    if(name){ state.audio.src='audio/'+encodeURIComponent(name); }
  }
  function play(){ if(!state.cur) return; setAudioSrc(state.cur); applyVol(); state.audio.play().then(function(){state.playing=true;updateBtn();}).catch(function(){}); }
  function pause(){ if(state.audio){ state.audio.pause(); } state.playing=false; updateBtn(); }
  function toggle(){ if(state.playing){ pause(); } else { play(); } }
  function updateBtn(){ if(state.ui) state.ui.textContent = state.playing ? '⏸' : '🎵'; }
  function pollDuck(){
    var speaking = (window.speechSynthesis && window.speechSynthesis.speaking) ? true : false;
    if(speaking!==state.duck){
      state.duck=speaking;
      if(state.audio){ applyVol(); }
    }
    setTimeout(pollDuck, 400);
  }
  function init(){
    build();
    fetch('get-music-public.php').then(function(r){ try{ if(window.caches){ var cl=r.clone(); caches.open('bsh-audio').then(function(c){ c.put('get-music-public.php', cl).catch(function(){}); }); } }catch(e){} return r.json(); }).then(function(j){
      state.cur=j.current||''; state.vol=(j.volume===undefined?40:j.volume); state.auto=!!j.autoplay;
      if(state.slider){ state.slider.value=state.vol; state.volLab.textContent=state.vol+'%'; }
      if(state.cur){ try{ if(window.caches){ caches.open('bsh-audio').then(function(c){ c.add('audio/'+encodeURIComponent(state.cur)).catch(function(){}); }); } }catch(e){} }
      if(state.cur && state.auto){ setAudioSrc(state.cur); applyVol(); state.audio.play().then(function(){state.playing=true;updateBtn();}).catch(function(){}); }
      else if(state.cur){ setAudioSrc(state.cur); }
    }).catch(function(){});
    pollDuck();
  }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();