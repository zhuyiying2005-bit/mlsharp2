import {useEffect,useRef,useState} from 'react';
import SplatViewer from './components/SplatViewer';
import GestureController from './components/GestureController';
type Camera={yaw:number;pitch:number;zoom:number};
export default function App(){
 const [imageUrl,setImageUrl]=useState<string|null>(null),[status,setStatus]=useState('idle'),[gesture,setGesture]=useState(false),[camera,setCamera]=useState<Camera>({yaw:0,pitch:0,zoom:1});
 const input=useRef<HTMLInputElement>(null);
 useEffect(()=>()=>{if(imageUrl)URL.revokeObjectURL(imageUrl)},[imageUrl]);
 function onFile(file?:File){if(!file?.type.startsWith('image/'))return;setStatus('loading');const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{setImageUrl(u);setStatus('ready')};im.onerror=()=>setStatus('error');im.src=u}
 function reset(){if(imageUrl)URL.revokeObjectURL(imageUrl);setImageUrl(null);setStatus('idle');setGesture(false);setCamera({yaw:0,pitch:0,zoom:1});if(input.current)input.current.value=''}
 return <main className="app"><header className="topbar"><b>GAUSSIAN MEMORY</b><span>● {status==='loading'?'PROCESSING':status==='ready'?'READY':'ONLINE'}</span></header>
 {!imageUrl?<section className="hero"><div><small>ML-SHARP × GAUSSIAN SPLATTING</small><h1>Turn one photo<br/><i>into a world.</i></h1><p>Upload a normal photograph, then explore the scene with hand gestures.</p></div>
 <button className="dropzone" onClick={()=>input.current?.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();onFile(e.dataTransfer.files[0])}}><strong>＋</strong><b>DROP PHOTO HERE</b><span>or click to choose JPG / PNG / WEBP</span></button>
 <input ref={input} hidden type="file" accept="image/*" onChange={e=>onFile(e.target.files?.[0])}/></section>
 :<section className="viewer-page"><SplatViewer imageUrl={imageUrl} yaw={camera.yaw} pitch={camera.pitch} zoom={camera.zoom}/><div className="viewer-overlay"><h2>INTERACTIVE MEMORY</h2><div className="controls"><button onClick={()=>setGesture(v=>!v)}>{gesture?'● HAND TRACKING ON':'○ ENABLE HAND TRACKING'}</button><button onClick={reset}>NEW PHOTO</button></div><div className="help">✋ MOVE — ROTATE　 🤏 PINCH — ZOOM　 👋 EXPLORE</div></div>{gesture&&<GestureController onCameraChange={setCamera}/>}</section>}</main>
}