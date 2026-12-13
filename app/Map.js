import {useState,useRef} from 'react'
import {Plus,Minus,Maximize,Minimize,LocateFixed,MapPin} from 'lucide-react'
const coords=[
[[15,78],[41,64],[77,74],[63,39],[33,25]],
[[76,25],[48,23],[18,40],[26,76],[54,68],[79,52]],
[[73,25],[38,24],[17,62],[46,78],[75,60]],
[[17,73],[19,26],[41,50],[65,68],[79,30]],
[[17,65],[35,25],[69,34],[77,76],[45,72]],
[[80,72],[21,64],[46,49],[68,22],[73,48]],
[[22,68],[34,22],[65,39],[48,66],[79,80]]]
function Ground({d}){
return <svg className="ground" viewBox="0 0 1000 760" preserveAspectRatio="none" aria-hidden="true">
<defs>
<pattern id="blocks" width="222" height="174" patternUnits="userSpaceOnUse" patternTransform={'rotate('+(-13+d*5)+')'}>
<rect width="222" height="174" fill="#fffdf3"/>
{[0,1,2,3,4,5].map(i=><g key={i} transform={'translate('+(i%3*72+7)+' '+(Math.floor(i/3)*84+7)+')'}><rect width="66" height="78" rx="6" fill={['#f4e9ce','#f7ead3','#fae3c9','#f6ebd5','#f4e8d3','#f9e9ce'][i]}/><path d="M4 38H62 M32 4V38" stroke="#fffaea" strokeWidth="3"/></g>)}
</pattern>
<pattern id="water" width="96" height="69" patternUnits="userSpaceOnUse"><rect width="96" height="69" fill="#a6dfeb"/><path d="M6 17q5 5 10 0q5 5 10 0m22 30q6 5 12 0q6 5 12 0" fill="none" stroke="#e7ffff" strokeWidth="3" strokeLinecap="round"/></pattern>
<g id="tree" stroke="#649568" strokeWidth="1.8"><path d="M0 1v-10" stroke="#9e7449" strokeWidth="4"/><path d="M-2 -5Q-15 -4 -10 -18Q-9 -30 0 -30Q10 -30 11 -16Q15 -5 2 -5Z" fill="#8bc878"/><path d="M-6 -16q1 -8 6 -9" fill="none" stroke="#daed9f" strokeWidth="3"/></g>
</defs>
<rect width="1000" height="760" fill="url(#blocks)"/>
{[[35,155,180,102],[748,24,205,151],[310,310,146,74],[810,406,178,83],[489,624,136,126],[202,483,86,73]].map(([x,y,w,h],i)=><rect key={i} x={x} y={y} width={w} height={h} rx="24" transform={`rotate(-13 ${x} ${y})`} fill="#c5e6ae" stroke="#fffcec" strokeWidth="6"/>)}
<path d="M-20 382 Q165 300 300 399 T655 450 T1040 284 M698 426 Q893 485 909 780" stroke="#fffdf4" strokeWidth="50" fill="none"/>
<path d="M-20 382 Q165 300 300 399 T655 450 T1040 284 M698 426 Q893 485 909 780" stroke="#a6dfeb" strokeWidth="38" fill="none"/>
{[0,1,6].includes(d)&&<path d="M-10 424L74 409L95 465L152 449L165 486L86 514L105 568L230 530L253 591L217 603L237 665L338 638L374 770H-10Z" fill="url(#water)" stroke="#fffdf0" strokeWidth="6"/>}
{['M-10 283L394 211Q455 204 483 245L835 781','M230 -20L413 780','M-20 619L1010 358','M607 -10L817 780','M0 110L1010 632'].map((a,i)=><g key={i}><path d={a} stroke="white" strokeWidth="19" fill="none"/><path d={a} stroke={i<3?'#ffdc93':'#fff1d8'} strokeWidth="10" fill="none"/></g>)}
{[[60,199],[87,210],[163,160],[821,100],[844,89],[908,132],[388,343],[359,356],[555,665],[574,686],[954,423],[923,437],[257,512],[225,522],[177,314],[194,329],[680,562],[699,551],[494,119],[508,129],[890,649],[107,72],[133,77],[312,685],[290,701]].map(([x,y],i)=><use key={i} href="#tree" x={x} y={y}/>)}
</svg>}
export default function Map({d,stops,open}){
const [z,zoom]=useState(1),[pos,move]=useState([0,0]),[full,expand]=useState(false),drag=useRef(),box=useRef()
const points=stops.length===1?[[50,50]]:coords[d]
function adjust(n){zoom(n);move([0,0])}
function pan(e){if(!drag.current)return;let {width,height}=box.current.getBoundingClientRect();move([width,height].map((w,i)=>{let a=w*(z-1)/2;return Math.min(a,Math.max(-a,[e.clientX,e.clientY][i]-drag.current[i]))}))}
return <section className={'map '+(full?'full':'')} ref={box}>
<div className="canvas" style={{transform:`translate(${pos[0]}px,${pos[1]}px) scale(${z})`,cursor:z>1?'grab':'default',touchAction:z>1?'none':'auto'}} onPointerDown={e=>{if(z>1&&!e.target.closest('button')){drag.current=[e.clientX-pos[0],e.clientY-pos[1]];e.currentTarget.setPointerCapture(e.pointerId)}}} onPointerMove={pan} onLostPointerCapture={()=>drag.current=null}>
<Ground d={d}/>
{d===0&&<><img className="castle" src="/6.webp" alt=""/><img className="boat" src="/15.webp" alt=""/><i className="bay">大阪灣</i><span className="district">大阪市</span></>}
<svg className="ground" viewBox="0 0 1000 760" preserveAspectRatio="none">{['#fff','#fa654d'].map((c,i)=><path key={c} d={points.map(([x,y],j)=>{let [a,b]=points[j-1]||[];return j?`Q${(x+a)*5+(j%2?40:-42)} ${(y+b)*3.8+65} ${x*10} ${y*7.6}`:`M${x*10} ${y*7.6}`}).join(' ')} stroke={c} strokeWidth={i?6:11} strokeDasharray={i?'10 12':''} strokeLinecap="round" fill="none"/>)}</svg>
{stops.map(([time,name,art],i)=><button className="pin" key={i} style={{left:points[i][0]+'%',top:points[i][1]+'%'}} onClick={()=>open(i)}><img src={'/'+art+'.webp'} alt=""/><b>{i+1}</b><strong>{name}</strong></button>)}
</div>
<div className="tag"><MapPin size={16}/> 行程示意圖</div>
<button className="expand" aria-label="切換全螢幕" onClick={()=>expand(!full)}>{full?<Minimize/>:<Maximize/>}</button>
<div className="zoom"><button aria-label="放大" disabled={z>=2.5} onClick={()=>adjust(z+.5)}><Plus/></button><button aria-label="縮小" disabled={z<=1} onClick={()=>adjust(z-.5)}><Minus/></button><button aria-label="重設" onClick={()=>adjust(1)}><LocateFixed/></button></div>
</section>}