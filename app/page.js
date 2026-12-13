'use client'
import {useState,useEffect,useRef} from 'react'
import {CalendarDays,Plane,Heart,X,MapPin,Footprints,TrainFront,ChevronRight,Navigation,Utensils,Camera,Map as MapIcon,ExternalLink} from 'lucide-react'
import {English,Rules} from './Guide'
import {Headphones,BookOpen} from 'lucide-react'
import Map from './Map'
import {days} from './data'
const week='二三四五六日一',short=['難波','城堡・海港','道頓堀','京都','堺市','住吉・長居','難波']
const urls=['https://www.nankai.co.jp/tc_railway/access-timetable','https://www.kaiyukan.com/info/faq/','https://www.ipponmatsu.co.jp/support/reserve.html','https://kyoto.travel/','https://www.sakai-tcb.or.jp/spot/detail/98','https://osaka-info.jp/zh-Hant-TW/spot/nagai-botanical-garden/','https://www.nankai.co.jp/tc_railway/access-timetable']
const refs=['南海電鐵時刻表','海遊館入館資訊','一本松海運訂票資訊','京都觀光資訊','大仙公園資訊','長居植物園資訊','南海電鐵時刻表']
export default function Home(){
const [view,setView]=useState(0),[start,begin]=useState(0)
const [d,day]=useState(0),[modal,show]=useState(null),[fav,save]=useState([]),dialog=useRef()
const [title,area,note,stops]=days[d],detail=stops[modal],key=d+'-'+modal
useEffect(()=>{try{save(JSON.parse(localStorage.osaka27v2||'[]'))}catch{}},[])
useEffect(()=>{if(modal!==null){dialog.current.showModal();dialog.current.scrollTop=0}else dialog.current.close()},[modal])
function toggle(){let a=fav.includes(key)?fav.filter(x=>x!==key):[...fav,key];save(a);try{localStorage.osaka27v2=JSON.stringify(a)}catch{}}
return <main>
<header><div className="brand"><img src="/0.webp" alt=""/><div><h1>大阪散步日和</h1><small>OSAKA TRIP  <em>✦</em>  2027</small></div></div>
<div className="dates"><CalendarDays size={18}/>2027.03.16 — 03.22 <span>7 天 6 夜</span></div>
<div className="actions"><button onClick={()=>show('flight')} aria-label="航班資訊"><Plane/><span>航班資訊</span></button><button onClick={()=>show('fav')} aria-label="我的收藏"><Heart/><span>我的收藏</span>{fav.length||''}</button></div></header>
<div className="switcher">{['行程地圖','英文聽說','日本禮儀'].map((v,i)=>{let Icon=[MapIcon,Headphones,BookOpen][i];return <button key={v} aria-pressed={view===i} onClick={()=>{setView(i);if(i===1)begin(0)}}><Icon size={18}/>{v}</button>})}</div>
{view===1?<English start={start}/>:view===2?<Rules/>:<>
<nav>{days.map((a,i)=><button key={i} aria-pressed={d===i} onClick={e=>{day(i);e.currentTarget.scrollIntoView({inline:'nearest',block:'nearest'})}}><b>DAY {i+1}</b><span>3/{16+i} 週{week[i]}</span><small>{short[i]}</small></button>)}</nav>
<div className="layout">
<article><div className="heading"><div><h2>{title}</h2><p><MapPin size={15}/>{area}</p></div><img src={'/'+[1,13,15,11,6,9,3][d]+'.webp'} alt=""/></div>
<div className="list">{stops.map(([time,name,art,type,,,via],i)=><div key={i}><button className="stop" onClick={()=>show(i)}><b>{i+1}</b><time>{time}</time><strong>{name}</strong><small>{type}</small><ChevronRight size={16}/></button>{i<stops.length-1&&<div className="via">{/電鐵|地鐵|JR|阪急|巴士/.test(via)?<TrainFront/>:<Footprints/>}{via}</div>}</div>)}</div>
<div className="memo"><span>✦</span>{note}</div></article>
<Map key={d} d={d} stops={stops} open={show}/>
</div>
<footer>日本當地時間・路線為示意，點選景點查看導航 <a href={urls[d]} target="_blank" rel="noreferrer">{refs[d]} ↗</a></footer></>}
<dialog ref={dialog} onCancel={()=>show(null)} onClick={e=>{if(e.target===dialog.current)show(null)}}><div className="inside"><button className="close" aria-label="關閉" onClick={()=>show(null)}><X/></button>
{modal==='flight'?<><h2>我的航班</h2>{[['3/16（二）','台灣虎航','桃園 TPE','大阪 KIX','06:55','10:25'],['3/22（一）','捷星航空','大阪 KIX','桃園 TPE','23:10','01:30 ⁺¹']].map(([date,air,from,to,t,u])=><div className="ticket" key={date}>{date}　{air}<h3>{from}　<Plane size={18}/>　{to}</h3><b>{t}　 →　 {u}</b></div>)}<p>各地當地時間。回程於 3/23（二）凌晨抵達桃園，記得先安排接送。</p></>:modal==='fav'?<><h2>我的收藏</h2>{!fav.length&&<p>點開景點，按下愛心就能收藏在這台裝置上。</p>}{fav.map(k=>{let [a,b]=k.split('-').map(Number);return <button key={k} className="saved" onClick={()=>{setView(0);day(a);show(b)}}>3/{16+a}　{days[a][3][b][1]} <ChevronRight/></button>})}</>:detail&&<>
<div className="preview"><img src={'/'+detail[2]+'.webp'} alt=""/><div><time>3/{16+d} 週{week[d]} · {detail[0]}</time><h2>{detail[1]}</h2></div></div>
{d===2&&(modal===0||modal===4)&&<div className="ticket">出示給售票人員看<p lang="ja">今日はシャボン玉のまことさんがガイドをする便はありますか？ 何時の便ですか？</p>今天有吹泡泡的 Makoto 先生帶的船嗎？是幾點的班次？</div>}
<h3><Camera/> {detail[3]}安排</h3><p>{detail[4]}</p>
<h3><Utensils/> 吃什麼</h3><p>{detail[5]}</p>
<h3><MapIcon/> 接下來</h3><p>{detail[6]}{modal<stops.length-1?' → '+stops[modal+1][1]:''}</p>
<a href={d===1&&modal<2?'https://www.osakacastle.net/guide/':d===1&&modal===5?'https://www.skybldg.co.jp/observatory/information/':urls[d]} target="_blank" rel="noreferrer">{d===1&&modal<2?'大阪城參觀資訊':d===1&&modal===5?'梅田展望台':refs[d]} <ExternalLink size={15}/></a>
<button className="practice" onClick={()=>{begin([[1,4,7,10,8],[10,9,6,9,9,10],[11,14,15,6,12],[3,10,10,7,17],[10,9,7,10,3],[10,10,17,9,17],[5,17,15,2,18]][d][modal]);show(null);setView(1);window.scrollTo(0,0)}}><Headphones size={18}/>練習這一站的英文</button>
<div className="bottom"><button onClick={toggle} aria-label="收藏景點" aria-pressed={fav.includes(key)}><Heart fill={fav.includes(key)?'#f86250':'none'}/></button><a target="_blank" rel="noreferrer" href={'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(detail[7])}><Navigation size={18}/> Google 地圖導航</a></div></>}
</div></dialog></main>}
