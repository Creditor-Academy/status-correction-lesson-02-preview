(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:8,back:"screen-07-you-draft.html",next:"screen-09-notary.html",lock:"Find all four errors to unlock Next"});
  var E={e0:["Name in ALL CAPS","Fix: Tyler Scott Reed"],e1:["\u201cNew Mexican\u201d leftover","Fix: Georgia State born Georgian"],e2:["Year 2025","Fix: 2026"],e3:["By line filled in at home","Fix: leave it blank for the notary"]};
  var hits=CA.all(".hit"),slots=CA.all(".errs li"),count=$("#count"),hint=$("#hint"),fb=$("#fb");
  var ready=false,found=[],busy=false;
  function paint(){hits.forEach(function(h){var k=h.dataset.h,isF=found.indexOf(k)>=0;CA.setLock(h,!ready||busy);
      h.querySelector(".hs").textContent=isF?" (error found: "+E[k][0]+")":(!ready||busy)?" (locked until Daniel finishes)":"";});
    CA.setLock(hint,!ready||busy||found.length>=4);count.innerHTML="<b>"+found.length+"</b> of 4 found";count.classList.toggle("all",found.length===4);}
  P.register("s08_intro",{onEnd:function(){ready=true;paint();CA.setRule("Select anything on the page that looks wrong");}});
  ["e0","e1","e2","e3"].forEach(function(k){P.register("s08_"+k,{onEnd:function(){busy=false;
    if(found.length>=4){paint();CA.setRule("Listen to Daniel");busy=true;P.play("s08_done");}else{paint();CA.setRule((4-found.length)+" left to find");}}});});
  P.register("s08_ok",{onEnd:function(){busy=false;paint();CA.setRule((4-found.length)+" left to find");}});
  P.register("s08_hint",{onEnd:function(){busy=false;paint();CA.all(".hit.pulse2").forEach(function(h){h.classList.remove("pulse2");});CA.setRule((4-found.length)+" left to find");}});
  P.register("s08_done",{onEnd:function(){busy=false;ready=false;paint();CA.complete("All four errors found");CA.pose("assets/daniel-celebrate.webp","Daniel Brooks, your guide, giving a thumbs-up: all four errors are found");}});
  hits.forEach(function(h){h.onclick=function(){
    if(h.getAttribute("aria-disabled")==="true"){CA.setRule(!ready&&found.length<4?"Listen to Daniel first":found.length>=4?"All four errors are found":"Listen to Daniel finish first");CA.nudge();return;}
    var k=h.dataset.h;
    if(h.dataset.kind==="err"){if(found.indexOf(k)>=0){CA.setRule("Already found. "+(4-found.length)+" left");return;}
      found.push(k);h.classList.add("found");var s=slots[found.length-1];s.className="ok";s.querySelector(".et").innerHTML=E[k][0]+'<span class="fix">'+E[k][1]+'</span>';
      fb.textContent="Error found: "+E[k][0]+". "+E[k][1]+".";busy=true;paint();CA.setRule("Good catch. Listen to Daniel");P.play("s08_"+k);}
    else{h.classList.add("fine");setTimeout(function(){h.classList.remove("fine");},1600);fb.textContent="That part looks fine.";busy=true;paint();CA.setRule("That part looks fine");P.play("s08_ok");}};});
  hint.onclick=function(){if(hint.getAttribute("aria-disabled")==="true"){CA.setRule(found.length>=4?"All four errors are found":"Listen to Daniel first");CA.nudge();return;}
    busy=true;paint();CA.setRule("Listen to Daniel\u2019s hint");P.play("s08_hint");};
  paint();CA.start("s08_intro");
})();
