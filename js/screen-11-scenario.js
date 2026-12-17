(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:11,back:"screen-10-record.html",next:"screen-12-quiz.html",lock:"Help Marcus with all three decisions to unlock Next"});
  var D=[{s:"The night before his notary visit, Marcus wants to save time. What should he do with the By line?",img:["assets/l2/marcus.jpg","Marcus Bell at his kitchen table, holding his printed Declaration and a pen"],
          o:["Print his name on it tonight","Leave it blank until he\u2019s with the notary","Sign it in cursive tonight"],best:"b",
          f:{a:"Not quite: the notary has to watch him fill it in.",b:"Good call: blank until he\u2019s with the notary, then he prints his name.",c:"Not quite: he prints, he doesn\u2019t sign, and only in front of the notary."},okImg:["assets/l2/l2-notary.jpg","Marcus at the notary\u2019s desk, handing over his ID"]},
         {s:"His Declaration is recorded, and he has certified copies. How should he send the courtesy copies?",img:["assets/l2/l2-recorder.jpg","Marcus at the County Recorder\u2019s counter while a clerk stamps his document"],
          o:["Regular mail, no receipt","Email a photo of it","Certified mail, a Certificate of Service, and a log"],best:"c",
          f:{a:"Not quite: regular mail leaves no proof of when it arrived.",b:"Not quite: the course sends copies by certified or registered mail.",c:"Exactly: certified mail, a Certificate of Service and a log."},okImg:["assets/l2/l2-mail.jpg","Envelopes with green certified mail receipt cards at a post office counter"]},
         {s:"At a cafe, a friend says every agency now has to accept his recorded Declaration. Which reply fits the course?",img:["assets/l2/l2-friends.jpg","Marcus at a cafe table talking with a friend, a folder with his Declaration between them"],
          o:["\u201cRight, acceptance is guaranteed now.\u201d","\u201cIt\u2019s my notice on record. Nothing guarantees it.\u201d","\u201cOnly if the notary approved the wording.\u201d"],best:"b",
          f:{a:"That\u2019s the over-claim the course warns against.",b:"That\u2019s it: notice on the record, with proof. No guarantee, no override.",c:"Not quite: the notary verifies identity, not the wording."}}];
  var sit=$("#sit"),opts=$("#opts"),ob=CA.all(".sco"),scf=$("#scf"),fb=$("#fb"),sb=$("#scbtn"),sbt=$("#scbtn-t"),img=$("#scimg"),dn=$("#dn");
  var d=-1,ready=false,state="";
  function setImg(a){img.src=a[0];img.alt=a[1];}
  function paint(){ob.forEach(function(b){var lock=!ready;CA.setLock(b,lock,lock?". Locked until Daniel finishes.":". Select to choose this for Marcus.");});}
  function show(n){d=n;ready=false;state="";dn.textContent=n+1;setImg(D[n].img);sit.textContent=D[n].s;sit.classList.remove("pre-v");opts.classList.remove("pre-v");
    ob.forEach(function(b,j){b.className="sco";b.querySelector(".sot").textContent=D[n].o[j];});scf.hidden=true;sb.hidden=false;paint();
    CA.setRule("Listen to decision "+(n+1));P.play("s11_d"+n);}
  P.register("s11_intro",{onEnd:function(){show(0);}});
  D.forEach(function(x,n){
    P.register("s11_d"+n,{onEnd:function(){ready=true;paint();CA.setRule("Choose what Marcus should do");}});
    ["a","b","c"].forEach(function(k){P.register("s11_d"+n+k,{onEnd:function(){
      CA.setLock(sb,false);
      if(k===x.best){if(n<2){CA.setRule("Select Continue to decision "+(n+2));}else{CA.setLock(sb,true);sb.hidden=true;CA.complete("Marcus is on track");CA.pose("assets/daniel-celebrate-l.webp","Daniel Brooks, your guide, giving a thumbs-up: Marcus is on track");}}
      else CA.setRule("Select Try this decision again");}});});
  });
  ob.forEach(function(b){b.onclick=function(){
    if(b.getAttribute("aria-disabled")==="true"){CA.setRule(state?"Listen to Daniel first":"Listen to Daniel read the decision first");CA.nudge();return;}
    var k=b.dataset.k,x=D[d];ready=false;paint();state=k;
    b.classList.add(k===x.best?"right":"wrong");fb.textContent=x.f[k];fb.className="fb2 "+(k===x.best?"good":"bad");
    sbt.textContent=k===x.best?(d<2?"Continue to decision "+(d+2):"Done"):"Try this decision again";CA.setLock(sb,true);scf.hidden=false;
    if(k===x.best&&x.okImg)setImg(x.okImg);
    CA.setRule("Listen to what happens");P.play("s11_d"+d+k);};});
  sb.onclick=function(){if(sb.getAttribute("aria-disabled")==="true"){CA.setRule(CA.completed?"All three decisions are done":"Listen to Daniel first");CA.nudge();return;}
    var x=D[d];if(state===x.best){show(d+1);}else{show(d);}
    var f=ob[0];setTimeout(function(){sit.focus&&sit.setAttribute("tabindex","-1");sit.focus({preventScroll:true});},50);};
  paint();CA.start("s11_intro");
})();
