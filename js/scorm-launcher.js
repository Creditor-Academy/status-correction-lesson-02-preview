/* SCORM 1.2 launcher for Status Correction, Lesson 2.
   launch.html is the one SCO page. It finds the LMS API (this window, its parent chain, then the opener chain), owns the single
   LMSInitialize ... LMSFinish session, and loads the 13 lesson screens in an inner frame. The screens report progress through
   scorm-bridge.js. With no API found, everything still runs on its own and nothing throws. */
(function(){
  "use strict";
  var PASS_MARK=80;
  /* Status written when Finish is pressed after a pass. "passed" because the lesson has a scored quiz with an 80% mastery score;
     change to "completed" if the LMS tracks completion separately from passing. */
  var FINISH_STATUS="passed";
  var PAGES=window.CA_PAGES||{1:"welcome-brand.html"},TITLES=window.CA_SCREENS||[];
  var started=Date.now(),api=null,inited=false,exited=false;
  var S={done:[],quiz:null,passedEver:false,finished:false,loc:1,status:""};
  var errors=[];

  /* ---------- API discovery ---------- */
  function look(win){
    for(var n=0;n<20&&win;n++){
      try{if(win.API&&typeof win.API.LMSInitialize==="function")return win.API;}catch(e){}
      var p=null;try{p=win.parent;}catch(e2){}
      if(!p||p===win)break;win=p;
    }
    return null;
  }
  function findAPI(){
    var a=look(window);
    if(!a){try{if(window.opener&&!window.opener.closed)a=look(window.opener);}catch(e){}}
    if(!a){try{if(window.top&&window.top.opener&&!window.top.opener.closed)a=look(window.top.opener);}catch(e){}}
    return a;
  }
  function ok(r){return r===true||r==="true"||r==="True"||r===1;}
  function note(what){var c="";try{c=api.LMSGetLastError();}catch(e){}errors.push(what+" (error "+c+")");}
  function get(k){if(!inited)return "";try{var v=api.LMSGetValue(k);return v==null?"":String(v);}catch(e){return "";}}
  function set(k,v){if(!inited)return false;try{var r=ok(api.LMSSetValue(k,String(v)));if(!r)note("set "+k);return r;}catch(e){errors.push("set "+k+" threw");return false;}}
  function commit(){if(!inited)return;try{if(!ok(api.LMSCommit("")))note("commit");}catch(e){errors.push("commit threw");}}

  function addDone(n){n=+n;if(n>=1&&n<=13&&S.done.indexOf(n)<0)S.done.push(n);}

  /* ---------- suspend data (kept short: SCORM 1.2 allows 4096 characters) ---------- */
  function pack(){return JSON.stringify({v:1,d:S.done.slice().sort(function(a,b){return a-b;}),q:S.quiz?[S.quiz.score,S.quiz.pct,S.quiz.pass?1:0]:0,p:S.passedEver?1:0,f:S.finished?1:0});}
  function unpack(s){
    var o=null;try{o=JSON.parse(s);}catch(e){return false;}
    if(!o||o.v!==1||!Array.isArray(o.d))return false;
    o.d.forEach(addDone);
    if(Array.isArray(o.q)&&o.q.length===3)S.quiz={score:+o.q[0],pct:+o.q[1],pass:!!o.q[2]};
    S.passedEver=!!o.p;S.finished=!!o.f;return true;
  }
  /* ---------- reporting ---------- */
  function setStatus(s){
    if((S.status==="passed"||S.status==="completed")&&(s==="incomplete"||s==="failed"))return;
    if(set("cmi.core.lesson_status",s))S.status=s;
  }
  function save(){
    set("cmi.core.lesson_location",String(S.loc));
    set("cmi.suspend_data",pack());
    commit();
  }
  function hms(ms){var t=Math.max(0,Math.round(ms/1000)),h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;function p(x){return (x<10?"0":"")+x;}return (h<10?"0":"")+h+":"+p(m)+":"+p(s);}

  var API_OUT={
    isLauncher:true,
    doneList:function(){return S.done.slice();},
    /* The quiz result for the certificate: the score the LMS holds (cmi.core.score.raw), else what this session reported. */
    getQuiz:function(){
      var raw=get("cmi.core.score.raw"),pct=parseFloat(raw);
      if(inited&&raw!==""&&!isNaN(pct)){pct=Math.round(pct);return {score:S.quiz?S.quiz.score:Math.round(pct/100*6),pct:pct,pass:pct>=PASS_MARK};}
      return S.quiz?{score:S.quiz.score,pct:S.quiz.pct,pass:S.quiz.pass}:null;
    },
    page:function(n){n=+n;if(n>=1&&n<=13){S.loc=n;save();}},
    screenDone:function(n){addDone(n);save();},
    quiz:function(score,pct,pass){
      S.quiz={score:score,pct:pct,pass:!!pass};
      set("cmi.core.score.min","0");set("cmi.core.score.max","100");set("cmi.core.score.raw",String(pct));
      if(pct>=PASS_MARK){S.passedEver=true;setStatus("passed");}else setStatus("failed");
      save();
    },
    finish:function(){
      S.finished=true;addDone(13);
      if(S.passedEver)setStatus(FINISH_STATUS);
      set("cmi.core.exit","");
      save();
    },
    get hasAPI(){return !!api;},
    get state(){return S;},
    get errors(){return errors.slice();}
  };
  window.CA_SCORM=API_OUT;

  /* ---------- session end ---------- */
  function exit(){
    if(exited)return;exited=true;
    try{
      if(inited){
        save();
        set("cmi.core.exit",S.finished?"":"suspend");
        set("cmi.core.session_time",hms(Date.now()-started));
        commit();
        api.LMSFinish("");
      }
    }catch(e){}
  }
  /* pagehide + beforeunload end the session. The "unload" event is not used: browsers are retiring it (it logs a permissions-policy error). */
  window.addEventListener("pagehide",exit);
  window.addEventListener("beforeunload",exit);
  document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"&&inited&&!exited){try{save();}catch(e){}}});

  /* ---------- start ---------- */
  var frame=document.getElementById("lesson"),box=document.getElementById("resume");
  function open(n){
    frame.hidden=false;box.hidden=true;S.loc=n;
    frame.src=PAGES[n]||PAGES[1];
  }
  function begin(){
    api=findAPI();
    if(api){try{inited=ok(api.LMSInitialize(""));}catch(e){inited=false;}if(!inited)api=null;}
    var status="",loc=0;
    if(inited){
      status=get("cmi.core.lesson_status");S.status=status==="not attempted"||status==="browsed"?"":status;
      var entry=get("cmi.core.entry"),sd=get("cmi.suspend_data");
      loc=parseInt(get("cmi.core.lesson_location"),10)||0;
      if(sd&&(entry==="resume"||loc>0))unpack(sd);
      if(S.status==="passed"||S.status==="completed")S.passedEver=S.passedEver||S.status==="passed"||!!(S.quiz&&S.quiz.pass);
      if(S.status!=="passed"&&S.status!=="completed")setStatus("incomplete");
      set("cmi.core.exit","suspend");
    }
    var top=0;S.done.forEach(function(n){top=Math.max(top,n);});
    var resumeAt=loc>=1&&loc<=13?Math.min(loc,top+1):0;
    if(resumeAt>1){
      save();
      var t=TITLES[resumeAt-1]||("Screen "+resumeAt);
      document.getElementById("resume-where").textContent="You left off on screen "+resumeAt+" of 13: "+t+". Screens you already completed stay open in the Menu.";
      frame.hidden=true;box.hidden=false;
      document.getElementById("resume-go").onclick=function(){open(resumeAt);};
      document.getElementById("resume-new").onclick=function(){
        S.done=[];S.quiz=null;S.finished=false;
        open(1);save();
      };
      setTimeout(function(){document.getElementById("resume-go").focus();},50);
    }else{
      open(1);save();
    }
  }
  begin();
})();
