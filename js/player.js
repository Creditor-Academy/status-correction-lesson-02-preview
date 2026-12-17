/* One-channel clip player for the brand-style screens.
   - A single Audio element: starting any clip stops whatever is playing; leaving the page stops it.
   - Captions, marks (on-screen reveals) and the seekbar run on one timeline per clip, taken from the audio clock
     (or from a timer if audio is muted/blocked), so they still gate progress without sound.
   - Seeking ahead of the furthest point heard in a clip is blocked; seeking back is allowed. */
(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  function fmt(t){t=Math.max(0,Math.round(t));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0");}
  CA.Player=function(){
    var CL=window.CA_CLIPS||{}, speed=1;
    var au=new Audio();au.preload="auto";
    var seek=$("#seek"),time=$("#time"),bp=$("#b-play"),cc=$(".cc"),bmute=$("#b-mute"),brep=$("#b-replay");
    var cur=null,lastId=null,t=0,playing=false,mode="idle",blocked=false,last=0,raf=0,heard={},done={},fired={},reg={};
    seek.disabled=true;
    function cueAt(x){var c=null;(CL[cur]||{cues:[]}).cues.forEach(function(q){if(x>=q.t)c=q;});return c;}
    CA.renderCC=function(){
      if(!cc)return;var c=cur&&cueAt(t);
      var silent=blocked||bmute.getAttribute("aria-pressed")==="true";
      var show=cur&&c&&playing&&CA.ccOn();   /* captions only when the learner turns CC on */
      cc.hidden=!show;if(show)cc.textContent=c.text;
    };
    function paint(){
      var clip=CL[cur];if(!clip){return;}
      var dur=clip.dur,p=(t/dur*100).toFixed(2)+"%",h=((done[cur]?dur:(heard[cur]||0))/dur*100).toFixed(2)+"%";
      seek.value=Math.round(t/dur*1000);seek.style.setProperty("--p",p);seek.style.setProperty("--h",h);
      seek.setAttribute("aria-valuetext",fmt(t)+" of "+fmt(dur));time.textContent=fmt(t)+" / "+fmt(dur);
      var r=reg[cur];
      if(r&&r.marks)Object.keys(r.marks).forEach(function(n){var mt=clip.marks[n];if(mt!=null&&t>=mt&&!fired[n]){fired[n]=1;r.marks[n]();}});
      CA.renderCC();
    }
    function setBtn(){bp.innerHTML=CA.svg(playing?"pause":"play");bp.setAttribute("aria-label",playing?"Pause narration":(cur&&done[cur]&&t>=CL[cur].dur-.05?"Play this clip again":"Play narration"));}
    function clearSay(){document.querySelectorAll(".say-on").forEach(function(e){e.classList.remove("say-on");});}
    function tick(now){
      if(!playing)return;
      var clip=CL[cur],dt=(now-last)/1000*speed;last=now;
      if(mode==="audio"){t=Math.min(clip.dur,au.currentTime);}
      else if(mode==="timer"){t=Math.min(clip.dur,t+dt);}
      heard[cur]=Math.max(heard[cur]||0,t);paint();
      if(t>=clip.dur-0.04||(mode==="audio"&&au.ended)){finish();return;}
      raf=requestAnimationFrame(tick);
    }
    function finish(){
      var id=cur,clip=CL[id];playing=false;mode="idle";cancelAnimationFrame(raf);t=clip.dur;heard[id]=clip.dur;done[id]=true;
      clearSay();paint();setBtn();
      var r=reg[id];if(r&&r.onEnd)r.onEnd();
    }
    function audioPlay(){
      var pr;try{pr=au.play();}catch(e){pr=null;}
      au.playbackRate=speed;
      if(pr&&pr.then){pr.then(function(){mode="audio";blocked=false;CA.renderCC();}).catch(function(){mode="timer";blocked=true;if(CA.onBlocked)CA.onBlocked();CA.renderCC();});}
      else{mode="timer";blocked=true;}
    }
    var api={
      register:function(id,o){reg[id]=o;},
      play:function(id,from){
        if(!CL[id])return;
        au.pause();cancelAnimationFrame(raf);clearSay();
        cur=id;lastId=id;t=from||0;fired={};mode="pending";playing=true;
        if(au.getAttribute("data-id")!==id){au.src=CL[id].src;au.setAttribute("data-id",id);}
        try{au.currentTime=t;}catch(e){}
        seek.disabled=false;last=performance.now();setBtn();
        audioPlay();raf=requestAnimationFrame(tick);
        // while the audio is still starting, hold the clock
        paint();
      },
      pause:function(){au.pause();playing=false;cancelAnimationFrame(raf);setBtn();CA.renderCC();},
      resume:function(){if(!cur)return;if(done[cur]&&t>=CL[cur].dur-.05){api.play(cur,0);return;}
        playing=true;last=performance.now();setBtn();
        if(blocked||mode==="timer"){try{au.currentTime=t;}catch(e){}audioPlay();mode=(mode==="timer"&&blocked)?"timer":mode;}
        else{try{au.currentTime=t;}catch(e){}audioPlay();}
        raf=requestAnimationFrame(tick);},
      stop:function(){au.pause();playing=false;cancelAnimationFrame(raf);},
      replay:function(){var id=cur||lastId;if(!id)return;api.play(id,0);},
      seekTo:function(x){if(!cur)return;var dur=CL[cur].dur,max=done[cur]?dur:(heard[cur]||0);t=Math.max(0,Math.min(max,x));
        if(mode==="audio"||au.getAttribute("data-id")===cur){try{au.currentTime=t;}catch(e){}}paint();},
      isDone:function(id){return !!done[id];},
      get time(){return t;},get current(){return cur;},get playing(){return playing;},get blocked(){return blocked;}
    };
    bp.onclick=function(){if(!cur){return;}if(blocked&&playing){au.currentTime=t;audioPlay();CA.renderCC();return;}playing?api.pause():api.resume();};
    seek.oninput=function(){var x=seek.value/1000*CL[cur].dur,max=done[cur]?CL[cur].dur:(heard[cur]||0);if(x>max){seek.value=Math.round(max/CL[cur].dur*1000);x=max;}api.seekTo(x);};
    brep.onclick=function(){api.replay();};
    bmute.onclick=function(){var on=bmute.getAttribute("aria-pressed")!=="true";bmute.setAttribute("aria-pressed",on);bmute.textContent=on?"Unmute narration":"Mute narration";au.muted=on;CA.renderCC();};
    document.addEventListener("keydown",function(e){if((e.key==="m"||e.key==="M")&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))bmute.click();});
    addEventListener("pagehide",function(){au.pause();});
    document.addEventListener("visibilitychange",function(){});
    CA.player=api;return api;
  };
  CA.sayOn=function(el){document.querySelectorAll(".say-on").forEach(function(e){e.classList.remove("say-on");});if(el)el.classList.add("say-on");};
})();
