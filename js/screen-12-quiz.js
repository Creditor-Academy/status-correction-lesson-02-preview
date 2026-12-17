(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:12,back:"screen-11-scenario.html",next:"screen-13-certificate.html",lock:"Finish the quiz with 80% or higher to unlock Next"});
  var G={1:["Goal 1","What it is",3],2:["Goal 2","Its parts",4],3:["Goal 3","Drafting it",7],4:["Goal 4","Checking a draft",8],5:["Goal 5","At the notary",9],6:["Goal 6","Record and notice",10]};
  var Q=[{o:1,q:"Which phrase best describes the Declaration of Political Status, as the course presents it?",a:["A self-created lawful notice","A government-issued status certificate","A tax exemption form","A court order"],c:"a"},
         {o:2,q:"Which line on the template is the jurisdiction, or status, statement?",a:["\u201cAll Rights Reserved Without Prejudice\u201d","\u201c\u2026returned to my lawful birthright political status as a (Birth State) State born\u2026\u201d","\u201cWitness Verification by Public Notary\u201d","\u201cSo Autographed and so sealed this \u2026 day of \u2026\u201d"],c:"b"},
         {o:3,s:"Owen Patrick Hall was born in Colorado.",q:"How should his status statement read?",a:["\u201c\u2026as a Colorado State born New Mexican\u201d","\u201c\u2026as a COLORADO STATE BORN COLORADAN\u201d","\u201c\u2026as a Colorado State born Coloradan\u201d","\u201c\u2026as a United States born American\u201d"],c:"c"},
         {o:4,s:"Tyler is about to leave for the notary.",q:"Which draft is ready to take with him?",a:["Name in capitals, By line blank, year 2026","Full name in upper and lower case, By line blank, year 2025","Full name in upper and lower case, By line printed at home, year 2026","Full name in upper and lower case, By line blank, year 2026"],c:"d"},
         {o:5,s:"Ethan is at the notary\u2019s office with his ID and his printed Declaration.",q:"What happens there?",a:["He shows ID and prints his name while the notary watches; the notary completes the block","He signs in cursive, and the notary checks the wording","The notary writes Ethan\u2019s name for him","He leaves it with the notary to record"],c:"a"},
         {o:6,s:"David mails courtesy copies by certified mail and logs every receipt.",q:"Why does that matter, according to the course?",a:["It guarantees every agency accepts it","It creates a verifiable paper trail","It replaces recording with the County Recorder","It removes all tax obligations"],c:"b"}];
  var quiz=$("#quiz"),radios=CA.all(".opt input"),labs=CA.all(".opt"),check=$("#check"),ct=$("#check-t"),fb=$("#fb"),scen=$("#scen"),qh=$("#q-h"),opts=$("#opts"),qn=$("#qn"),qo=$("#qo");
  var qsec=$("#qsec"),res=$("#res"),g=$("#g");
  var n=0,ready=false,phase="ask",ans=[];
  function sel(){return document.querySelector(".opt input:checked");}
  function setOptions(on){quiz.classList.toggle("locked",!on);radios.forEach(function(r){r.disabled=!on;});}
  function load(i){n=i;phase="ask";ready=false;var q=Q[i];
    qn.textContent="Question "+(i+1)+" of 6";qo.innerHTML=G[q.o][0]+" &middot; "+G[q.o][1];
    if(q.s){scen.hidden=false;$("#scen-t").textContent=q.s;}else scen.hidden=true;
    qh.textContent=q.q;labs.forEach(function(l,j){l.className="opt";l.querySelector(".ot").textContent=q.a[j];});
    radios.forEach(function(r){r.checked=false;});setOptions(false);[scen,qh,opts].forEach(function(e){e.classList.add("pre-v");});
    ct.textContent="Check answer";check.setAttribute("aria-disabled","true");fb.textContent="";fb.className="fb";
    CA.pose("assets/daniel-think.webp","Daniel Brooks, your guide, thinking with a hand on his chin while he reads the question");g.classList.remove("wide");
    CA.setRule("Listen to Daniel read question "+(i+1));
    setTimeout(function(){scen.classList.remove("pre-v");qh.classList.remove("pre-v");},CA.reduced()?0:250);
    P.play("s12_q"+(i+1));}
  for(var i=1;i<=6;i++)(function(i){
    P.register("s12_q"+i,{marks:{scen:function(){scen.classList.remove("pre-v");CA.sayOn(scen);},q:function(){qh.classList.remove("pre-v");CA.sayOn(qh);}},
      onEnd:function(){[scen,qh,opts].forEach(function(e){e.classList.remove("pre-v");});CA.sayOn(null);ready=true;setOptions(true);CA.setRule("Options unlocked: choose one, then select Check answer");}});
    ["a","b","c","d"].forEach(function(k){P.register("s12_q"+i+k,{onEnd:function(){phase="next";check.removeAttribute("aria-disabled");
      ct.textContent=i<6?"Next question":"See your results";CA.setRule(i<6?"Select Next question":"Select See your results");}});});
  })(i);
  radios.forEach(function(r){r.onchange=function(){if(!ready||phase!=="ask")return;check.removeAttribute("aria-disabled");CA.setRule("Select Check answer");};});
  check.onclick=function(){
    if(check.getAttribute("aria-disabled")==="true"){CA.setRule(phase==="fb"?"Listen to Daniel's feedback first":ready?"Choose an answer first":"Listen to Daniel read the question first");CA.nudge();return;}
    if(phase==="next"){if(n<5)load(n+1);else results();return;}
    var r=sel();if(!r){CA.setRule("Choose an answer first");CA.nudge();return;}
    var q=Q[n],v=r.value,ok=v===q.c;ans[n]=ok;phase="fb";setOptions(false);check.setAttribute("aria-disabled","true");
    $("#o-"+q.c).classList.add("right");if(!ok)r.closest(".opt").classList.add("wrong");
    fb.textContent=ok?"Correct.":"Not quite. The correct answer is "+q.c.toUpperCase()+".";fb.className="fb "+(ok?"good":"bad");
    if(ok)CA.pose("assets/daniel-celebrate.webp","Daniel Brooks, your guide, giving a thumbs-up for the correct answer");
    else{CA.pose("assets/daniel-explain.webp","Daniel Brooks, your guide, explaining the correct answer");}
    CA.setRule("Listen to Daniel's feedback");P.play("s12_q"+(n+1)+v);};
  function results(){
    var score=ans.filter(Boolean).length,pct=Math.round(score/6*100),pass=pct>=80;
    CA.saveQuiz(score,pct,pass);
    qsec.hidden=true;res.hidden=false;
    $("#res-h").textContent=pass?"You passed!":"Not quite there yet";
    var dial=$("#dial");dial.className="dial "+(pass?"pass":"fail");dial.setAttribute("aria-label","Score "+pct+" percent, "+score+" of 6 correct. Pass mark 80 percent.");
    $("#d-p").textContent=pct+"%";$("#d-s").textContent=score+" of 6 correct";
    requestAnimationFrame(function(){$("#d-fg").style.strokeDashoffset=(314.16*(1-score/6)).toFixed(1);});
    var st=$("#res-st");st.textContent=pass?"Pass mark: 80%. You\u2019re ready for your certificate.":"Pass mark: 80%. Review the goals marked below, then retake.";st.className="res-st "+(pass?"pass":"fail");
    var by={};Q.forEach(function(q,j){by[q.o]=by[q.o]||[0,0];by[q.o][1]++;if(ans[j])by[q.o][0]++;});
    $("#bd").innerHTML=Object.keys(G).map(function(o){var b=by[o],ok=b[0]===b[1];
      return '<li class="'+(ok?"":"miss")+'"><span class="bi" aria-hidden="true">'+(ok?"\u2713":"!")+'</span><span class="bt">'+G[o][0]+": "+G[o][1]+" \u00b7 "+b[0]+" of "+b[1]+'</span>'+(ok?'<span class="sr-only">correct</span>':'<a href="'+window.CA_PAGES[G[o][2]]+'">Review<span class="sr-only"> '+G[o][1]+'</span></a>')+'</li>';}).join("");
    $("#res-act").hidden=pass;
    CA.pose(pass?"assets/daniel-celebrate.webp":"assets/daniel-explain.webp",pass?"Daniel Brooks, your guide, giving a thumbs-up for passing the quiz":"Daniel Brooks, your guide, encouraging you to review and retake the quiz");
    setTimeout(function(){$("#res-h").focus({preventScroll:true});},60);
    CA.setRule(pass?"Listen to Daniel":"Listen to Daniel, then review or retake");
    P.play(pass?"s12_pass":"s12_fail");}
  P.register("s12_pass",{onEnd:function(){CA.complete("You passed! Next is unlocked");}});
  P.register("s12_fail",{onEnd:function(){CA.setRule("Review the goals marked, or select Retake quiz");}});
  $("#retake").onclick=function(){ans=[];res.hidden=true;qsec.hidden=false;$("#d-fg").style.strokeDashoffset="314.16";load(0);setTimeout(function(){qh.setAttribute("tabindex","-1");qh.focus({preventScroll:true});},60);};
  setTimeout(function(){load(0);},CA.reduced()?100:450);
})();
