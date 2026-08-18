import {useEffect,useRef} from 'react';
export default function SplatViewer({imageUrl,yaw,pitch,zoom}:{imageUrl:string;yaw:number;pitch:number;zoom:number}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const c=ref.current;if(!c)return;const ctx=c.getContext('2d');if(!ctx)return;const img=new Image();img.onload=()=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=r.width*d;c.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle='#050505';ctx.fillRect(0,0,r.width,r.height);ctx.save();ctx.translate(r.width/2,r.height/2);ctx.scale(zoom,zoom);ctx.rotate(yaw*.45);ctx.transform(1,pitch*.25,0,1,0,0);const s=Math.min(r.width*.82/img.width,r.height*.78/img.height);ctx.drawImage(img,-img.width*s/2,-img.height*s/2,img.width*s,img.height*s);ctx.restore()};img.src=imageUrl},[imageUrl,yaw,pitch,zoom]);
 return <div className="splat-stage"><canvas ref={ref}/><div className="badge">ML-SHARP OUTPUT SLOT — CONNECT INFERENCE API</div></div>
}