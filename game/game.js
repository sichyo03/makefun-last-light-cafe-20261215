// BIG SIGNAL game loop: click the seven giant differences in either panel.
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
let level=Math.min(2,Math.max(0,parseInt(params.get("scene")||"0",10)||0));
let found=new Set(), seconds=120, timerId=null, hintsUsed=0, wrongClicks=0;

function pictureSVG(scene,changed){
  return `<svg viewBox="0 0 800 600" role="img" aria-label="${scene.name} picture">${scene.draw(changed)}</svg>`;
}
function renderPanels(){
  const scene=SCENES[level];
  $("panelA").innerHTML=pictureSVG(scene,false);
  $("panelB").innerHTML=pictureSVG(scene,true);
  $("sceneName").textContent=scene.name;
  document.querySelectorAll("#levels button").forEach((btn,i)=>btn.classList.toggle("active",i===level));
  found.forEach(i=>placeMarker(scene.diffs[i]));
  updateHud();
}
function placeMarker(diff){
  ["panelA","panelB"].forEach(id=>{
    const m=document.createElement("div");
    m.className="marker"; m.style.left=diff.x+"%"; m.style.top=diff.y+"%";
    $(id).appendChild(m);
  });
}
function updateHud(){
  $("foundCount").textContent=found.size;
  $("remainCount").textContent=7-found.size;
  const m=Math.floor(Math.max(0,seconds)/60), s=Math.max(0,seconds)%60;
  $("timer").textContent="⏱ "+m+":"+String(s).padStart(2,"0");
  $("timer").classList.toggle("low",seconds<=20);
}
function startTimer(){
  clearInterval(timerId);
  timerId=setInterval(()=>{ seconds--; updateHud();
    if(seconds<=0){ clearInterval(timerId); $("msg").textContent="⏰ Time up! Press R to try this scene again."; }
  },1000);
}
function startLevel(n,presetFound){
  level=n; found=new Set(presetFound||[]); seconds=120; hintsUsed=0; wrongClicks=0;
  $("winBox").hidden=true;
  $("msg").textContent="Find 7 giant differences. Click either picture — wrong clicks cost 5 seconds.";
  renderPanels(); startTimer();
}
function nearestDiff(xPct,yPct){
  let best=-1,bestDist=1e9;
  SCENES[level].diffs.forEach((d,i)=>{
    const dist=Math.hypot(d.x-xPct,(d.y-yPct)*1.15);
    if(dist<bestDist){bestDist=dist;best=i;}
  });
  return bestDist<=9?best:-1;
}
function handlePanelClick(event){
  if(seconds<=0||found.size>=7) return;
  const box=event.currentTarget.getBoundingClientRect();
  const x=(event.clientX-box.left)/box.width*100;
  const y=(event.clientY-box.top)/box.height*100;
  const hit=nearestDiff(x,y);
  if(hit>=0&&!found.has(hit)){
    found.add(hit); placeMarker(SCENES[level].diffs[hit]); soundFound(); updateHud();
    $("msg").textContent="✅ Found: "+SCENES[level].diffs[hit].label+" — "+(7-found.size)+" left!";
    if(found.size===7) winScene();
  }else if(hit>=0){
    $("msg").textContent="Already found that one — "+(7-found.size)+" still hiding.";
  }else{
    wrongClicks++; seconds=Math.max(0,seconds-5); soundWrong(); updateHud();
    const xMark=document.createElement("div");
    xMark.className="wrongX"; xMark.textContent="✕";
    xMark.style.left=x+"%"; xMark.style.top=y+"%";
    event.currentTarget.appendChild(xMark);
    setTimeout(()=>xMark.remove(),650);
    event.currentTarget.classList.remove("shake"); void event.currentTarget.offsetWidth;
    event.currentTarget.classList.add("shake");
    $("msg").textContent="❌ Not there — minus 5 seconds. "+(7-found.size)+" left.";
  }
}
function showHint(){
  const left=SCENES[level].diffs.map((d,i)=>i).filter(i=>!found.has(i));
  if(!left.length) return;
  hintsUsed++;
  const d=SCENES[level].diffs[left[0]];
  ["panelA","panelB"].forEach(id=>{
    const ring=document.createElement("div");
    ring.className="hintRing"; ring.style.left=d.x+"%"; ring.style.top=d.y+"%";
    $(id).appendChild(ring); setTimeout(()=>ring.remove(),1600);
  });
  $("msg").textContent="💡 Hint: look inside the pink ring.";
}
function winScene(){
  clearInterval(timerId); soundWin();
  $("winText").textContent=SCENES[level].name+" cleared with "+seconds+"s left · "+wrongClicks+" wrong · "+hintsUsed+" hints";
  $("winBox").hidden=false;
}
$("panelA").addEventListener("click",handlePanelClick);
$("panelB").addEventListener("click",handlePanelClick);
$("hintBtn").addEventListener("click",showHint);
$("soundBtn").addEventListener("click",e=>{e.target.textContent=toggleSound()?"🔊":"🔇";});
$("nextBtn").addEventListener("click",()=>startLevel((level+1)%3));
document.querySelectorAll("#levels button").forEach(btn=>
  btn.addEventListener("click",()=>startLevel(parseInt(btn.dataset.level,10))));
document.addEventListener("keydown",e=>{
  const k=e.key.toLowerCase();
  if(k==="h") showHint();
  else if(k==="r") startLevel(level);
  else if(["1","2","3"].includes(k)) startLevel(parseInt(k,10)-1);
});
// Screenshot / demo states: ?scene=0&found=3&hint=1 shows markers + counter.
const preset=Math.min(7,parseInt(params.get("found")||"0",10)||0);
startLevel(level,[...Array(preset).keys()]);
if(params.get("hint")==="1") setTimeout(showHint,60);
if(params.get("still")==="1") clearInterval(timerId);
