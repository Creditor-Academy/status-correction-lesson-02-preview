/* Creditor Academy player shell. Vanilla JS. */
(function(){
  var SCREENS=window.CA_SCREENS||["Welcome","What you'll learn","What status correction means","Presumed status vs. State National","Sort the terms","Build the packet","Draft, notarize, record","Walk through the declaration","Put the steps in order","Check the claims","Marcus's decisions","Knowledge check","Your certificate"];
  var ICON={
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', replay:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    cc:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 10.5a2 2 0 1 0 0 3M16 10.5a2 2 0 1 0 0 3"/>',
    play:'<path d="M8 5v14l11-7z"/>', pause:'<path d="M8 5v14M16 5v14"/>',
    vol:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
    mute:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
    back:'<path d="M19 12H5M11 6l-6 6 6 6"/>', next:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    ccb:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>', chev:'<path d="M15 5l-7 7 7 7"/>',
    tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>', target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    spark:'<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5 19 19M5 19l3.5-3.5M15.5 8.5 19 5"/>',
    
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    steps:'<path d="M12 3 2 8l10 5 10-5-10-5z"/><path d="m2 16 10 5 10-5"/><path d="m2 12 10 5 10-5"/>', chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    playf:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>', arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',scale:'<path d="M12 3v18M5 21h14M4 7h16"/><path d="M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z"/>',landmark:'<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10l10-6 10 6z"/>',seal:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/><path d="M9.5 9l1.8 1.8L14.8 7.4"/>',file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',stamp:'<path d="M9 3h6v5l2 3H7l2-3z"/><rect x="4" y="11" width="16" height="5" rx="1.5"/><path d="M5 20h14"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
  };
  function svg(n){return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+ICON[n]+'</svg>';}
  function $(s,r){return (r||document).querySelector(s);}
  function fmt(t){t=Math.max(0,Math.round(t));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0");}

  var CA=window.CA={svg:svg,SCREENS:SCREENS};
  var params=new URLSearchParams(location.search);
  CA.params=params;

  /* fill the frame at any aspect ratio: the stage keeps a 1280x720 design core; a taller frame grows its height (--H), a wider frame grows its width (--W)
     and the content is centred in the extra width (--y), so there are never letterbox or pillarbox bands */
  /* phones: landscape uses the same design but the header and footer are drawn at real tap size (44px+ controls) and only the 568px content
     area is scaled; portrait cannot hold the design, so it shows a "rotate your phone" prompt and pauses the narration until landscape. */
  function isPhone(){return !!(window.matchMedia&&matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<=520);}
  function fit(){var w=innerWidth,h=innerHeight,s,W=1280,H=720,st=document.documentElement.style,de=document.documentElement,ph=isPhone(),rot=ph&&h>w*0.95;
    de.classList.toggle("phone",ph);de.classList.toggle("rot",rot);
    if(ph&&!rot){var HR=52,FR=58;s=(h-HR-FR)/568;W=Math.round(w/s);H=Math.round(h/s);
      var sg=document.querySelector(".stage");if(sg){sg.style.setProperty("--header-h",Math.round(HR/s)+"px");sg.style.setProperty("--footer-h",Math.round(FR/s)+"px");}
      var zh=HR/s/64,zf=FR/s/88;st.setProperty("--zh",zh);st.setProperty("--zf",zf);
      st.setProperty("--tap-h",(46/s/zh).toFixed(1)+"px");st.setProperty("--tap-f",(46/s/zf).toFixed(1)+"px");
      st.setProperty("--s",s);st.setProperty("--W",W+"px");st.setProperty("--H",H+"px");st.setProperty("--x","0px");st.setProperty("--y",(W-1280)+"px");
      st.setProperty("--safe-r",Math.round(24/s)+"px");st.setProperty("--safe-b","0px");}
    else{if(rot){s=w/1280;}else if(w/h<1280/720){s=w/1280;H=Math.round(h/s);}else{s=h/720;W=Math.round(w/s);}
      ["--zh","--zf","--tap-h","--tap-f"].forEach(function(k){st.removeProperty(k);});var sg2=document.querySelector(".stage");if(sg2){sg2.style.removeProperty("--header-h");sg2.style.removeProperty("--footer-h");}
      st.setProperty("--s",s);st.setProperty("--W",W+"px");st.setProperty("--H",H+"px");st.setProperty("--x",(H-720)+"px");st.setProperty("--y",(W-1280)+"px");
      st.setProperty("--safe-r",Math.round(120/s)+"px");st.setProperty("--safe-b",Math.round(112/s)+"px");}
    rotGuard(rot);}
  function rotGuard(rot){var stg=document.querySelector(".stage"),o=document.getElementById("rotate");
    if(!o&&rot){o=document.createElement("div");o.id="rotate";o.className="rotate";o.setAttribute("role","alert");
      o.innerHTML='<div class="rotate__box"><svg viewBox="0 0 64 64" width="96" height="96" aria-hidden="true" focusable="false"><rect x="22" y="6" width="20" height="36" rx="4" fill="none" stroke="#fff" stroke-width="3"/><path d="M12 46c6 8 14 12 22 12 10 0 18-6 22-14M56 44l1 10-9-3" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg><h1>Rotate your phone</h1><p>This lesson is designed for landscape. Turn your phone sideways to continue; your place is saved.</p></div>';
      document.body.appendChild(o);}
    if(o)o.hidden=!rot;
    if(stg){if(rot){stg.setAttribute("inert","");stg.setAttribute("aria-hidden","true");}else{stg.removeAttribute("inert");stg.removeAttribute("aria-hidden");}}
    var P=window.CA&&CA.player;
    if(P){if(rot&&P.playing){P.pause();CA._rotPaused=1;}else if(!rot&&CA._rotPaused){CA._rotPaused=0;P.resume();}}}
  addEventListener("resize",fit);addEventListener("orientationchange",function(){setTimeout(fit,120);});fit();
  addEventListener("load",function(){setTimeout(function(){fit();},400);});
  /* mobile browsers block autoplay: the first tap anywhere starts the narration */
  ["pointerup","touchend","keydown"].forEach(function(ev){document.addEventListener(ev,function(e){var P=window.CA&&CA.player,b=document.getElementById("b-play");
    if(!P||!P.blocked||!P.playing||document.documentElement.classList.contains("rot"))return;if(b&&b.contains(e.target))return;b&&b.click();},true);});

  /* ---------- build header + footer ---------- */
  var doneMem=[];CA.doneList=function(){return doneMem.slice();};
  CA.markDone=function(i){if(doneMem.indexOf(i)<0)doneMem.push(i);
    if(CA.track)CA.track.done(i);};
  CA.reduced=function(){return window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;};
  CA.go=function(url){
    if(CA.player&&CA.player.stop)CA.player.stop();
    var st=$(".stage");
    if(CA.reduced()||!st){location.href=url;return;}
    st.classList.add("leaving");setTimeout(function(){location.href=url;},280);
  };
  CA.mount=function(opt){
    var stage=$(".stage"), idx=opt.index||1;
    var H=$(".hdr"), Fo=$(".ftr");
    if(H&&!H.children.length) H.innerHTML='<div class="brand"><img src="assets/ca-mark.png" alt="Creditor Academy logo"><b>Creditor Academy</b></div>'+
      '<div class="hdr__title">Status Correction <span class="tag tag--soft">Lesson 2</span></div>'+
      '<div class="hdr__count" aria-label="Screen '+idx+' of '+SCREENS.length+'">Screen <strong>'+idx+'</strong> / '+SCREENS.length+'</div>'+
      '<ol class="segs" aria-hidden="true">'+SCREENS.map(function(_,i){return '<li class="'+(i+1<idx?"done":i+1===idx?"cur":"")+'"></li>';}).join("")+'</ol>';
    if(Fo&&!Fo.children.length) Fo.innerHTML='<div class="ftr__left">'+
        '<button class="btn btn--ghost" id="b-menu" aria-haspopup="dialog" aria-controls="menu" aria-expanded="false">'+svg("menu")+'<span>Menu</span></button>'+
        '<button class="btn btn--ghost" id="b-replay">'+svg("replay")+'<span>Replay</span></button>'+
        '<button class="btn btn--ghost" id="b-cc" aria-pressed="false" aria-label="CC (captions)">'+svg("cc")+'<span>CC</span></button></div>'+
      '<div class="ftr__mid" role="group" aria-label="Narration">'+
        '<button class="btn btn--line btn--icon" id="b-play" aria-label="Play narration">'+svg("play")+'</button>'+
        '<input class="seek" id="seek" type="range" min="0" max="1000" value="0" step="1" aria-label="Narration position">'+
        '<span class="time" id="time" aria-hidden="true">0:00 / 0:00</span>'+'<button class="sr-only" id="b-mute" aria-pressed="false" aria-keyshortcuts="M">Mute narration</button></div>'+
      '<div class="ftr__right">'+
        '<button class="btn btn--line" id="b-back">'+svg("back")+'<span>Back</span></button>'+
        '<button class="btn btn--primary" id="b-next" aria-describedby="next-why">'+'<span class="ico"></span><span>Next</span></button>'+
        '<span class="sr-only" id="next-why"></span></div>';
    document.querySelectorAll("[data-icon]").forEach(function(e){e.insertAdjacentHTML("afterbegin",svg(e.getAttribute("data-icon")));e.removeAttribute("data-icon");});
    document.querySelectorAll("[data-segs]").forEach(function(e){e.innerHTML=SCREENS.map(function(_,i){return '<li class="'+(i+1<idx?"done":i+1===idx?"cur":"")+'"></li>';}).join("");});
    /* menu */
    var dn=window.CA_PAGES?CA.doneList():null,front=1;if(dn){while(dn.indexOf(front)>=0)front++;}
    var m=document.createElement("div");
    m.innerHTML='<div class="scrim" data-close></div><div class="menu" id="menu" role="dialog" aria-modal="true" aria-labelledby="menu-h">'+
      '<div class="menu__hd"><h2 id="menu-h">Lesson 2 menu</h2><button class="btn btn--ghost btn--icon" data-close aria-label="Close menu">'+svg("x")+'</button></div>'+
      '<ol>'+SCREENS.map(function(t,i){var n=i+1,st=n===idx?"cur":dn?(dn.indexOf(n)>=0?"done":n===front&&front>idx?"next":"locked"):(n<idx?"done":"locked");
        return '<li class="'+st+'"><button data-n="'+n+'" '+(st==="locked"?'aria-disabled="true" title="Finish the earlier screens to unlock this one"':'')+(st==="cur"?' aria-current="page"':'')+'><span class="n">'+n+'</span><span>'+t+'</span><span class="st">'+(st==="locked"?svg("lock")+'<span class="sr-only">Locked</span>':st==="done"?svg("check")+'<span class="sr-only">Completed</span>':st==="next"?"Up next":"Now")+'</span></button></li>';}).join("")+'</ol></div>';
    while(m.firstChild)stage.appendChild(m.firstChild);
    var bm=$("#b-menu"), menu=$("#menu");
    function openMenu(){stage.classList.add("is-menu");bm.setAttribute("aria-expanded","true");setTimeout(function(){$(".menu li.cur button").focus();},50);}
    function closeMenu(){stage.classList.remove("is-menu");bm.setAttribute("aria-expanded","false");bm.focus();}
    CA.openMenu=openMenu;
    bm.onclick=openMenu;
    stage.querySelectorAll("[data-close]").forEach(function(e){e.onclick=closeMenu;});
    menu.querySelectorAll("li.done button,li.next button").forEach(function(b){var u=window.CA_PAGES&&window.CA_PAGES[b.getAttribute("data-n")];b.onclick=function(){if(u){CA.go(u);}else{closeMenu();}};});
    document.addEventListener("keydown",function(e){
      if(!stage.classList.contains("is-menu"))return;
      if(e.key==="Escape")closeMenu();
      if(e.key==="Tab"){var f=menu.querySelectorAll("button"),a=f[0],z=f[f.length-1];
        if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}
    });
    /* back */
    var bb=$("#b-back");
    if(!opt.back){bb.setAttribute("aria-disabled","true");bb.title="This is the first screen";}
    else bb.onclick=function(){CA.go(opt.back);};
    /* CC */
    /* captions are OFF by default; the learner's choice is kept for the rest of the session (sessionStorage, plus the SCORM launcher as a fallback) */
    var bcc=$("#b-cc"), cc=$(".cc");
    function ccGet(){var v=null;try{v=sessionStorage.getItem("ca-cc");}catch(e){}
      if(v==null){try{if(window.parent!==window&&window.parent.CA_CC!=null)v=window.parent.CA_CC;}catch(e){}}return v==="1";}
    function ccSet(on){bcc.setAttribute("aria-pressed",on?"true":"false");bcc.title=on?"Captions on":"Captions off";if(cc)cc.classList.toggle("cc--off",!on);
      try{sessionStorage.setItem("ca-cc",on?"1":"0");}catch(e){}try{if(window.parent!==window)window.parent.CA_CC=on?"1":"0";}catch(e){}
      if(CA.renderCC)CA.renderCC();}
    ccSet(ccGet());
    bcc.onclick=function(){ccSet(bcc.getAttribute("aria-pressed")!=="true");};
    CA.ccOn=function(){return bcc.getAttribute("aria-pressed")==="true";};
    /* next lock */
    CA.lockNext(opt.lockReason||"");
    $("#b-next").onclick=function(){if(this.getAttribute("aria-disabled")==="true"){CA.nudge();return;} if(opt.next)CA.go(opt.next);};
  };

  CA.lockNext=function(reason){
    var b=$("#b-next");CA.nextReason=reason||"";
    if(reason){b.setAttribute("aria-disabled","true");b.querySelector(".ico").innerHTML=svg("lock");$("#next-why").textContent=reason;b.title=reason;}
    else{b.removeAttribute("aria-disabled");b.querySelector(".ico").innerHTML="";$("#next-why").textContent="";b.removeAttribute("title");}
  };
  /* pressing a locked Next pulses the prompt instead of silently failing */
  CA.nudge=function(){var p=$(".prompt");if(!p)return;p.animate([{transform:"translateX(0)"},{transform:"translateX(-8px)"},{transform:"translateX(8px)"},{transform:"translateX(0)"}],{duration:320});};

  CA.prompt=function(kind,html){
    var d=$(".dock");
    d.innerHTML='<p class="prompt prompt--'+kind+'" role="status">'+(kind==="listen"?'<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>':kind==="done"?svg("check").replace('<svg','<svg width="28" height="28" style="stroke:currentColor;fill:none;stroke-width:3"'):'<span class="chev" aria-hidden="true">›</span>')+'<span>'+html+'</span></p>';
  };

  /* ---------- fake narration: drives captions, seekbar and locks ----------
     cues: [{t:seconds, text}], marks: [{t, fn}] fire once when reached. Learners may scrub back freely
     but never past the furthest point heard, so locks cannot be skipped. Muted: the same timeline runs
     with captions forced on, so locks still release. */
  CA.Narration=function(o){
    var dur=o.duration, t=0, heard=0, playing=false, last=0, raf=0, fired={}, done=false;
    var au=o.audio?new Audio(o.audio):null; if(au){au.preload='auto';}
    var seek=$("#seek"), time=$("#time"), bp=$("#b-play"), cc=$(".cc"), bmute=$("#b-mute");
    seek.disabled=true;
    function cueAt(x){var c=null;o.cues.forEach(function(q){if(x>=q.t)c=q;});return c;}
    CA.renderCC=function(){if(!cc)return;var c=cueAt(t);var show=CA.ccOn()&&c&&(playing||t<dur)&&t>0;
      cc.hidden=!show; if(show)cc.textContent=c.text;};
    function paint(){
      var p=(t/dur*100).toFixed(2)+"%", h=(heard/dur*100).toFixed(2)+"%";
      seek.value=Math.round(t/dur*1000);seek.style.setProperty("--p",p);seek.style.setProperty("--h",h);
      seek.setAttribute("aria-valuetext",fmt(t)+" of "+fmt(dur));time.textContent=fmt(t)+" / "+fmt(dur);
      (o.marks||[]).forEach(function(m,i){if(t>=m.t&&!fired[i]){fired[i]=1;m.fn();}});
      CA.renderCC();
    }
    function tick(now){if(!playing)return;if(au&&!au.paused&&au.readyState>2&&!au.ended){t=Math.min(dur,au.currentTime);}else{t=Math.min(dur,t+(now-last)/1000);}last=now;heard=Math.max(heard,t);paint();
      if(t>=dur){playing=false;setBtn();if(!done){done=true;o.onEnd&&o.onEnd();}return;}raf=requestAnimationFrame(tick);}
    function setBtn(){bp.innerHTML=svg(playing?"pause":"play");bp.setAttribute("aria-label",playing?"Pause narration":(t>=dur?"Play narration again":"Play narration"));}
    var api={
      play:function(){if(t>=dur){t=0;}if(au){try{au.currentTime=t;}catch(e){}var pr=au.play();if(pr&&pr.catch)pr.catch(function(e){if(o.onBlocked&&e&&e.name==='NotAllowedError')o.onBlocked();});}playing=true;seek.disabled=false;last=performance.now();setBtn();raf=requestAnimationFrame(tick);},
      pause:function(){if(au)au.pause();playing=false;cancelAnimationFrame(raf);setBtn();paint();},
      seekTo:function(x){t=Math.max(0,Math.min(heard,x));if(au){try{au.currentTime=t;}catch(e){}}paint();},
      freeze:function(x){heard=Math.max(heard,x);t=x;seek.disabled=false;paint();if(t>=dur&&!done){done=true;o.onEnd&&o.onEnd();}},
      get playing(){return playing;}, get started(){return heard>0;}
    };
    bp.onclick=function(){if(!api.started&&o.onFirstPlay){o.onFirstPlay();return;}playing?api.pause():api.play();};
    seek.oninput=function(){var x=seek.value/1000*dur;if(x>heard){seek.value=Math.round(heard/dur*1000);}api.seekTo(x);};
    $("#b-replay").onclick=function(){if(!api.started&&o.onFirstPlay){o.onFirstPlay();return;}t=0;api.play();};
    bmute.onclick=function(){var on=bmute.getAttribute("aria-pressed")!=="true";bmute.setAttribute("aria-pressed",on);bmute.textContent=on?"Unmute narration":"Mute narration";if(au)au.muted=on;CA.renderCC();};
    document.addEventListener("keydown",function(e){if((e.key==="m"||e.key==="M")&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))bmute.click();});
    paint();setBtn();
    return api;
  };
})();