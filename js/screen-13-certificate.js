(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:13,back:"screen-12-quiz.html",next:null,lock:"Create your certificate to finish the lesson"});
  var lis=CA.all(".tk li"),tn=$("#tn"),sum=$("#sum"),cs=$("#certsec"),nm=$("#nm"),mk=$("#mk"),msg=$("#nm-msg"),cert=$("#cert");
  var q=CA.loadQuiz();
  var passed=!!(q&&q.pass),lit=0;
  function on(i){return function(){lis[i].classList.add("in");CA.sayOn(lis[i]);lit=Math.max(lit,i+1);tn.textContent=lit;};}
  P.register("s13_recap",{marks:{t0:on(0),t1:on(1),t2:on(2),t3:on(3),t4:on(4),name:function(){CA.sayOn(null);}},
    onEnd:function(){lis.forEach(function(l){l.classList.add("in");});tn.textContent=5;sum.hidden=true;cs.hidden=false;
      $("#nb-pass").hidden=!passed;$("#nb-fail").hidden=passed;var cp=$("#cprev");cp.classList.toggle("locked",!passed);$("#cprev-tag").innerHTML=passed?CA.svg("seal")+"Ready for your name":CA.svg("lock")+"Locked until you pass the quiz";
      setTimeout(function(){$("#cert-h").focus({preventScroll:true});},60);
      if(passed){nm.disabled=false;CA.setRule("Type your name, then select Create my certificate");}
      else{CA.lockNext("Pass the final quiz to unlock your certificate");CA.setRule("Pass the final quiz to unlock your certificate");}}});
  P.register("s13_cert",{onEnd:function(){CA.complete("Lesson complete! Select Finish to complete the lesson");$("#b-next .ico").innerHTML=CA.svg("check");}});
  /* Finish: marks the lesson complete (SCORM when launched from an LMS), then shows the done message. */
  var fin=$("#fin"),finOk=$("#fin-ok"),finished=false,nb=$("#b-next");
  nb.onclick=function(){if(this.getAttribute("aria-disabled")==="true"){CA.nudge();return;}finish();};
  function finish(){if(finished){showFin();return;}finished=true;P.stop();CA.sayOn(null);if(CA.track)CA.track.finish();
    CA.markDone(13);CA.setRule("Lesson complete");nb.querySelector(".ico").innerHTML=CA.svg("check");showFin();}
  function showFin(){fin.hidden=false;fin.classList.add("on");setTimeout(function(){$("#fin-h").focus({preventScroll:true});},60);}
  function hideFin(){fin.hidden=true;fin.classList.remove("on");nb.focus({preventScroll:true});}
  finOk.onclick=hideFin;
  fin.addEventListener("keydown",function(e){if(e.key==="Escape"){hideFin();}if(e.key==="Tab"){e.preventDefault();(document.activeElement===finOk?$("#fin-h"):finOk).focus();}});
  nm.disabled=true;
  nm.addEventListener("input",function(){var ok=nm.value.trim().length>0;CA.setLock(mk,!ok);if(ok)msg.textContent="";});
  nm.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();mk.click();}});
  mk.onclick=function(){var v=nm.value.trim();
    if(!passed||nm.disabled){CA.nudge();return;}
    if(!v){msg.textContent="Type your name first.";nm.focus();return;}
    $("#c-n").textContent=v;var d=new Date();$("#c-d").textContent=d.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
    $("#c-sc").textContent="Final quiz: "+q.pct+"%";
    $("#namebox").hidden=true;$("#cprev").hidden=true;cert.hidden=false;cert.setAttribute("tabindex","-1");setTimeout(function(){cert.focus({preventScroll:true});},60);
    CA.setRule("Listen to Daniel");CA.pose("assets/daniel-wave.webp","Daniel Brooks, your guide, smiling and waving goodbye until Lesson 3");P.play("s13_cert");};
  $("#print").onclick=function(){window.print();};
  CA.setLock(mk,true);CA.start("s13_recap");
})();
