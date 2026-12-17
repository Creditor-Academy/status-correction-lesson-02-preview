/* Lesson 2 helpers: paper focus (bounded zoom in small frames, whole parts only), clip-driven ink, and timed ink. */
(function(){
  var CA=window.CA;if(!CA)return;
  CA.small=function(){var v=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--s"));return v>0&&v<0.75;};
  var BLK=".p-t,.p-b,.p-by,.p-n";
  CA.paperFocus=function(pp,target){
    if(!pp)return;pp._focus=target||null;
    Array.prototype.forEach.call(pp.querySelectorAll(".foc"),function(e){e.classList.remove("foc");});
    Array.prototype.forEach.call(pp.querySelectorAll(".zhide"),function(e){e.classList.remove("zhide");});
    pp.classList.remove("focusing","zoomed");
    if(!target){if(pp._onfocus)pp._onfocus();return;}
    var blk=target.closest(BLK)||target;blk.classList.add("foc");pp.classList.add("focusing");
    if(CA.small()){
      pp.classList.add("zoomed");
      var bl=Array.prototype.filter.call(pp.children,function(e){return e.matches(BLK);}),i=bl.indexOf(blk);
      var order=bl.map(function(e,k){return {e:e,d:Math.abs(k-i)+(k<i?0.5:0)};}).filter(function(o){return o.e!==blk;}).sort(function(x,y){return y.d-x.d;});
      for(var k=0;k<order.length&&pp.scrollHeight>pp.clientHeight+1;k++)order[k].e.classList.add("zhide");
      if(pp.scrollHeight>pp.clientHeight+1){pp.classList.remove("zoomed");Array.prototype.forEach.call(pp.querySelectorAll(".zhide"),function(e){e.classList.remove("zhide");});}
    }
    if(pp._onfocus)pp._onfocus();
  };
  addEventListener("resize",function(){var pp=document.getElementById("pp");if(pp&&pp._focus!==undefined)CA.paperFocus(pp,pp._focus);});
  CA.setInk=function(el,p){if(el)el.style.setProperty("--p",(Math.max(0,Math.min(1,p))*100).toFixed(1));};
  /* progress of a fill driven by a clip's clock: starts at a mark, lasts span seconds; a finished clip stays filled */
  CA.clipProg=function(P,id,mark,span,offset){
    var c=window.CA_CLIPS[id];if(!c)return 0;if(P.isDone(id)&&P.current!==id)return 1;if(P.current!==id)return 0;
    if(P.isDone(id))return 1;
    var t0=(mark?c.marks[mark]:0)+(offset||0),t=P.time||0;if(CA.reduced())return t>=t0?1:0;
    return Math.max(0,Math.min(1,(t-t0)/(span||1.2)));
  };
  CA.inkTo=function(el,ms,cb){if(!el){cb&&cb();return;}if(CA.reduced()){CA.setInk(el,1);cb&&cb();return;}
    var t0=performance.now();(function step(n){var p=Math.min(1,(n-t0)/ms);CA.setInk(el,p);if(p<1)requestAnimationFrame(step);else cb&&cb();})(t0);};
  /* the header status pill never collides with the brand or the screen counter: it steps its type down to fit, then wraps to two lines */
  CA.fitRule=function(){var r=document.getElementById("rule"),br=document.querySelector(".b-brand span"),hr=document.querySelector(".b-hr");if(!r||!br||!hr)return;
    r.style.fontSize="";r.style.whiteSpace="";r.style.height="";r.style.lineHeight="";
    var ok=function(){var a=r.getBoundingClientRect(),b=br.getBoundingClientRect(),c=hr.getBoundingClientRect();var bc=document.querySelector(".b-brand");return a.left>=b.right+6&&a.right<=c.left-6&&bc.scrollWidth<=bc.clientWidth+1;};
    for(var f=20;f>=14&&!ok();f-=1)r.style.fontSize=f+"px";
    if(!ok()){r.style.whiteSpace="normal";r.style.height="auto";r.style.lineHeight="1.15";r.style.padding="3px 14px";}else r.style.padding="";};
  (function(){var r=document.getElementById("rule");if(!r)return;new MutationObserver(function(){CA.fitRule();}).observe(r,{childList:true,characterData:true,subtree:true});addEventListener("resize",CA.fitRule);setTimeout(CA.fitRule,50);})();
})();
