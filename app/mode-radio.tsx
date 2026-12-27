'use client';
import {useEffect,useImperativeHandle,useRef,useState,type Ref} from 'react';
import {Headphones,Radio,Volume2,VolumeX,Play,Pause,X,AudioLines} from 'lucide-react';
type Theme='Hybrid'|'Editorial'|'Urban'|'Social'|'Japan'|'Cyber';
const profiles:Record<Theme,{name:string;description:string;hz:number;filter:number;wave:OscillatorType;rate:number}>={
 Japan:{name:'Tokyo Dreams',description:'Soft rain texture and wind-like resonances',hz:440,filter:650,wave:'sine',rate:.12},
 Cyber:{name:'Future Protocol',description:'Low electronic hum and digital pulses',hz:82,filter:1100,wave:'triangle',rate:.75},
 Editorial:{name:'The Gallery',description:'Warm, quiet atmospheric tones',hz:196,filter:350,wave:'sine',rate:.09},
 Urban:{name:'The Underground',description:'Low rhythmic pulse and textured air',hz:65,filter:420,wave:'triangle',rate:1.8},
 Social:{name:'The Club',description:'Soft, warm floating tones',hz:261.6,filter:520,wave:'sine',rate:.25},
 Hybrid:{name:'The Signature',description:'Balanced electronic atmosphere',hz:130.8,filter:700,wave:'sine',rate:.4}
};
type Engine={ctx:AudioContext;master:GainNode;nodes:AudioScheduledSourceNode[];filter:BiquadFilterNode;tone:OscillatorNode;mod:OscillatorNode};
function createEngine():Engine{
 const ctx=new AudioContext(),master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
 const buffer=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),data=buffer.getChannelData(0);let smooth=0;
 for(let i=0;i<data.length;i++){smooth=(smooth+.055*(Math.random()*2-1))/.99;data[i]=Math.max(-1,Math.min(1,smooth*.3))}
 const noise=ctx.createBufferSource();noise.buffer=buffer;noise.loop=true;const filter=ctx.createBiquadFilter();filter.type='lowpass';noise.connect(filter);const air=ctx.createGain();air.gain.value=.16;filter.connect(air).connect(master);
 const tone=ctx.createOscillator(),toneGain=ctx.createGain();toneGain.gain.value=.035;tone.connect(toneGain).connect(master);
 const mod=ctx.createOscillator(),depth=ctx.createGain();mod.frequency.value=.2;depth.gain.value=.025;mod.connect(depth).connect(toneGain.gain);
 noise.start();tone.start();mod.start();return {ctx,master,nodes:[noise,tone,mod],filter,tone,mod};
}
export type ModeRadioHandle={open:()=>void};
export default function ModeRadio({theme,controlRef,onPlayingChange}:{theme:Theme;controlRef?:Ref<ModeRadioHandle>;onPlayingChange?:(playing:boolean)=>void}){
 const [mode,setMode]=useState<'world'|'radio'>('world'),[playing,setPlaying]=useState(false),[volume,setVolume]=useState(35),[url,setUrl]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const panel=useRef<HTMLDialogElement>(null),audio=useRef<HTMLAudioElement>(null),engine=useRef<Engine|null>(null),attempt=useRef(0);
 useImperativeHandle(controlRef,()=>({open:()=>{if(panel.current&&!panel.current.open)panel.current.showModal()}}),[]);
 useEffect(()=>{onPlayingChange?.(playing)},[playing,onPlayingChange]);
 const profile=profiles[theme];
 useEffect(()=>{try{const v=localStorage.getItem('mode-radio-volume');if(v!==null&&Number.isFinite(+v))setVolume(Math.max(0,Math.min(100,+v)))}catch{}},[]);
 useEffect(()=>{try{localStorage.setItem('mode-radio-volume',String(volume))}catch{}if(audio.current)audio.current.volume=volume/100;if(engine.current){const {ctx,master}=engine.current;master.gain.setTargetAtTime(playing&&mode==='world'?volume/100:0,ctx.currentTime,.12)}},[volume,playing,mode]);
 useEffect(()=>{const e=engine.current;if(!e)return;const t=e.ctx.currentTime;e.filter.frequency.setTargetAtTime(profile.filter,t,.35);e.tone.frequency.setTargetAtTime(profile.hz,t,.35);e.tone.type=profile.wave;e.mod.frequency.setTargetAtTime(profile.rate,t,.35)},[profile,playing]);
 useEffect(()=>()=>{attempt.current++;const e=engine.current;if(e){e.nodes.forEach(n=>{try{n.stop()}catch{}});void e.ctx.close();engine.current=null}},[]);
 const stop=()=>{attempt.current++;audio.current?.pause();const e=engine.current;if(e)e.master.gain.setTargetAtTime(0,e.ctx.currentTime,.08);setPlaying(false);setBusy(false)};
 const start=async()=>{
  if(busy)return;setError('');setBusy(true);const id=++attempt.current;
  try{
   if(mode==='world'){audio.current?.pause();if(!engine.current)engine.current=createEngine();await engine.current.ctx.resume();if(id!==attempt.current)return;const e=engine.current,t=e.ctx.currentTime;e.filter.frequency.value=profile.filter;e.tone.frequency.value=profile.hz;e.tone.type=profile.wave;e.mod.frequency.value=profile.rate;e.master.gain.setTargetAtTime(volume/100,t,.15)}
   else{const parsed=new URL(url.trim());if(parsed.protocol!=='https:')throw Error('Use an HTTPS direct audio stream URL.');const a=audio.current;if(!a)throw Error('Audio unavailable.');a.src=parsed.href;a.volume=volume/100;await a.play();if(id!==attempt.current){a.pause();return}}
   if(id===attempt.current)setPlaying(true);
  }catch{if(id===attempt.current){setError(mode==='radio'?'Stream could not play. Check the HTTPS audio URL and browser support.':'Audio could not start on this device.');setPlaying(false)}}
  finally{if(id===attempt.current)setBusy(false)}
 };
 const switchMode=(next:'world'|'radio')=>{if(next!==mode){stop();setError('');setMode(next)}};
 return <><button className="radio-trigger" aria-label={playing?'Open mode radio, audio playing':'Open mode radio, audio off'} aria-haspopup="dialog" onClick={()=>panel.current?.showModal()}><Headphones size={20}/>{playing&&<span className="radio-live" aria-hidden="true"/>}</button>
 <audio ref={audio} preload="none" onEnded={()=>setPlaying(false)} onError={()=>{if(mode==='radio'){setPlaying(false);setError('Stream unavailable. Try another direct audio URL.')}}}/>
 <dialog ref={panel} className="radio-panel" aria-labelledby="radio-title" onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close()}}}><div className="heading"><h2 id="radio-title">mode. Radio</h2><button aria-label="Close radio" onClick={()=>panel.current?.close()}><X size={21}/></button></div>
 <p className="radio-tagline">Your fashion. Your frequency.</p><div className="radio-modes"><button aria-pressed={mode==='world'} onClick={()=>switchMode('world')}><AudioLines size={17}/> World atmosphere</button><button aria-pressed={mode==='radio'} onClick={()=>switchMode('radio')}><Radio size={17}/> Radio</button></div>
 <div className="radio-display"><span className="radio-label">{mode==='world'?'SOUND WORLD':'CUSTOM STREAM'}</span><strong>{mode==='world'?profile.name:'Your station'}</strong><small>{mode==='world'?profile.description:'Play a compatible direct audio stream'}</small><div className="radio-wave" data-playing={playing} aria-hidden="true">{Array.from({length:15},(_,i)=><i key={i} style={{height:8+(i*11%27),animationDelay:(i*80)+'ms'}}/>)}</div></div>
 {mode==='radio'&&<label>Direct HTTPS audio stream URL<input type="url" placeholder="https://…/stream" value={url} onChange={e=>{stop();setUrl(e.target.value)}}/><small>Use a stream you are authorized to access. No stations are bundled.</small></label>}
 <div className="radio-play-row"><button className="accent" disabled={busy||(!playing&&mode==='radio'&&!url.trim())} onClick={()=>playing?stop():void start()}>{playing?<Pause size={21}/>:<Play size={21}/>} {busy?'Connecting…':playing?'Pause':'Play'}</button><button aria-label={volume?'Mute':'Unmute'} onClick={()=>setVolume(volume?0:35)}>{volume?<Volume2 size={20}/>:<VolumeX size={20}/>}</button></div>
 <label>Volume · {volume}%<input aria-label="Radio volume" type="range" min="0" max="100" value={volume} onChange={e=>setVolume(+e.target.value)}/></label>
 {error&&<p role="alert">{error}</p>}<p className="radio-foot" role="status">{playing?'Playing · continues while you browse':'Sound is off until you press Play.'} {mode==='world'?'Procedural ambient demo, not a recorded music track.':''}</p></dialog></>
}
