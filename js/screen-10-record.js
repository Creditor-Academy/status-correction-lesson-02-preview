(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:10,back:"screen-09-notary.html",next:"screen-11-scenario.html",lock:"Visit all four stops to unlock Next"});
  var TX=[["1 \u00b7 County Recorder","Record it first. The office stamps it with the recording details, and it becomes a public record."],
          ["2 \u00b7 Certified copies","Ask the recorder for certified copies: the ones you send out, and the ones you keep."],
          ["3 \u00b7 Courtesy copies by mail","Certified or registered mail to the offices your packet lists, with a Certificate of Service."],
          ["4 \u00b7 Keep a log","Date, office, tracking number and receipts: a verifiable paper trail. The course calls this constructive notice."]];
  var stops=CA.all(".stop"),go=$("#go"),gt=$("#go-t"),rh=$("#rp-h"),rp=$("#rp-p"),sn=$("#sn"),tok=$("#token"),vis=CA.all(".vis"),rst=$("#rst"),rows=CA.all(".logt tbody tr");
  var cur=-1,done=-1,ready=false,busy=false;
  function moveTok(i){var r=$("#route"),s=stops[i];if(!s)return;var x=s.parentElement.offsetLeft+s.offsetWidth/2-20;tok.style.left=x+"px";tok.classList.add("on");}
  function paint(){var nx=done+1;stops.forEach(function(s,i){var locked=!ready||busy||i>nx;CA.setLock(s,locked,locked?". Locked: "+(!ready?"listen to Daniel first.":"visit stop "+i+" first."):i<=done?". Visited. Select to hear it again.":". Select to visit this stop.");
      s.classList.toggle("done",i<=done&&i!==cur);s.classList.toggle("cur",i===cur);s.classList.toggle("next-up",!locked&&i===nx&&i!==cur);});
    CA.setLock(go,!ready||busy||done>=3);gt.textContent=done>=3?"All 4 stops visited":"Go to stop "+(done+2);}
  function render(){var g=function(id,m,sp){return CA.clipProg(P,id,m,sp);};rst.classList.toggle("on",g("s10_s0","stamp",.01)>=1);
    ["r0","r1","r2"].forEach(function(m,j){rows[j].classList.toggle("on",g("s10_s3",m,.01)>=1);});requestAnimationFrame(render);}
  function visit(i){cur=i;busy=true;moveTok(i);vis.forEach(function(v,j){v.classList.toggle("on",j===i);});rh.textContent=TX[i][0];rp.textContent=TX[i][1];sn.textContent=Math.max(+sn.textContent,i+1);paint();
    CA.setRule("Listen to Daniel: stop "+(i+1));P.play("s10_s"+i);}
  P.register("s10_intro",{onEnd:function(){ready=true;paint();CA.setRule("Select stop 1: County Recorder");}});
  TX.forEach(function(t,i){P.register("s10_s"+i,{onEnd:function(){busy=false;done=Math.max(done,i);cur=-1;paint();
    if(done<3)CA.setRule("Stop "+(done+2)+" unlocked");
    else{rh.textContent="On the record, with proof";rp.textContent="Recorded first, certified copies, courtesy copies with a Certificate of Service, and a log: constructive notice.";
      CA.complete("All four stops visited");CA.pose("assets/daniel-celebrate.webp","Daniel Brooks, your guide, giving a thumbs-up: all four stops are visited");}}});});
  stops.forEach(function(s,i){s.onclick=function(){if(s.getAttribute("aria-disabled")==="true"){CA.setRule(!ready?"Listen to Daniel first":busy?"Listen to Daniel finish first":"Stop "+(i+1)+" is locked. Visit stop "+i+" first");CA.nudge();return;}visit(i);};});
  go.onclick=function(){if(go.getAttribute("aria-disabled")==="true"){CA.setRule(!ready?"Listen to Daniel first":done>=3?"All four stops are visited":"Listen to Daniel finish first");CA.nudge();return;}visit(done+1);};
  addEventListener("resize",function(){moveTok(cur>=0?cur:Math.max(0,done));});
  tok.style.left="-60px";setTimeout(function(){moveTok(0);},50);paint();CA.start("s10_intro");requestAnimationFrame(render);
})();
