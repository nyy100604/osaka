import {useState,useRef,useEffect} from 'react'
import {Volume2,Check,ArrowRight,Square,Headphones,BookOpen,ExternalLink} from 'lucide-react'
import {lessons,manners} from './lessons'
const categories=['全部',...new Set(lessons.map(l=>l[0]))]
export function Rules(){
return <section className="guide"><div className="hero"><div><small>LOCAL NOTES　/　旅途小提醒</small><h2>在日本，這些事要留意</h2><p>先看當地規定，再看店家和場館標示。下方把可能受罰的行為、場地限制與日常習慣分開列出。</p></div><BookOpen size={64}/></div><div className="rules">{manners.map(([type,title,body,source,url],i)=><section key={title}><small className={'badge b'+Math.min(i,3)}>{type}</small><h3>{title}</h3><p>{body}</p><a href={url} target="_blank" rel="noreferrer">{source} <ExternalLink size={14}/></a></section>)}</div></section>
}
export function English({start}){
const [id,pick]=useState(start),[cat,filter]=useState('全部'),[blind,hide]=useState(false),[reveal,see]=useState(false),[done,mark]=useState([]),[playing,play]=useState(''),[error,warn]=useState('')
const utter=useRef(null),timer=useRef()
const [topic,title,q,zh,tip,a,az,atip]=lessons[id]
const visible=lessons.map((v,i)=>i).filter(i=>cat==='全部'||lessons[i][0]===cat)
function stop(){clearTimeout(timer.current);utter.current=null;window.speechSynthesis?.cancel();play('')}
useEffect(()=>{try{mark(JSON.parse(localStorage.getItem('osakaStudy')||'[]'))}catch{}window.speechSynthesis?.getVoices();return ()=>{clearTimeout(timer.current);utter.current=null;window.speechSynthesis?.cancel()}},[])
function select(n){stop();warn('');pick(n);see(false)}
function speak(text,rate,key){
stop();warn('')
if(playing===key)return
try{
const engine=window.speechSynthesis
if(!engine||!window.SpeechSynthesisUtterance)throw Error()
const u=new SpeechSynthesisUtterance(text)
utter.current=u;u.lang='en-US';u.rate=rate
const voices=engine.getVoices().filter(v=>/^en[-_]/i.test(v.lang))
const best=voices.find(v=>v.localService&&/^en[-_]US$/i.test(v.lang))||voices.find(v=>/^en[-_]US$/i.test(v.lang))||voices[0]
if(best)u.voice=best
const finish=failed=>{if(utter.current!==u)return;clearTimeout(timer.current);utter.current=null;play('');if(failed)warn('發音未啟動。請用 Safari 或 Chrome 開啟，確認裝置已安裝英文語音，並檢查音量。')}
u.onend=()=>finish(false);u.onerror=()=>finish(true)
timer.current=setTimeout(()=>finish(true),15000)
play(key);if(engine.paused)engine.resume();engine.speak(u)
}catch{warn('這個瀏覽器無法發音，請下載檔案後用 Safari 或 Chrome 開啟。');play('')}
}
function toggle(){const next=done.includes(id)?done.filter(x=>x!==id):[...done,id];mark(next);try{localStorage.setItem('osakaStudy',JSON.stringify(next))}catch{}}
return <section className="guide">
<div className="hero"><div><small>ENGLISH　/　出發前練習</small><h2>今天，換你開口！</h2><p>先聽問句，跟讀一次，再切到聽力模式試著聽懂對方。對答與班次都是練習示例。</p></div><div className="progress"><b>{done.length} / {lessons.length}</b><progress value={done.length} max={lessons.length}/>已學會</div></div>
<div className="chips">{categories.map(t=><button key={t} aria-pressed={t===cat} onClick={()=>{filter(t);select(lessons.findIndex(l=>t==='全部'||l[0]===t))}}>{t}</button>)}</div>
<div className="classes">
<aside>{visible.map(i=><button key={i} aria-pressed={i===id} onClick={()=>select(i)}><b>{String(i+1).padStart(2,'0')}</b>{lessons[i][1]}{done.includes(i)&&<Check size={17}/>}</button>)}</aside>
<section className="lesson"><div className="row"><h2>{title}</h2><button className="listen" aria-pressed={blind} onClick={()=>{hide(!blind);see(false)}}><Headphones size={17}/>{blind?'回到跟讀':'聽力模式'}</button></div>
<small>{topic}　·　美式英文優先，使用裝置語音</small>
{[[q,zh,tip],[a,az,atip]].map(([text,tr,grammar],i)=><div className={'line line'+i} key={i}><div className="row"><b>{i?'對方可能說':'你可以問'}</b><div>{[1,.7].map((r,j)=>{const key=i+'-'+j;return <button key={key} aria-label={(i?'回覆':'問句')+(j?'慢速':'正常')+'播放'} aria-pressed={playing===key} onClick={()=>speak(text,r,key)}>{playing===key?<Square size={14}/>:<Volume2 size={17}/>}{playing===key?'停止':j?'慢速':'原速'}</button>})}</div></div>
{!blind||reveal?<><h3 lang="en">{text}</h3><p>{tr}</p><div className="explain"><b>文法</b>　{grammar}</div></>:<p>先按播放，聽聽看你能認出幾個字。</p>}</div>)}
{error&&<p role="alert">{error}</p>}
{blind&&<button className="reveal" onClick={()=>see(!reveal)}>{reveal?'再聽一次，隱藏文字':'查看英文、翻譯與文法'}</button>}
<div className="row finish"><button onClick={toggle} aria-pressed={done.includes(id)}><Check size={17}/>{done.includes(id)?'已學會':'標記學會'}</button><button onClick={()=>select(visible[(visible.indexOf(id)+1)%visible.length])}>{visible.at(-1)===id?'回到第一課':'下一課'}<ArrowRight size={17}/></button></div>
</section></div></section>
}
