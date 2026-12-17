/* Shared setup for the brand-style screens: shell, rule pill, Next unlock, entrance transition, focus. */
(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  CA.screen=function(o){
    CA.cfg=o;
    CA.mount({index:o.index,back:o.back,next:o.next,lockReason:o.lock});
    var rule=$("#rule");
    CA.setRule=function(t){rule.textContent=t;};
    CA.nudge=function(){rule.animate([{transform:"translateX(0)"},{transform:"translateX(-8px)"},{transform:"translateX(8px)"},{transform:"translateX(0)"}],{duration:320});
      if(CA.nextReason)CA.setRule(CA.nextReason);};
    CA.onBlocked=function(){CA.setRule("Your browser blocked sound. Select Play to hear Daniel");};
    CA.complete=function(msg){
      CA.lockNext("");$("#b-next .ico").innerHTML=CA.svg("arrow");CA.setRule(msg||"Next is unlocked");
      $("#done").hidden=false;$(".cc").hidden=true;CA.completed=true;CA.markDone(o.index);};
    CA.pose=function(src,alt){var g=$("#g");if(!g)return;g.src=src;g.alt=alt;};
    // staggered entrance
    var n=0;document.querySelectorAll(".b-left>.w-card,.s-left>*,.tgrid>li,.path>li,.b-right>.guide,.s-guide").forEach(function(e){e.style.setProperty("--i",n++);});
    $(".stage").classList.add("enter");
    var h=document.querySelector("h1");if(h){h.setAttribute("tabindex","-1");setTimeout(function(){h.focus({preventScroll:true});},60);}
    CA.setLock=function(b,locked,sr){if(locked)b.setAttribute("aria-disabled","true");else b.removeAttribute("aria-disabled");var s=b.querySelector(".sr-only");if(s&&sr!=null)s.textContent=sr;};
    CA.all=function(s){return Array.prototype.slice.call(document.querySelectorAll(s));};
    CA.start=function(id){setTimeout(function(){CA.player.play(id);},CA.reduced()?100:450);};
    CA.player=CA.Player();
    return CA.player;
  };
})();
