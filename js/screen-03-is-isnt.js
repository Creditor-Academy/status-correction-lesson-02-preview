(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:3,back:"screen-02-recall.html",next:"screen-04-anatomy.html",lock:"Stamp all six statements to unlock Next"});
  var S=[["A notice you write yourself","is"],["A form a government office issues to you","isnt"],["The foundation for the rest of the packet","is"],["A way to refuse laws or obligations","isnt"],["Calm, lawful and affirming in tone","is"],["Guaranteed to be accepted by every agency","isnt"]];
  var slip=$("#slip"),stx=$("#stx"),sk=$("#sk"),mark=$("#mark"),sn=$("#sn"),bi=$("#st-is"),bn=$("#st-isnt"),live=$("#st-live");
  var i=0,ready=false,cnt={is:0,isnt:0};
  function paint(){[bi,bn].forEach(function(b){CA.setLock(b,!ready,ready?". Stamp statement "+(i+1)+".":". Locked until Daniel finishes.");});}
  function load(n){i=n;sn.textContent=n+1;sk.textContent="Statement "+(n+1);stx.textContent=S[n][0];mark.className="mark";mark.textContent="";slip.className="slip";}
  P.register("s03_intro",{marks:{slip:function(){CA.sayOn(slip);}},onEnd:function(){ready=true;paint();CA.setRule("Stamp statement 1: Is, or Isn\u2019t?");}});
  S.forEach(function(s,n){P.register("s03_r"+n,{onEnd:function(){
    var k=s[1];cnt[k]++;$("#n-"+k).textContent=cnt[k];$("#l-"+k).textContent=(k==="is"?"Is: ":"Isn\u2019t: ")+s[0].toLowerCase();
    slip.classList.add(k==="is"?"out-l":"out-r");
    if(n<5){setTimeout(function(){load(n+1);ready=true;paint();CA.setRule("Stamp statement "+(n+2)+": Is, or Isn\u2019t?");},CA.reduced()?0:450);}
    else{setTimeout(function(){sk.textContent="All six stamped";stx.textContent="The Declaration is your own calm, lawful notice, and the packet\u2019s foundation.";mark.className="mark";slip.className="slip";},CA.reduced()?0:450);
      CA.complete("All six statements stamped");CA.pose("assets/daniel-celebrate-l.webp","Daniel Brooks, your guide, giving a thumbs-up: all six statements are stamped");}}});});
  P.register("s03_w",{onEnd:function(){ready=true;paint();CA.setRule("Try the other stamp");}});
  function stamp(k,b){
    if(b.getAttribute("aria-disabled")==="true"){CA.setRule("Listen to Daniel first");CA.nudge();return;}
    ready=false;paint();
    if(k===S[i][1]){mark.textContent=k==="is"?"IS":"ISN\u2019T";mark.className="mark "+k;requestAnimationFrame(function(){mark.classList.add("on");});
      live.textContent="Correct. Statement "+(i+1)+(k==="is"?" is":" isn\u2019t")+" true of the Declaration.";CA.setRule("Listen to Daniel");P.play("s03_r"+i);}
    else{slip.classList.remove("wob");void slip.offsetWidth;slip.classList.add("wob");live.textContent="Not quite. Try the other stamp.";CA.setRule("Not quite. Listen to Daniel");P.play("s03_w");}
  }
  bi.onclick=function(){stamp("is",bi);};bn.onclick=function(){stamp("isnt",bn);};
  load(0);paint();CA.start("s03_intro");
})();
