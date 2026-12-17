(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:6,back:"screen-05-phrases.html",next:"screen-07-you-draft.html",lock:"Watch all five steps to unlock Next"});
  var ST=[["Check the ID","Ethan James Walker: first, middle and last name. That exact spelling goes everywhere.",null],
          ["The name line","Full name in upper and lower case: no capitals-only, no initials.","a-name"],
          ["The status statement","(Birth State) State born (demonym): a Texas State born Texan.","a-status"],
          ["The \u00a9 line","The same full name again, spelled exactly like the ID.","a-by"],
          ["Leave blanks, then print","Day, month, By line and notary block wait for the notary. Print every page.",null]];
  var DONE=["Ethan's ID reads Ethan James Walker.","The name line now reads: I, the living man, Ethan James Walker.","The status statement now reads: as a Texas State born Texan.","The name after the copyright symbol reads Ethan James Walker.","The day, month, By line and notary block stay blank. The draft is printed."];
  var BASE="Declaration of Political Status being drafted for the sample declarant Ethan James Walker, born in Texas.";
  var pp=$("#pp"),btn=$("#nextstep"),bt=$("#ns-t"),wh=$("#wn-h"),wp=$("#wn-p"),sn=$("#sn"),dots=CA.all(".dots li"),sum=$("#doc-sum"),live=$("#fill-live"),idn=$("#idname");
  var I={n1:$("#ink-n1"),st:$("#ink-st"),dm:$("#ink-dm"),n2:$("#ink-n2")};
  var cur=-1,ready=false,busy=false;
  function paint(){var lock=!ready||busy||cur>=4;CA.setLock(btn,lock);bt.textContent=cur>=4?"All 5 steps done":"Show step "+(cur+2);}
  function render(){
    CA.setInk(I.n1,CA.clipProg(P,"s06_s1","name",1.6));CA.setInk(I.st,CA.clipProg(P,"s06_s2","state",.9));CA.setInk(I.dm,CA.clipProg(P,"s06_s2","dem",.9));CA.setInk(I.n2,CA.clipProg(P,"s06_s3","name2",1.6));
    idn.classList.toggle("hl",P.current==="s06_s0"&&P.time>=window.CA_CLIPS.s06_s0.marks.id);
    var b4=(P.current==="s06_s4"&&P.time>=window.CA_CLIPS.s06_s4.marks.blank)||(cur>=4&&P.isDone("s06_s4")&&false);
    ["f-day","f-month","f-by","a-not"].forEach(function(id){var e=document.getElementById(id);if(e)e.classList.toggle("hl",!!b4);});
    requestAnimationFrame(render);}
  P.register("s06_intro",{onEnd:function(){ready=true;paint();CA.setRule("Select Show step 1");}});
  ST.forEach(function(s,i){P.register("s06_s"+i,{onEnd:function(){busy=false;dots[i].className="dn2";
    live.textContent="Step "+(i+1)+" done. "+DONE[i];sum.textContent=BASE+" "+DONE.slice(0,i+1).join(" ");
    if(i===1)$("#tk0").classList.add("on");if(i===3)$("#tk1").classList.add("on");
    if(i<4){paint();CA.setRule("Step "+(i+2)+" unlocked: select Show step "+(i+2));}
    else{paint();CA.paperFocus(pp,null);CA.all("#pp .f2.cur").forEach(function(f){f.classList.remove("cur");});wh.textContent="Ethan\u2019s draft is ready";wp.textContent="Printed, every name matches the ID, and the notary parts are still blank.";
      CA.complete("All five steps done");CA.pose("assets/daniel-celebrate.webp","Daniel Brooks, your guide, giving a thumbs-up: the draft is ready");}}});});
  function go(i){cur=i;busy=true;paint();sn.textContent=i+1;dots.forEach(function(d,j){if(j===i)d.className="on";});
    wh.textContent=(i+1)+" \u00b7 "+ST[i][0];wp.textContent=ST[i][1];
    CA.all("#pp .f2.cur").forEach(function(f){f.classList.remove("cur");});var el=ST[i][2]&&document.getElementById(ST[i][2]);if(el)el.classList.add("cur");
    CA.paperFocus(pp,el||null);CA.setRule("Listen to Daniel explain step "+(i+1));P.play("s06_s"+i);}
  btn.onclick=function(){if(btn.getAttribute("aria-disabled")==="true"){CA.setRule(!ready?"Listen to Daniel first":cur>=4?"All five steps are done":"Listen to Daniel finish this step first");CA.nudge();return;}go(cur+1);};
  paint();CA.start("s06_intro");requestAnimationFrame(render);
})();
