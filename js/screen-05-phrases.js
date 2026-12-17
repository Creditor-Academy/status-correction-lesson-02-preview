(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:5,back:"screen-04-anatomy.html",next:"screen-06-draft-demo.html",lock:"Decode all four phrases to unlock Next"});
  var PH=[["the living man","I, <mark>the living man</mark>, First Middle Last, affirm and declare that I have returned&hellip;","You, the flesh-and-blood person: the course separates you from the ALL-CAPS name, which it calls a legal fiction.","Living man"],
          ["lawful birthright political status","&hellip;returned to my <mark>lawful birthright political status</mark> as a (Birth State) State born (demonym)&hellip;","The standing the course says you hold by being born in your state: Lesson 1&rsquo;s American State National goal.","Birthright status"],
          ["under penalty of perjury","This I declare and affirm <mark>under penalty of perjury</mark> under the public law of The United States of America.","A serious promise that what you wrote is true. Double-check every name, place and date before the notary.","Perjury"],
          ["All Rights Reserved Without Prejudice","By: ________ &copy;First Middle Last &middot; <mark>All Rights Reserved Without Prejudice</mark>","The course&rsquo;s reservation under the autograph line: you aren&rsquo;t giving up any rights by completing the document.","Rights reserved"]];
  var dp=$("#dp"),dx=$("#dx"),dm=$("#dm"),dmt=$("#dmt"),dmk=$("#dmk"),btn=$("#dbtn"),bt=$("#dbt"),pn=$("#pn"),tabs=CA.all("#ptabs li");
  var shown=0,decoded=-1,ready=false,busy=false;
  function showPhrase(n){shown=n;pn.textContent=n+1;dp.innerHTML="&ldquo;"+PH[n][0]+"&rdquo;";dx.innerHTML=PH[n][1];dm.className="dc-m wait";dmk.textContent="What the course means";dmt.textContent="Daniel decodes this phrase when you select Decode.";}
  function paint(){var done=decoded>=3,lock=!ready||busy||done;CA.setLock(btn,lock);
    bt.textContent=done?"All 4 phrases decoded":"Decode phrase "+(decoded+2);
    tabs.forEach(function(t,j){var st=j<=decoded?"ok":(j===shown&&busy?"cur":(j===decoded+1?"cur":""));t.className=st;t.innerHTML=(st==="ok"?CA.svg("check"):j>decoded+1?CA.svg("lock"):"")+PH[j][3];});}
  function mean(n){return function(){dm.className="dc-m";dmk.textContent="What the course means";dmt.innerHTML=PH[n][2];CA.sayOn(dm);};}
  P.register("s05_intro",{onEnd:function(){ready=true;paint();CA.setRule("Select Decode phrase 1");}});
  PH.forEach(function(p,n){P.register("s05_c"+n,{marks:{mean:mean(n)},onEnd:function(){busy=false;decoded=Math.max(decoded,n);mean(n)();CA.sayOn(null);paint();
    if(n<3)CA.setRule("Phrase "+(n+2)+" unlocked: select Decode phrase "+(n+2));
    else{CA.complete("All four phrases decoded");CA.pose("assets/daniel-celebrate.webp","Daniel Brooks, your guide, giving a thumbs-up: all four phrases are decoded");}}});});
  btn.onclick=function(){if(btn.getAttribute("aria-disabled")==="true"){CA.setRule(!ready?"Listen to Daniel first":decoded>=3?"All four phrases are decoded":"Listen to Daniel finish first");CA.nudge();return;}
    var n=decoded+1;showPhrase(n);busy=true;paint();CA.setRule("Listen to Daniel decode phrase "+(n+1));P.play("s05_c"+n);};
  showPhrase(0);paint();CA.start("s05_intro");
})();
