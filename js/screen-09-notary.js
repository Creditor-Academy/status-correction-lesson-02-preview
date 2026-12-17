(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:9,back:"screen-08-proofread.html",next:"screen-10-record.html",lock:"Go through all four steps to unlock Next"});
  var NM=["Show your ID","Print your name","Notary completes the block","The seal"];
  var FOC=[null,"a-by","a-not","a-not"];
  var DONE=["The notary checked Ethan's ID.","Ethan wrote the 17th day of December and printed Ethan James Walker on the By line.","The notary completed the block: Travis County, Texas, the 17th day of December, signature J. Morales, commission expires June 30, 2029.","The notary's seal is on the page."];
  var BASE="Ethan James Walker's printed Declaration at the notary's desk.";
  var pp=$("#pp"),tiles=CA.all(".ntile"),sn=$("#sn"),badge=$("#badge"),seal=$("#seal"),sum=$("#doc-sum"),live=$("#fill-live");
  var I={};["dy","mo","by","co","ns","nd","nm2","sg","ex"].forEach(function(k){I[k]=$("#ink-"+k);});
  var cur=-1,unlocked=-1,ready=false,busy=false,comp=[0,0,0,0];
  function paint(){tiles.forEach(function(t,i){var locked=!ready||i>unlocked||(busy&&i!==cur);CA.setLock(t,locked,locked?". Locked: "+(!ready?"listen to Daniel first.":"finish step "+i+" first."):comp[i]?". Done. Select to hear it again.":". Select to start this step.");
    t.classList.toggle("done",!!comp[i]&&i!==cur);t.classList.toggle("cur",i===cur&&busy);t.classList.toggle("next-up",!locked&&!comp[i]&&i!==cur);});}
  function render(){var g=function(id,m,sp,off){return CA.clipProg(P,id,m,sp,off);};
    badge.classList.toggle("on",g("s09_s0","id",.01)>=1);
    CA.setInk(I.dy,g("s09_s1","date",.7));CA.setInk(I.mo,g("s09_s1","date",.9,.7));CA.setInk(I.by,g("s09_s1","by",1.6));
    CA.setInk(I.co,g("s09_s2","cty",.7));CA.setInk(I.ns,g("s09_s2","cty",.6,.7));CA.setInk(I.nd,g("s09_s2","dt",.5));CA.setInk(I.nm2,g("s09_s2","dt",.7,.5));CA.setInk(I.sg,g("s09_s2","sig",1));CA.setInk(I.ex,g("s09_s2","exp",1));
    seal.classList.toggle("on",g("s09_s3","seal",.01)>=1);
    requestAnimationFrame(render);}
  P.register("s09_intro",{onEnd:function(){ready=true;unlocked=0;paint();CA.setRule("Select step 1: Show your ID");}});
  NM.forEach(function(n,i){P.register("s09_s"+i,{onEnd:function(){busy=false;comp[i]=1;if(unlocked<i+1)unlocked=Math.min(3,i+1);
    live.textContent="Step "+(i+1)+" done. "+DONE[i];sum.textContent=BASE+" "+DONE.slice(0,i+1).join(" ");cur=-1;paint();
    if(i<3)CA.setRule("Step "+(i+2)+" unlocked: "+NM[i+1]);
    else{CA.paperFocus(pp,null);CA.complete("All four steps done");CA.pose("assets/daniel-celebrate.webp","Daniel Brooks, your guide, giving a thumbs-up: the Declaration is notarized");}}});});
  tiles.forEach(function(t,i){t.onclick=function(){
    if(t.getAttribute("aria-disabled")==="true"){CA.setRule(!ready?"Listen to Daniel first":busy?"Listen to Daniel finish this step first":"Step "+(i+1)+" is locked. Finish step "+i+" first");CA.nudge();return;}
    cur=i;busy=true;sn.textContent=Math.max(+sn.textContent,i+1);paint();var el=FOC[i]&&document.getElementById(FOC[i]);CA.paperFocus(pp,el||null);
    CA.setRule("Listen to Daniel explain step "+(i+1));P.play("s09_s"+i);};});
  paint();CA.start("s09_intro");requestAnimationFrame(render);
})();
