(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:7,back:"screen-06-draft-demo.html",next:"screen-08-proofread.html",lock:"Fill all four blanks to unlock Next"});
  var B=[{l:"Name line",o:["RYAN MICHAEL ORTIZ","Ryan Michael Ortiz","Ryan M. Ortiz"],c:1},
         {l:"Birth state",o:["New Mexico","United States","Arizona"],c:2},
         {l:"Word for someone from Arizona",o:["Arizonan","New Mexican","American"],c:0},
         {l:"Name after the \u00a9",o:["Ryan Ortiz","R. M. Ortiz","Ryan Michael Ortiz"],c:2}];
  var pp=$("#pp"),chl=$("#chl"),ob=CA.all(".opt2"),fb=$("#fb"),count=$("#count"),live=$("#fill-live"),sum=$("#doc-sum");
  var i=0,ready=false,filled=0;
  function field(n){return $("#f-b"+n);}
  function paint(){ob.forEach(function(b){CA.setLock(b,!ready,ready?". Select to write this in the blank.":". Locked until Daniel finishes.");});count.innerHTML="<b>"+filled+"</b> of 4 filled";count.classList.toggle("all",filled===4);}
  function load(n){i=n;chl.textContent="Blank "+(n+1)+" of 4 \u00b7 "+B[n].l;ob.forEach(function(b,j){b.className="opt2";b.querySelector(".ot2").textContent=B[n].o[j];b.hidden=false;});
    CA.all("#pp .f2.cur").forEach(function(f){f.classList.remove("cur");});field(n).classList.add("cur");CA.paperFocus(pp,field(n));}
  P.register("s07_intro",{onEnd:function(){ready=true;paint();CA.setRule("Choose what goes in blank 1: the name line");}});
  B.forEach(function(x,n){
    P.register("s07_r"+n,{onEnd:function(){
      if(n<3){load(n+1);ready=true;paint();CA.setRule("Choose what goes in blank "+(n+2)+": "+B[n+1].l.toLowerCase());fb.textContent="";fb.className="fb3";}
      else{ready=false;paint();CA.paperFocus(pp,null);ob.forEach(function(b){b.hidden=true;});chl.textContent="All four blanks filled";fb.textContent="Ryan\u2019s draft matches his ID and is ready for the notary.";fb.className="fb3 good";
        CA.complete("All four blanks filled");CA.pose("assets/daniel-celebrate.webp","Daniel Brooks, your guide, giving a thumbs-up: Ryan\u2019s draft is ready");}}});
    P.register("s07_w"+n,{onEnd:function(){ob.forEach(function(b){b.classList.remove("wrong");});ready=true;paint();CA.setRule("Try again: choose what goes in blank "+(n+1));}});
  });
  ob.forEach(function(b,j){b.onclick=function(){
    if(b.getAttribute("aria-disabled")==="true"){CA.setRule("Listen to Daniel first");CA.nudge();return;}
    var x=B[i];ready=false;paint();
    if(j===x.c){b.classList.add("right");var f=field(i),ink=$("#ink-b"+i);ink.textContent=x.o[j];f.classList.remove("cur");f.classList.add("ok2");CA.setInk(ink,0);CA.inkTo(ink,900);filled++;paint();
      if(i===0)$("#tk0").classList.add("on");if(i===3)$("#tk1").classList.add("on");
      fb.textContent="Right: "+x.o[j]+".";fb.className="fb3 good";live.textContent="Blank "+(i+1)+" filled: "+x.o[j]+".";sum.textContent=sum.textContent.split(" Filled so far:")[0]+" Filled so far: "+filled+" of 4.";
      CA.setRule("Listen to Daniel");P.play("s07_r"+i);}
    else{b.classList.add("wrong");fb.textContent="Not quite. Listen to Daniel\u2019s hint.";fb.className="fb3 bad";CA.setRule("Not quite. Listen to Daniel");P.play("s07_w"+i);}};});
  load(0);paint();CA.start("s07_intro");
})();
