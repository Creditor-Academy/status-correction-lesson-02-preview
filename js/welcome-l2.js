(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:1,back:null,next:"screen-02-recall.html",lock:"Select Start lesson first"});
  CA.setRule("Select Start lesson to begin");
  var pts=document.querySelectorAll(".pts li");
  function mk(i){return function(){pts[i].classList.add("in");CA.sayOn(pts[i]);};}
  P.register("w",{marks:{o0:mk(0),o1:mk(1),o2:mk(2)},onEnd:function(){pts.forEach(function(p){p.classList.add("in");});CA.complete("Next is unlocked");}});
  function swap(){var a=$("#w-title"),b=$("#w-intro");a.hidden=true;b.hidden=false;$("#g-title").hidden=true;$("#tag-title").hidden=true;$("#g").hidden=false;$("#tag-intro").hidden=false;requestAnimationFrame(function(){b.classList.remove("is-out");});}
  function start(){swap();CA.lockNext("Listen to Daniel to unlock Next");CA.setRule("Listen to Daniel to unlock Next");
    setTimeout(function(){$("#intro-h").focus({preventScroll:true});},60);P.play("w");}
  $("#start").onclick=start;
  $("#b-replay").addEventListener("click",function(){if(!P.current)start();});
  $("#b-play").addEventListener("click",function(){if(!P.current)start();});
})();
