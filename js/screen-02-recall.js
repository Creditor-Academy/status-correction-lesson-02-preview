(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:2,back:"welcome-brand.html",next:"screen-03-is-isnt.html",lock:"Flip all three cards, one after another, to unlock Next"});
  var Q=["Which document starts every packet?","Which three steps does every document follow?","What does the notary verify?"];
  var A=["The Declaration of Political Status.","Draft, then notarize, then record.","Who is signing, not what the document says."];
  var cards=CA.all(".flip"),fs=CA.all(".fs"),live=CA.all("[id^=fa]"),count=$("#count");
  var unlocked=-1,intro=false,comp=[false,false,false],playing=-1;
  function paint(){cards.forEach(function(c,i){
    var isPlay=playing===i,locked=i>unlocked||(playing>=0&&!isPlay);
    CA.setLock(c,locked);c.classList.toggle("next-up",!locked&&!comp[i]&&!isPlay&&intro);c.classList.toggle("think",isPlay&&!c.classList.contains("flipped"));
    var ic,tx;
    if(isPlay){ic="clock";tx=c.classList.contains("flipped")?"Listen to Daniel":"Think of your answer\u2026";}
    else if(locked){ic="lock";tx=!intro?"Locked \u00b7 listen to Daniel first":(i>unlocked?"Locked \u00b7 flip card "+i+" first":"Locked \u00b7 Daniel is talking");}
    else if(comp[i]){ic="check";tx="Done \u00b7 select to hear it again";}
    else{ic="replay";tx="Think, then select to flip";}
    fs[i].innerHTML=CA.svg(ic)+'<span class="fst">'+tx+'</span>';
    c.removeAttribute("aria-label");var fl=c.classList.contains("flipped");c.querySelector(".front").setAttribute("aria-hidden",fl?"true":"false");if(fl)c.querySelector(".back").removeAttribute("aria-hidden");else c.querySelector(".back").setAttribute("aria-hidden","true");
  });var n=comp.filter(Boolean).length;count.innerHTML="<b>"+n+"</b> of 3 flipped";count.classList.toggle("all",n===3);}
  function flipNow(i){var c=cards[i];c.classList.add("flipped");c.querySelector(".back").removeAttribute("aria-hidden");live[i].textContent="Answer: "+A[i];paint();}
  P.register("s02_intro",{onEnd:function(){intro=true;if(unlocked<0)unlocked=0;paint();CA.setRule("Card 1 unlocked: think, then flip it");}});
  [0,1,2].forEach(function(i){P.register("s02_c"+i,{marks:{ans:function(){flipNow(i);}},onEnd:function(){
    playing=-1;comp[i]=true;flipNow(i);if(unlocked<i+1)unlocked=i+1;paint();
    if(i<2)CA.setRule("Card "+(i+2)+" unlocked: think, then flip it");
    else{CA.complete("All three cards flipped");CA.pose("assets/daniel-celebrate-l.webp","Daniel Brooks, your guide, giving a thumbs-up: all three cards are done");}}});});
  cards.forEach(function(c,i){c.onclick=function(){
    if(c.getAttribute("aria-disabled")==="true"){CA.setRule(!intro?"Listen to Daniel first":playing>=0?"Listen to Daniel finish first":"Card "+(i+1)+" is locked. Flip card "+i+" first");CA.nudge();return;}
    playing=i;paint();CA.setRule("Think first. Daniel flips the card");P.play("s02_c"+i);};});
  paint();CA.start("s02_intro");
})();
