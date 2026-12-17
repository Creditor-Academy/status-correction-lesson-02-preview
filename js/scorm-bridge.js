/* SCORM bridge for every lesson page. Inside the SCORM launcher (launch.html) the launcher owns the lesson state and the one LMS
   session: screen progress, the menu unlocks and the quiz score all come from it (and from the LMS), never from browser storage.
   Opened without the launcher, tracking is off and the quiz result cannot be carried to the certificate. */
(function(){
  var CA=window.CA;if(!CA)return;
  var L=null;
  try{if(window.parent&&window.parent!==window&&window.parent.CA_SCORM&&window.parent.CA_SCORM.isLauncher)L=window.parent.CA_SCORM;}catch(e){L=null;}
  function idx(){var p=location.pathname.split("/").pop()||"",pg=window.CA_PAGES||{};for(var k in pg){if(pg[k]===p)return +k;}return 0;}
  function call(fn,a){if(!L)return undefined;try{return L[fn].apply(L,a||[]);}catch(e){return undefined;}}
  CA.track={
    active:!!L,
    page:function(n){call("page",[n||idx()]);},
    done:function(n){call("screenDone",[n]);},
    quiz:function(score,pct,pass){call("quiz",[score,pct,pass]);},
    finish:function(){call("finish");}
  };
  if(L){
    CA.doneList=function(){var a=call("doneList");return Array.isArray(a)?a:[];};
    CA.markDone=function(i){call("screenDone",[i]);};
  }
  /* Quiz result: written to the launcher (which reports it to the LMS) and read back from the LMS score for the certificate. */
  CA.saveQuiz=function(score,pct,pass){
    CA.track.quiz(score,pct,pass);
    
  };
  CA.loadQuiz=function(){
    if(L){var q=call("getQuiz");return q||null;}
    
    return null;
  };
  if(L)CA.track.page();
})();
