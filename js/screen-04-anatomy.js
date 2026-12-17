(function(){
  var CA=window.CA,$=function(s){return document.querySelector(s);};
  var P=CA.screen({index:4,back:"screen-03-is-isnt.html",next:"screen-05-phrases.html",lock:"Open all six pins, in order, to unlock Next"});
  var PT=[["The opening","\u201cI, the living man, First Middle Last.\u201d Who is speaking: you, the living person.","Building block: your name and personal declaration","a-name"],
          ["The status statement","Returned to your lawful birthright political status as a (Birth State) State born (demonym).","Building block: jurisdiction statement","a-status"],
          ["The legal reference","Federal Code 8 USC 1101(a)21, kept exactly as the template prints it.","Building block: legal references","a-ref"],
          ["The affirmation","\u201cUnder penalty of perjury\u201d: you state it\u2019s true, so every detail must be accurate.","Building block: personal declaration","a-aff"],
          ["The autograph line","Day, month, year 2026; By line; \u00a9 your name; All Rights Reserved Without Prejudice.","Completed at the notary visit","a-by"],
          ["The notary block","Witness Verification by Public Notary. The notary completes it; you leave it blank.","Notary only","a-not"]];
  var pp=$("#pp"),layer=$("#pins"),wh=$("#wn-h"),wp=$("#wn-p"),wk=$("#wn-k"),dots=CA.all(".dots li"),count=$("#count"),list=$("#pinlist");
  var unlocked=-1,intro=false,comp=[0,0,0,0,0,0],cur=-1,busy=false,pins=[];
  pp.classList.add("pinned");pp.style.paddingLeft="48px";pp.removeAttribute("aria-hidden");
  PT.forEach(function(p,i){var b=document.createElement("button");b.className="pin";b.textContent=i+1;b.setAttribute("aria-disabled","true");layer.appendChild(b);pins.push(b);
    b.onclick=function(){open(i);};});
  function place(){var pr=pp.getBoundingClientRect(),s=pr.width/pp.offsetWidth,last=-99;
    PT.forEach(function(p,i){var el=document.getElementById(p[3]),b=pins[i];
      if(!el||el.closest(".zhide")){b.style.display="none";return;}b.style.display="";
      var r=(el.getClientRects()[0]||el.getBoundingClientRect()),y=(r.top-pr.top)/s+11;if(y<last+40)y=last+40;last=y;
      b.style.left="24px";b.style.top=y+"px";});}
  pp._onfocus=place;
  function paint(){pins.forEach(function(b,i){var locked=i>unlocked||(busy&&cur!==i);CA.setLock(b,locked);
      b.classList.toggle("done",!!comp[i]&&cur!==i);b.classList.toggle("cur",cur===i);b.classList.toggle("next-up",!locked&&!comp[i]&&cur!==i&&intro);
      b.setAttribute("aria-label","Pin "+(i+1)+", "+PT[i][0]+(locked?". Locked: "+(!intro?"listen to Daniel first":"open pin "+i+" first"):comp[i]?". Explored. Select to hear it again.":". Select to explore."));});
    var n=comp.filter(Boolean).length;count.innerHTML="<b>"+n+"</b> of 6 explored";count.classList.toggle("all",n===6);
    dots.forEach(function(d,j){d.className=comp[j]?"dn2":(j===cur?"on":"");});}
  function open(i){var b=pins[i];
    if(b.getAttribute("aria-disabled")==="true"){CA.setRule(!intro?"Listen to Daniel first":busy?"Listen to Daniel finish first":"Pin "+(i+1)+" is locked. Open pin "+i+" first");CA.nudge();return;}
    cur=i;busy=true;CA.all("#pp .f2.hl").forEach(function(e){e.classList.remove("hl");});var el=document.getElementById(PT[i][3]);el.classList.add("hl");
    CA.paperFocus(pp,el);wh.textContent=(i+1)+" \u00b7 "+PT[i][0];wp.textContent=PT[i][1];wk.textContent=PT[i][2];paint();
    CA.setRule("Listen to Daniel explain pin "+(i+1));P.play("s04_p"+i);}
  P.register("s04_intro",{onEnd:function(){intro=true;if(unlocked<0)unlocked=0;paint();CA.setRule("Pin 1 unlocked: select pin 1");}});
  PT.forEach(function(p,i){P.register("s04_p"+i,{onEnd:function(){busy=false;comp[i]=1;if(unlocked<i+1)unlocked=Math.min(5,i+1);cur=-1;paint();
    if(comp.every(Boolean)){CA.paperFocus(pp,null);CA.all("#pp .f2.hl").forEach(function(e){e.classList.remove("hl");});wh.textContent="All six parts explored";wp.textContent="One page, six jobs: name, status, reference, affirmation, autograph line, notary block.";wk.textContent="Ready for the key phrases";
      CA.complete("All six parts explored");CA.pose("assets/daniel-celebrate.webp","Daniel Brooks, your guide, giving a thumbs-up: all six parts are explored");}
    else{if(CA.small())CA.paperFocus(pp,null);CA.setRule("Pin "+(i+2)+" unlocked: select pin "+(i+2));}}});});
  addEventListener("resize",function(){setTimeout(place,30);});
  document.fonts&&document.fonts.ready.then(place);setTimeout(place,300);place();paint();CA.start("s04_intro");
})();
