// Tiny synthesized sounds: no audio files, no network.
let audioCtx=null, soundOn=true;
function beep(freq,dur,type,vol){
  if(!soundOn) return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    const o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type=type||"sine"; o.frequency.value=freq;
    g.gain.setValueAtTime(vol||.16,audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+dur);
    o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime+dur);
  }catch(e){/* sound is a bonus, never a blocker */}
}
function soundFound(){ beep(880,.16,"sine",.2); setTimeout(()=>beep(1320,.22,"sine",.2),110); }
function soundWrong(){ beep(160,.25,"sawtooth",.12); }
function soundWin(){ [660,880,1100,1320].forEach((f,i)=>setTimeout(()=>beep(f,.3,"triangle",.22),i*140)); }
function toggleSound(){ soundOn=!soundOn; return soundOn; }
