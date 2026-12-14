import {createRoot} from "react-dom/client"
const ASSETS:Record<string,string>={
  "产品动画.mp4": "素材/产品动画.mp4",
  "上身效果.webp": "素材/上身效果.webp",
  "中文.woff2": "素材/中文.woff2",
  "作品画板04.webp": "素材/作品画板04.webp",
  "作品画板10.webp": "素材/作品画板10.webp",
  "作品画板16.webp": "素材/作品画板16.webp",
  "作品画板22.webp": "素材/作品画板22.webp",
  "作品画板26.webp": "素材/作品画板26.webp",
  "作品画板32.webp": "素材/作品画板32.webp",
  "作品画板38.webp": "素材/作品画板38.webp",
  "作品画板44.webp": "素材/作品画板44.webp",
  "作品画板50.webp": "素材/作品画板50.webp",
  "作品画板56.webp": "素材/作品画板56.webp",
  "作品画板62.webp": "素材/作品画板62.webp",
  "作品画板63.webp": "素材/作品画板63.webp",
  "冰椰.webp": "素材/冰椰.webp",
  "包袋正面.webp": "素材/包袋正面.webp",
  "唱片.webp": "素材/唱片.webp",
  "少女挂件.webp": "素材/少女挂件.webp",
  "工作台.webp": "素材/工作台.webp",
  "手写.woff2": "素材/手写.woff2",
  "斑斓.webp": "素材/斑斓.webp",
  "横版.webp": "素材/横版.webp",
  "毕业展.jpg": "素材/毕业展.jpg",
  "毕业展.mp4": "素材/毕业展.mp4",
  "浪浪.webp": "素材/浪浪.webp",
  "海天.webp": "素材/海天.webp",
  "海岛配色.webp": "素材/海岛配色.webp",
  "海盐.webp": "素材/海盐.webp",
  "海边店铺.webp": "素材/海边店铺.webp",
  "电量.webp": "素材/电量.webp",
  "破框.jpg": "素材/破框.jpg",
  "破框.mp4": "素材/破框.mp4",
  "福气.webp": "素材/福气.webp",
  "秉汉.webp": "素材/秉汉.webp",
  "穿过边界.webp": "素材/穿过边界.webp",
  "竖版.webp": "素材/竖版.webp",
  "站姿挥手.webp": "素材/站姿挥手.webp",
  "纸带竖版.webp": "素材/纸带竖版.webp",
  "纸纹.webp": "素材/纸纹.webp",
  "羊年海报.webp": "素材/羊年海报.webp",
  "羊气十足.jpg": "素材/羊气十足.jpg",
  "羊气十足.mp4": "素材/羊气十足.mp4",
  "翻盖与搭扣.webp": "素材/翻盖与搭扣.webp",
  "艺术家挂件.webp": "素材/艺术家挂件.webp",
  "茶杯.webp": "素材/茶杯.webp",
  "蓝岸.webp": "素材/蓝岸.webp",
  "西文.woff2": "素材/西文.woff2",
  "角色动作.webp": "素材/角色动作.webp",
  "踢开难字.webp": "素材/踢开难字.webp",
  "雕塑挂件.webp": "素材/雕塑挂件.webp",
  "雕塑笔筒.webp": "素材/雕塑笔筒.webp",
  "青柠.webp": "素材/青柠.webp",
  "鞠躬.webp": "素材/鞠躬.webp"
}
import * as React from "react"
import { useState, useRef, useEffect } from "react"
import { motion, useReducedMotion, useMotionValue, useSpring, AnimatePresence, useScroll, useTransform } from "framer-motion"
const RenderTarget={current:()=>"web",canvas:"canvas",thumbnail:"thumbnail"}
import { createPortal } from "react-dom"

const pic=(name:string|{src:string}):string=>typeof name==="string"?(ASSETS[name.includes(".")?name:name+".webp"]||name):name.src
// 首屏和浏览用轻量资源，查看大图仍然保留原文件。
const previews:Record<string,string>={
 "文创短片封面": "轻量/文创短片封面.webp",
 "上身效果": "轻量/上身效果.webp",
 "作品画板04": "轻量/作品画板04.webp",
 "作品画板10": "轻量/作品画板10.webp",
 "作品画板16": "轻量/作品画板16.webp",
 "作品画板22": "轻量/作品画板22.webp",
 "作品画板26": "轻量/作品画板26.webp",
 "作品画板32": "轻量/作品画板32.webp",
 "作品画板38": "轻量/作品画板38.webp",
 "作品画板44": "轻量/作品画板44.webp",
 "作品画板50": "轻量/作品画板50.webp",
 "作品画板56": "轻量/作品画板56.webp",
 "作品画板62": "轻量/作品画板62.webp",
 "作品画板63": "轻量/作品画板63.webp",
 "小熊": "轻量/小熊.webp",
 "小熊小屏": "轻量/小熊小屏.webp",
 "工作台": "轻量/工作台.webp",
 "横版": "轻量/横版.webp",
 "毕业展": "轻量/毕业展.webp",
 "海天": "轻量/海天.webp",
 "海天小屏": "轻量/海天小屏.webp",
 "海岛配色": "轻量/海岛配色.webp",
 "海边店铺": "轻量/海边店铺.webp",
 "电量": "轻量/电量.webp",
 "破框": "轻量/破框.webp",
 "穿过边界": "轻量/穿过边界.webp",
 "穿过边界小屏": "轻量/穿过边界小屏.webp",
 "穿过边界相纸": "轻量/穿过边界相纸.webp",
 "羊年海报": "轻量/羊年海报.webp",
 "羊年海报小屏": "轻量/羊年海报小屏.webp",
 "羊年海报相纸": "轻量/羊年海报相纸.webp",
 "翻盖与搭扣": "轻量/翻盖与搭扣.webp",
 "翻盖与搭扣小屏": "轻量/翻盖与搭扣小屏.webp",
 "翻盖与搭扣相纸": "轻量/翻盖与搭扣相纸.webp",
 "蓝岸": "轻量/蓝岸.webp",
 "蓝岸小屏": "轻量/蓝岸小屏.webp",
 "蓝岸相纸": "轻量/蓝岸相纸.webp"
}
const preview=(photo:string)=>previews[photo.replace(/\.(jpg|webp)$/,"")]||pic(photo)
const smallCover=typeof window!=="undefined"&&window.matchMedia("(max-width:679px)").matches
const heroImage=(photo:string)=>preview(photo+(smallCover?"小屏":(photo==="海天"||photo==="小熊"?"":"相纸")))
// 观察占位框本身。大图集往往超出框的数倍，直接观察图像会过早下载。
function useNear<T extends Element>(ref:React.RefObject<T>,distance=180){
 const [near,reveal]=useState(false)
 useEffect(()=>{
  const el=ref.current
  if(!el||near)return
  if(!('IntersectionObserver' in window)){reveal(true);return}
  const io=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){reveal(true);io.disconnect()}
  },{root:el.closest("dialog"),rootMargin:distance+"px 0px"})
  io.observe(el)
  return()=>io.disconnect()
 },[ref,near,distance])
 return near
}
function fallbackImage(e:React.SyntheticEvent<HTMLImageElement>,original:string){
 const img=e.currentTarget
 if(img.dataset.retried||!original)return
 img.dataset.retried="1"
 img.src=original
}

const ink="#132F55", blue="#254F7B", sun="#FFDA43", ivory="#FCFBF6"
const han='"BH-Han","Noto Sans SC",sans-serif', mark='"BH-Mark","Permanent Marker",cursive',en='"BH-Latin","Montserrat",sans-serif'
const flow:React.CSSProperties={width:"100%",position:"relative",boxSizing:"border-box",fontFamily:han,color:ink,fontSize:16,lineHeight:1.6}
const abs:React.CSSProperties={position:"absolute",display:"block"}
const bare:React.CSSProperties={border:0,padding:0,background:"none",font:"inherit",color:"inherit",textDecoration:"none",cursor:"pointer",WebkitTapHighlightColor:"transparent",lineHeight:1.4}
const center:React.CSSProperties={display:"flex",justifyContent:"center",alignItems:"center"}
const sh="0 2px 3px rgba(40,44,68,.12), 0 13px 25px -6px rgba(28,43,56,.17)"
const spring={type:"spring" as const,stiffness:220,damping:21,mass:.88}
const staticView=()=>RenderTarget.current()===RenderTarget.canvas||RenderTarget.current()===RenderTarget.thumbnail
function useSize(){
 const node=useRef<HTMLDivElement>(null)
 const [size,setSize]=useState(()=>typeof window==="undefined"?{w:1200,h:780}:{w:document.documentElement.clientWidth,h:window.innerHeight})
 const low=useReducedMotion()
 const poster=staticView()
 useEffect(()=>{
  const el=node.current
  if(!el)return
  function read(){
   if(!el||el.offsetWidth<1)return
   const w=el.offsetWidth,h=poster?(w<680?Math.min(890,w*2.08):Math.max(740,Math.min(w*.635,1000))):window.innerHeight
   setSize(o=>o.w===w&&o.h===h?o:{w,h})
  }
  read()
  const ro=new ResizeObserver(read);ro.observe(el)
  window.addEventListener("resize",read)
  return()=>{ro.disconnect();window.removeEventListener("resize",read)}
 },[poster])
 return {node,...size,phone:size.w<680,compact:size.w<980,still:poster||!!low,poster}
}
function Type(){
 return <style>{`
 @font-face{font-family:BH-Mark;src:url("轻量/手写.woff2") format("woff2");font-display:swap;font-weight:400}
 @font-face{font-family:BH-Latin;src:url("轻量/西文.woff2") format("woff2");font-display:swap;font-weight:100 900}
 @font-face{font-family:BH-Han;src:url("${pic("中文.woff2")}") format("woff2");font-display:swap;font-weight:100 900}
 @font-face{font-family:BH-Han;src:url("轻量/中文.woff2") format("woff2");font-display:swap;font-weight:100 900;unicode-range:U+20-7E,U+B7,U+D7,U+2014,U+2019,U+3001-3002,U+4E00,U+4E09,U+4E0B,U+4E0D-4E0E,U+4E1A,U+4E1C,U+4E3B,U+4E60,U+4E8E,U+4E9A,U+4EA7,U+4EBA,U+4F18,U+4F1A,U+4F20,U+4F4F,U+4F5C,U+4F60,U+5019,U+505A,U+5148,U+5168,U+5173-5174,U+518C,U+5199,U+51FA,U+5212,U+521B,U+5230,U+5236,U+524D,U+52A8,U+5305,U+5341,U+5357,U+540C,U+540E,U+5411,U+544A,U+547C,U+548C,U+5496,U+54C1,U+54EA,U+5561,U+559C,U+56DE,U+56FD-56FE,U+5728,U+573A,U+5757,U+590D,U+5927,U+5929,U+5934,U+5947,U+5956,U+597D,U+59FF,U+5B50,U+5B66,U+5B9E,U+5BFB-5BFC,U+5C0F,U+5C4A,U+5C55,U+5CB8,U+5DF2,U+5E26,U+5E74,U+5E7F,U+5E97,U+5F00,U+5F20,U+5F62,U+5FF5,U+6001,U+6210-6211,U+624B,U+6253,U+6263,U+627E,U+628A,U+62A5,U+62B1,U+62DB,U+6309,U+630E,U+6325,U+642D,U+6536,U+653E,U+6548,U+6587,U+6599,U+659C,U+65F6,U+662F,U+666F,U+672C,U+672F,U+673A,U+6765,U+676F,U+677F,U+6784,U+679C,U+67E5,U+6846,U+6982,U+6B22,U+6B63,U+6BD5,U+6C14,U+6C49,U+6D6A,U+6D77,U+6DF7,U+718A,U+724C,U+7269,U+751F,U+753B,U+754C,U+7684,U+76D6,U+76EE,U+7701,U+770B,U+7740,U+7834,U+79C0,U+79C9,U+79D1,U+7A0B,U+7A7F,U+7AD9,U+7B2C,U+7B49,U+7BB1,U+7CBE,U+7CFB,U+7EB8-7EB9,U+7ED3,U+7ED9,U+7F8A,U+7FFB,U+8054,U+80CC,U+80FD,U+81F4,U+822A,U+8272,U+827A,U+82AC,U+8349,U+84DD,U+88C5,U+897F,U+8981,U+89C6,U+89C9,U+89D2,U+8BA1,U+8BA4,U+8BA9,U+8BBE,U+8BD5,U+8BF7,U+8C22,U+8C61,U+8D5B,U+8D70,U+8D77,U+8DB3,U+8DDF,U+8EAC,U+8FB9,U+8FBE,U+8FC7,U+8FCE,U+9009,U+901F,U+9053,U+90AE,U+90E8,U+91CD,U+957F,U+95E8,U+95EE,U+9662,U+96C6,U+9762,U+97A0,U+9875-9876,U+9879,U+9996,U+FF0C}
 .bh-page *{box-sizing:border-box}
 .bh-page :focus-visible{outline:3px solid #0074c9;outline-offset:5px}
 .bh-page ::selection{color:#132F55;background:#ffe272}
 .bh-page button,.bh-page a{touch-action:manipulation}
 @media(prefers-reduced-motion:reduce){.bh-page *{transition:none!important;animation:none!important}}
 `}</style>
}
function Star({size=35,color=sun,style={}}:{size?:number,color?:string,style?:React.CSSProperties}){
 return <svg aria-hidden="true" viewBox="0 0 52 58" width={size} height={size*1.11} fill="none" style={{display:"block",flexShrink:0,overflow:"visible",...style}}><path stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" d="M24 2 Q27 22 30 24 L50 28 Q32 30 30 33 L27 55 Q24 38 21 33 L2 30 Q19 26 21 24 Z"/></svg>
}
function Arrow({size=24,rotate=0,c=ink}:{size?:number,rotate?:number,c?:string}){
 return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" style={{display:"inline-block",flexShrink:0,transform:"rotate("+rotate+"deg)"}} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16 Q12 15 28 16 M18 6 L28 16 L18 26"/></svg>
}
function Tape({rot=5}:{rot?:number}){
 return <span aria-hidden style={{...abs,left:"35%",top:"-4%",width:"30%",height:"10%",background:"repeating-linear-gradient(100deg,#f9dc80d9 0px,#f6d77bd9 2px,#f8df8cd9 3px)",opacity:.94,clipPath:"polygon(0% 0%,100% 0%,99% 16%,100% 27%,98% 34%,100% 49%,99% 62%,100% 83%,99% 100%,0% 100%,1% 88%,0 72%,2% 65%,0% 54%,1.5% 36%,0 20%)",boxShadow:"0 2px 4px #0001",transform:"rotate("+rot+"deg)"}}/>
}
function Tear({bottom=false}:{bottom?:boolean}){
 const points=Array.from({length:255},(_,i)=>(100*i/254).toFixed(2)+"% "+(42+Math.sin(i/8)*11+Math.sin(23*i)*13+Math.sin(9.12*i)*14).toFixed(1)+"%").join(",")
 return <div aria-hidden style={{...abs,pointerEvents:"none",left:0,width:"100%",height:21,...(bottom?{bottom:-1}:{top:-1}),backgroundColor:ivory,backgroundImage:"url("+pic("纸纹")+")",backgroundSize:"700px auto",clipPath:"polygon(0 100%,"+points+",100% 100%)",transform:bottom?"none":"rotate(180deg)"}}/>
}
function linkScroll(anchor:string,still:boolean){
 return (e:React.MouseEvent<HTMLAnchorElement>)=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  const dest=document.getElementById(anchor)
  if(!dest)return
  e.preventDefault()
  dest.scrollIntoView({behavior:still?"instant":"smooth",block:anchor==="sketchbook"?"center":"start"})
  if(window.location.hash)history.replaceState(history.state,"",location.pathname+location.search)
 }
}

// Use the browser's native hotspot for precise clicks. The particles never receive pointer events.
const paperPlaneArt='<path d="M3 3L32 14 19 18 13 31Z" fill="#ffda43" stroke="#fffef6" stroke-width="5.8" stroke-linejoin="round"/><path d="M3 3L32 14 19 18 13 31Z" fill="#ffda43" stroke="#132f55" stroke-width="2.4" stroke-linejoin="round"/><path d="M4 4L19 18 13 30Z" fill="#fffef6" stroke="#132f55" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 3L16 20 20 22 19 18Z" fill="#3c6593" stroke="#132f55" stroke-width="1.45" stroke-linejoin="round"/>'
const bearPawArt='<g stroke-linecap="round" stroke-linejoin="round"><path d="M7 19C2 18 1 11 5 9Q8 8 10 11C8 3 13 1 16 4L18 7C20 1 28 5 25 12C30 8 34 15 29 20Q32 29 24 31Q20 32 16 30C5 33 2 24 7 19Z" fill="#fff7e2" stroke="#fff" stroke-width="4.8"/><path d="M7 19C2 18 1 11 5 9Q8 8 10 11C8 3 13 1 16 4L18 7C20 1 28 5 25 12C30 8 34 15 29 20Q32 29 24 31Q20 32 16 30C5 33 2 24 7 19Z" fill="#fff3d2" stroke="#132f55" stroke-width="2.05"/><g fill="#67422e"><ellipse cx="7.3" cy="14.4" rx="2" ry="2.6" transform="rotate(-28 7.3 14.4)"/><ellipse cx="13.8" cy="9.3" rx="2.15" ry="2.9" transform="rotate(-13 13.8 9.3)"/><ellipse cx="21.5" cy="10.3" rx="2.18" ry="2.9" transform="rotate(13 21.5 10.3)"/><ellipse cx="27" cy="16" rx="1.95" ry="2.65" transform="rotate(28 27 16)"/><path d="M9 24C8 21 11 20 12 18C15 13 20 14 22 19C24 21 27 23 24 26C22 28 19 26 17 26C14 26 11 29 9 24Z"/></g><path d="M17 24Q11 20 14.7 19Q16 18.6 17 20Q18 18.6 19.3 19Q23 20 17 24Z" fill="#ffda43"/></g>'
const cursorArt=(art:string,pressed=false)=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35"><g transform="'+(pressed?'translate(2 1.6) scale(.83)':'translate(0 0)')+'">'+art+'</g></svg>')
const tipArt='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><circle cx="4" cy="4" r="3.25" fill="#132f55" stroke="#fffef6" stroke-width="1.5"/></svg>')
const cursorRules=`
@media (hover:hover) and (pointer:fine) and (forced-colors:none){
 .bh-page[data-bh-live]{--bh-tip:url("${tipArt}") 4 4,auto}
 .bh-page[data-bh-live] [data-bh-sticker]{--bh-tip:none}
 .bh-page{cursor:var(--bh-tip,url("${cursorArt(paperPlaneArt)}") 3 3,auto)}
 .bh-page :is(p,h2,h3,figcaption){cursor:text}
 .bh-page :is(video,input,textarea,select,[contenteditable=true]){cursor:auto}
 .bh-page :is(a,button):not([style*="zoom-"]),.bh-page :is(a,button):not([style*="zoom-"]) *{cursor:var(--bh-tip,url("${cursorArt(bearPawArt)}") 13 4,pointer)!important}
 .bh-page :is(a,button):not([style*="zoom-"]):active,.bh-page :is(a,button):not([style*="zoom-"]):active *{cursor:var(--bh-tip,url("${cursorArt(bearPawArt,true)}") 13 4,pointer)!important}
}
.bh-follow,.bh-follow *{pointer-events:none!important;user-select:none;box-sizing:border-box}
.bh-follow{display:block;position:fixed;left:0;top:0;width:0;height:0;z-index:2147483645;will-change:transform}
.bh-follow>span{display:block;position:absolute;opacity:0;transition:opacity .09s,transform .24s cubic-bezier(.22,1.6,.4,1)}
.bh-follow .bh-plane,.bh-follow .bh-paw{width:35px;height:35px;transform:scale(.43) rotate(-22deg);filter:drop-shadow(0 2px 1px #0c284138)}
.bh-follow .bh-plane{top:-3px;left:-3px;transform-origin:3px 3px;background:url("${cursorArt(paperPlaneArt)}") center/contain no-repeat}
.bh-follow .bh-paw{top:-4px;left:-13px;transform-origin:13px 4px;background:url("${cursorArt(bearPawArt)}") center/contain no-repeat}
.bh-follow[data-mode=plane] .bh-plane,.bh-follow[data-mode=paw] .bh-paw{opacity:1;transform:scale(1)}
.bh-follow .bh-note{left:0;top:0;translate:-50% -50%;min-width:88px;white-space:nowrap;padding:6px 13px 7px 14px;background:#ffda43;border:3px solid #fffef6;color:#132f55;box-shadow:0 3px 8px #0a203b36,inset 0 0 0 1.5px #132f55;border-radius:36px 29px 38px 32px / 33px 37px 32px 36px;font:400 19px/1.1 ${mark};letter-spacing:-.35px;text-align:center;transform-origin:center;transform:scale(.17) rotate(25deg)}
.bh-follow .bh-note:after{content:"";display:inline-block;width:17px;height:17px;margin:0 0 -2px 6px;background:#132f55;clip-path:polygon(6% 85%,65% 23%,22% 27%,20% 11%,94% 4%,89% 78%,73% 78%,75% 37%,17% 96%)}
.bh-follow[data-mode=note] .bh-note{opacity:1;transform:rotate(-6deg) scale(1);transition-delay:.035s}
.bh-follow[data-down]>span{transition-duration:.075s;transform:scale(.79) rotate(-9deg)!important}
`
function FlightCursor({still}:{still:boolean}){
 // Only the decoration trails the pointer. The browser keeps the exact click position.
 const tuning={stiffness:430,damping:33,mass:.4,restDelta:.08,restSpeed:1}
 const x=useSpring(0,tuning),y=useSpring(0,tuning)
 const heading=useSpring(0,{stiffness:300,damping:30,restDelta:.12,restSpeed:1})
 useEffect(()=>{
  if(still||typeof window==="undefined")return
  const fine=window.matchMedia("(hover:hover) and (pointer:fine) and (forced-colors:none) and (prefers-reduced-motion:no-preference)")
  if(!fine.matches)return
  const follower=document.createElement("span")
  follower.className="bh-follow";follower.setAttribute("aria-hidden","true")
  const piece=(name:string)=>{const p=document.createElement("span");p.className=name;follower.appendChild(p);return p}
  piece("bh-plane");piece("bh-paw")
  const note=piece("bh-note")
  let tx=0,ty=0,frame=0,down=false,scope:HTMLElement|null=null,course=0,stamp=0
  const paint=()=>{
   const plane=follower.dataset.mode==="plane"
   const speed=Math.hypot(tx-x.get(),ty-y.get())
   follower.style.transform="translate3d("+x.get()+"px,"+y.get()+"px,0)"+(plane?" rotate("+heading.get()+"deg) scale("+(1-Math.min(.065,speed/1300))+")":"")
  }
  const offX=x.on("change",paint),offY=y.on("change",paint),offHeading=heading.on("change",paint)
  let lastX=-1,lastY=0,lastTime=0,sequence=0
  const live=new Map<HTMLSpanElement,Animation>()
  const finish=(el:HTMLSpanElement)=>{live.delete(el);el.remove()}
  const glint=(root:HTMLElement,x:number,y:number,size:number,dx:number,dy:number,burst:boolean)=>{
   if(live.size>=18)return
   const sp=document.createElement("span"),turn=(++sequence%3-1)*14
   sp.setAttribute("aria-hidden","true")
   sp.className="bh-spark"
   Object.assign(sp.style,{position:"fixed",pointerEvents:"none",left:x-size/2+"px",top:y-size/2+"px",width:size+"px",height:size+"px",zIndex:"2147483646",background:sequence%3===0?"#fffefa":"#ffda43",clipPath:"polygon(50% 0,63% 36%,100% 50%,63% 62%,50% 100%,38% 62%,0 50%,38% 36%)"})
   root.appendChild(sp)
   const a=sp.animate([{opacity:.84,transform:"translate(0,0) rotate("+turn+"deg) scale(.55)"},{offset:.27,opacity:1,transform:"translate("+dx*.57+"px,"+dy*.57+"px) rotate("+(turn+19)+"deg) scale(1)"},{opacity:0,transform:"translate("+dx+"px,"+dy+"px) rotate("+(turn+72)+"deg) scale(.06)"}],{duration:burst?525:335,easing:"ease-out"})
   live.set(sp,a);a.onfinish=()=>finish(sp);a.oncancel=()=>finish(sp)
  }
  function hide(){
   if(frame)cancelAnimationFrame(frame)
   frame=0;down=false;lastX=-1
   scope?.removeAttribute("data-bh-live");scope=null
   follower.remove()
   x.stop();y.stop();heading.stop();stamp=0
  }
  function follow(el:Element|null,cx:number,cy:number){
   const page=el?.closest<HTMLElement>(".bh-page")
   if(!fine.matches||!page||!el||el.closest("video,input,select,textarea,[contenteditable=true],[style*='zoom-']")){hide();return}
   const control=el.closest("a,button")
   if(!control&&el.closest("p,h2,h3,figcaption")){hide();return}
   const root=el.closest<HTMLElement>("dialog[open]")||document.body
   const fresh=!follower.isConnected||root!==follower.parentElement
   if(scope!==page){
    scope?.removeAttribute("data-bh-live")
    scope=page;scope.setAttribute("data-bh-live","")
   }
   if(fresh)root.appendChild(follower)
   const label=control?.getAttribute("data-bh-sticker")
   const mode=label?"note":control?"paw":"plane"
   const changed=follower.dataset.mode!==mode
   if(changed)follower.dataset.mode=mode
   if(label&&note.textContent!==label)note.textContent=label
   follower.toggleAttribute("data-down",down)
   // Keep the badge legible even when hovering a card at the edge.
   const nextX=label?Math.max(71,Math.min(cx,window.innerWidth-71)):cx
   const nextY=label?Math.max(34,Math.min(cy,window.innerHeight-34)):cy
   if(fresh){x.jump(nextX);y.jump(nextY)}
   else{
    if(tx!==nextX)x.set(nextX)
    if(ty!==nextY)y.set(nextY)
   }
   tx=nextX;ty=nextY
   if(fresh||changed)paint()
   return root
  }
  let mx=0,my=0
  function react(e:PointerEvent){
   if(e.pointerType!=="mouse"||!(e.target instanceof Element)){hide();return}
   down=!!(e.buttons&1)
   if(e.type==="pointermove"){
    const dx=e.clientX-mx,dy=e.clientY-my
    const elapsed=e.timeStamp-stamp
    // The folded nose points north-west at rest. Always take the shorter turn.
    if(stamp&&elapsed<180&&Math.hypot(dx,dy)>Math.max(1.5,elapsed*.1)){
     const target=135+Math.atan2(dy,dx)*180/Math.PI
     course=target+360*Math.round((course-target)/360)
     heading.set(course)
    }
    stamp=e.timeStamp
    mx=e.clientX;my=e.clientY
   }else if(!scope||e.type!=="pointerover"){
    mx=e.clientX;my=e.clientY
   }
   const root=follow(e.target,e.clientX,e.clientY)
   if(!root||typeof follower.animate!=="function")return
   if(e.type==="pointerdown"&&e.button===0){
    for(let i=0;i<7;i++){
     const angle=(i+.35)*Math.PI*2/7,r=i%2?37:52
     glint(root,mx+Math.cos(angle)*9,my+Math.sin(angle)*9,i%2?11:16,Math.cos(angle)*r,Math.sin(angle)*r,true)
    }
   }else{
    if(e.type!=="pointermove"||down||e.timeStamp-lastTime<66||follower.dataset.mode!=="plane")return
    const distance=Math.hypot(mx-lastX,my-lastY)
    if(lastX>=0&&distance<34)return
    if(lastX>=0&&distance<200&&e.timeStamp-lastTime<160){
     const rear=(heading.get()+45)*Math.PI/180
     glint(root,x.get()+Math.cos(rear)*22,y.get()+Math.sin(rear)*22,sequence%2?8:11,sequence%2?5:-4,10,false)
    }
   }
   lastX=mx;lastY=my;lastTime=e.timeStamp
  }
  function retarget(){
   if(!scope||frame||down)return
   frame=requestAnimationFrame(()=>{frame=0;follow(document.elementFromPoint(mx,my),mx,my)})
  }
  const out=(e:PointerEvent)=>{if(!e.relatedTarget)hide()}
  const keys=(e:KeyboardEvent)=>{if(e.key==="Tab"||e.key==="Escape")hide()}
  const events=["pointerover","pointermove","pointerdown","pointerup"] as const
  for(const event of events)document.addEventListener(event,react,{passive:true,capture:true})
  document.addEventListener("scroll",retarget,{capture:true,passive:true})
  document.addEventListener("pointerout",out,true)
  document.addEventListener("pointercancel",hide,true)
  document.addEventListener("keydown",keys,true)
  document.addEventListener("visibilitychange",hide)
  window.addEventListener("blur",hide)
  fine.addEventListener("change",hide)
  return()=>{
   for(const event of events)document.removeEventListener(event,react,true)
   document.removeEventListener("scroll",retarget,true)
   document.removeEventListener("pointerout",out,true)
   document.removeEventListener("pointercancel",hide,true)
   document.removeEventListener("keydown",keys,true)
   document.removeEventListener("visibilitychange",hide)
   window.removeEventListener("blur",hide)
   fine.removeEventListener("change",hide)
   hide();offX();offY();offHeading()
   live.forEach((a,sp)=>{a.cancel();sp.remove()});live.clear()
  }
 },[still,x,y,heading])
 return <style>{cursorRules}</style>
}
type PostcardData={slug:string;name:string;label:string;photo:string;alt:string;time?:string}
function Postcard({data,i,w,h,phone,still,hot,select,px,py,progress,inkColor}:{
 data:PostcardData;i:number;w:number;h:number;phone:boolean;still:boolean;hot:number;select:(n:number)=>void
 px:ReturnType<typeof useMotionValue<number>>;py:ReturnType<typeof useMotionValue<number>>;progress:ReturnType<typeof useMotionValue<number>>;inkColor:string
}){
 const side=i%2?1:-1, small=i>=2
 const angle=(phone?[-10,10,7,-7]:[-11,9,7,-7])[i]
 const wide=phone?w*(small?.258:.336):Math.min(w*(small?.171:.235),h*(small?.245:.35))
 const lateral=phone?(small?.326:.284):(small?.188:.304)
 const depth=small?1.4:.82
 const yPercent=phone?[.424,.399,.68,.658][i]:[.466,.457,.718,.707][i]
 const active=hot===i
 const leaving=useTransform(progress,[0,.82],[0,(small?-.20:.09)*h])
 const skid=useTransform(progress,[0,.7],[0,side*w*(small?.172:.088)])
 const lean=useTransform(progress,[0,.78],[0,side*(small?29:-11)])
 const x=useTransform(px,k=>k*(small?-18:12)),y=useTransform(py,k=>k*(small?-6:6))
 const tip=useTransform(px,k=>k*depth*6)
 return <motion.div style={{...abs,pointerEvents:"none",left:"calc("+(50+side*lateral*100)+"% - "+wide*.5+"px)",top:h*yPercent,width:wide,zIndex:active?8:small?4:2,x:still?0:skid,y:still?0:leaving,rotate:still?0:lean}}>
  <motion.div style={{position:"relative",margin:0,y:"-50%"}}>
   <motion.div style={{x:still?0:x,y:still?0:y,rotateY:still?0:tip,transformPerspective:850}}>
    <motion.a data-bh-sticker="See work" href={"#"+data.slug} aria-label={"打开"+data.name} onHoverStart={()=>select(i)} onHoverEnd={()=>select(-1)} onFocus={()=>select(i)} onBlur={()=>select(-1)}
     style={{...bare,pointerEvents:"auto",display:"block",padding:small?"4%":"4% 4% 3%",position:"relative",background:"#fffef9",boxShadow:active?"0 18px 35px #15274940,0 2px 4px #0001":sh,color:inkColor,transformOrigin:"50% 65%"}}
     initial={still?false:{rotate:side*32,y:60,scale:.62,opacity:0}}
     animate={{rotate:active&&!still?0:angle,scale:active&&!still?1.09:1,y:active&&!still?-10:0,opacity:1}}
     transition={{...spring,opacity:{duration:.35},delay:0}} whileTap={still?undefined:{scale:.95}}>
     <span style={{display:"block",position:"relative",overflow:"hidden",aspectRatio:small?"1.65":phone?"1.13":"1.48"}}>
      <motion.img alt={data.alt} src={heroImage(data.photo)} decoding="async" onError={e=>fallbackImage(e,pic(data.photo))} animate={{scale:active&&!still?1.075:1}} transition={{duration:.48}} draggable={false} style={{display:"block",width:"100%",height:"100%",objectFit:"cover"}}/>
      {small&&<span style={{...abs,...center,gap:5,bottom:"6%",right:"4%",borderRadius:80,color:"white",background:"#0a152ad9",fontFamily:en,fontSize:phone?9:Math.max(10,wide*.05),fontWeight:700,padding:phone?"2px 5px":"3px 7px"}}>
      <svg aria-hidden width={phone?7:9} height={phone?7:9} viewBox="0 0 10 10"><path d="M1 0L10 5 1 10Z" fill="white"/></svg>{data.time}</span>}
     </span>
     {!small&&!phone&&<span style={{display:"flex",alignItems:"center",justifyContent:"space-between",fontFamily:mark,lineHeight:1.12,marginTop:"3.2%",fontSize:wide*.068}}>{data.label}<Arrow rotate={-40} size={wide*.093}/></span>}
     {!small&&<Tape rot={i?3:-5}/>}
    </motion.a>
   </motion.div>
  </motion.div>
 </motion.div>
}
function Flight({still,wave,phone,inkColor,accent}:{still:boolean;wave:boolean;phone:boolean;inkColor:string;accent:string}){
 const route="M-8 133 C39 70 100 62 112 89 C131 131 61 119 89 83 C116 46 183 71 228 27"
 return <div aria-hidden style={{...abs,left:phone?"-1%":"2%",top:phone?"25.5%":"12.9%",width:phone?"21%":"19.5%",maxWidth:380,transform:"rotate(-4deg)",pointerEvents:"none"}}>
  <svg viewBox="0 0 255 146" style={{display:"block",width:"100%",overflow:"visible"}}>
   <motion.path d={route} fill="none" stroke={inkColor} strokeWidth={phone?4:2} strokeDasharray="6 7" strokeLinecap="round" opacity=".7" initial={still?false:{strokeDashoffset:315,opacity:0}} animate={{strokeDashoffset:0,opacity:.72}} transition={{duration:1.7,ease:"easeOut"}}/>
  </svg>
  <motion.span key={String(wave)} style={{...abs,top:0,left:0,width:"100%",height:"100%",transformOrigin:"88% 18%",filter:"drop-shadow(0 3px 1px #102a5226)"}} initial={still?false:{x:"-80%",y:"69%",rotate:-20,opacity:0}} animate={still?{}:{x:["-80%","-47%","-44%","-38%","0%"],y:["69%","40%","54%","31%","0%"],rotate:[-20,40,206,376,360],opacity:[0,1,1,1,1]}} transition={{duration:1.35,ease:"easeOut"}}>
   <svg viewBox="0 0 255 146" style={{width:"100%",overflow:"visible"}}><g transform="rotate(-8 225 26)">
   <path d="M190 21L254 1L226 52L218 32Z" fill="#fffef7" stroke="#fffef7" strokeWidth="4" strokeLinejoin="round"/>
   <path d="M218 32L208 45L208 28L254 1Z" fill="#3a6498"/>
   <path d="M218 32L225 52L254 1Z" fill={accent}/><path d="M208 45L220 38L218 32Z" fill={inkColor}/>
   </g></svg>
  </motion.span>
  {!phone&&<span style={{...abs,top:"76%",left:"52%",fontFamily:mark,fontSize:"clamp(13px,1.35vw,24px)",color:inkColor,transform:"rotate(-8deg)"}}>From Sanya</span>}
 </div>
}
interface CoverProps{cursorOn?:boolean;plane?:boolean;allowMotion?:boolean;frameImage?:string;sheepImage?:string;style?:React.CSSProperties; signature?:string; name?:string; title?:string; intro?:string; sky?:string; character?:string;  leftImage?:string; rightImage?:string; inkColor?:string; accent?:string}
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 780
 */
function SeasideCover(props:CoverProps){
 const {w,h,node,phone,compact,still:calm}=useSize()
 const still=calm||props.allowMotion===false
 const {signature="Binghan",name="熊秉汉",title="Portfolio",intro="产品概念设计  /  品牌视觉  /  动态设计",inkColor=ink,accent=sun}=props
 const [wave,pose]=useState(false)
 const [hover,focus]=useState("")
 const dx=useMotionValue(0),dy=useMotionValue(0)
 const px=useSpring(dx,{stiffness:98,damping:17}),py=useSpring(dy,{stiffness:98,damping:17})
 const height=phone?Math.max(620,Math.min(h,Math.max(755,w*1.98),920)):Math.max(610,Math.min(h,w*.84,1090))
 const u=phone?Math.min(w/390,height/730):Math.min(w/1240,height/758)
 const heroFont=phone?Math.min(w*.17,109):Math.min(w*.117,height*.185,229)
 const charH=phone?Math.min(height*.455,w*.86):Math.min(height*.57,w*.455)
 const photos:PostcardData[]=[
 {name:"文艺复兴重混计划",slug:"remix",label:"Renaissance Remix",photo:props.leftImage||"翻盖与搭扣",alt:"达芬奇斜挎包"},
 {name:"蓝岸咖啡",slug:"lanan",label:"Lan’an Coffee",photo:props.rightImage||"蓝岸",alt:"蓝岸咖啡品牌物料"},
 {name:"破框",slug:"beyond",label:"Beyond the Frame",photo:props.frameImage||"穿过边界",alt:"毕业展动态海报",time:"00:15"},
 {name:"羊气十足",slug:"baa-boom",label:"Baa Boom!",photo:props.sheepImage||"羊年海报",alt:"羊气十足动画",time:"00:50"}]
 const [hot,setHot]=useState(-1)
 const {scrollYProgress:page}=useScroll({target:node,offset:["start start","end start"]})
 const lift=useTransform(page,[0,1],[0,-height*.21])
 const backdrop=useTransform(page,[0,1],[1,1.18])
 const nameScale=useTransform(page,[0,.74],[1,.68])
 const drift=useTransform(page,[0,1],[0,height*.15])
 const airX=useTransform(px,n=>-n*13),airY=useTransform(py,n=>-n*10)
 const bearX=useTransform(px,n=>n*13),bearY=useTransform(py,n=>n*6)
 const tilt=useTransform(px,n=>n*1.7)
 const tint=["#ffad5b","#02cbfe","#8277ff","#ff7661"][hot]||"#a0ceff"
 const accentInk=["#733e24","#034995","#3a247f","#a2362d"][hot]||inkColor
 const bottom=height*(phone?.161:.061)
 const size=phone?(w<355?12:13):compact?15:16
 const stamp:React.CSSProperties={position:"relative",display:"inline-flex",alignItems:"center",gap:8,fontSize:size,fontWeight:700,letterSpacing:".01em",whiteSpace:"nowrap"}
 function nav(id:string,label:string){
  return <motion.a style={{...bare,...stamp,padding:phone?"10px 1px":"10px 6px"}} href={"#"+id} onClick={linkScroll(id,still)} onHoverStart={()=>focus(id)} onHoverEnd={()=>focus("")} whileTap={{scale:.95}} key={id}>{label}<motion.span aria-hidden style={{...abs,height:3,bottom:6,left:2,right:2,background:accent,rotate:-4,transformOrigin:"0%"}} initial={false} animate={{scaleX:hover===id?1:0}}/></motion.a>
 }
 return <div className="bh-page" lang="zh-CN" ref={node} style={{...flow,...props.style,color:inkColor}}><Type/>{props.cursorOn!==false&&<FlightCursor still={still}/>}
  <section id="home" aria-label="熊秉汉的视觉设计作品集" onPointerMove={e=>{if(still||e.pointerType!=="mouse")return;const box=e.currentTarget.getBoundingClientRect();dx.set((e.clientX-box.left)*2/box.width-1);dy.set((e.clientY-box.top)*2/box.height-1)}} onPointerLeave={()=>{dx.set(0);dy.set(0)}} style={{width:"100%",position:"relative",height,overflow:"hidden",background:"#bad9f0",isolation:"isolate"}}>
   <motion.div style={{...abs,inset:0,transformOrigin:"50% 90%",scale:still?1:backdrop}}>
   <img alt="" src={props.sky||heroImage("海天")} onError={e=>fallbackImage(e,pic("海天"))} draggable={false} style={{...abs,top:0,left:phone?"-16%":"0%",width:phone?"132%":"100%",height:"100%",objectFit:"fill",pointerEvents:"none"}}/>
   {phone&&<img alt="" src={props.sky||heroImage("海天")} onError={e=>fallbackImage(e,pic("海天"))} draggable={false} style={{...abs,bottom:0,left:"-30%",width:"160%",height:"185%",pointerEvents:"none",objectFit:"fill",maskImage:"linear-gradient(to top,black 0%, black 17%, transparent 22%)",WebkitMaskImage:"linear-gradient(to top,black 0%,black 17%,transparent 22%)"}}/>}
   </motion.div>
   <motion.div aria-hidden style={{...abs,inset:0,pointerEvents:"none",mixBlendMode:"soft-light"}} initial={false} animate={{backgroundColor:tint,opacity:hot>=0?.97:.21}} transition={{duration:still?0:.5}}/>
   <motion.div aria-hidden style={{...abs,top:"-14%",left:0,width:"100%",height:"115%",maskImage:"linear-gradient(black 0%,black 58%,transparent 88%)",pointerEvents:"none"}} initial={false} animate={{backgroundColor:tint,opacity:hot>=0?.27:0}} transition={{duration:still?0:.5}}/>
   <div style={{position:"relative",height,width:"100%",maxWidth:1810,margin:"0 auto"}}>
    <header style={{...abs,zIndex:7,top:phone?17:24,left:phone?"4.4%":"4.7%",right:phone?"4.4%":"4.7%",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
     <a aria-label="回到首页" href="#home" onClick={linkScroll("home",still)} style={{...bare,...center,gap:phone?5:10,color:inkColor}}>
      <Star size={phone?17:25} color={accent} style={{transform:"rotate(-9deg)"}}/>
      <span style={{fontFamily:mark,fontWeight:400,fontSize:phone?(w<355?17:20):29,transform:"rotate(-4deg)"}}>{signature}</span>
      {!compact&&<span style={{fontSize:15,fontWeight:800,marginLeft:4,letterSpacing:1}}>{name}</span>}
     </a>
     <nav style={{...center,gap:phone?(w<385?10:14):compact?28:44}} aria-label="主要导航">
      {nav("works","作品")}{(!phone||w>=364)&&nav("sketchbook","画册")}{nav("about","关于我")}
      <motion.a href="#contact" onClick={linkScroll("contact",still)} whileHover={{y:-2,rotate:-3}} whileTap={{scale:.96}} style={{...bare,...stamp,gap:phone?3:7,padding:phone?"8px 13px":"11px 21px",background:inkColor,color:"white",borderRadius:99}}>联系我<Arrow rotate={-38} size={phone?15:20} c="white"/></motion.a>
     </nav>
    </header>
    <motion.div style={{...abs,top:height*(phone?.133:.11),width:"100%",textAlign:"center",zIndex:1,scale:still?1:nameScale,y:still?0:lift}}>
     <motion.h1 aria-label={title} animate={{color:accentInk}} transition={{duration:still?0:.45}} style={{margin:0,lineHeight:1.14,fontSize:heroFont,fontWeight:400,fontFamily:mark,color:inkColor,letterSpacing:"-.034em",whiteSpace:"nowrap",textAlign:"center",WebkitTextStroke:heroFont*.148+"px white",paintOrder:"stroke fill",filter:"drop-shadow(0 .045em .004em rgba(46,89,133,.18))",userSelect:"none",transform:"rotate(-4deg)"}}>
      {Array.from(title).map((letter,i)=><motion.span aria-hidden key={i} style={{display:"inline-block",whiteSpace:"pre",paintOrder:"stroke fill",transformOrigin:"center bottom"}} initial={still?false:{opacity:0,y:-40,rotate:i%2?15:-15,scale:.77}} animate={{opacity:1,y:0,rotate:0,scale:1}} transition={{...spring,delay:.04*i}}>{letter}</motion.span>)}
     </motion.h1>
     <svg aria-hidden viewBox="0 0 254 22" style={{...abs,width:heroFont*1.89,left:"50%",top:"102%",transform:"translateX(-59%) rotate(-5deg)",overflow:"visible"}}><motion.path d="M1 15Q89 -1 247 6 Q173 8 117 19" fill="none" stroke={accent} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" initial={still?false:{pathLength:0}} animate={{pathLength:1}} transition={{duration:.57,delay:.36}}/></svg>
     <span style={{...abs,top:phone?"135%":"91%",left:phone?"50%":"62.6%",fontFamily:en,fontSize:phone?10.5:compact?10:13,fontWeight:700,letterSpacing:".14em",transform:phone?"translateX(-50%)":"rotate(-5deg)"}}>2023 — 2026</span>
    </motion.div>
    {props.plane!==false&&<motion.div style={{...abs,inset:0,pointerEvents:"none",x:still?0:airX,y:still?0:airY}}><Flight phone={phone} still={still} wave={wave} inkColor={inkColor} accent={accent}/></motion.div>}
    {photos.map((data,i)=><Postcard key={data.slug} data={data} i={i} w={Math.min(1810,w)} h={height} phone={phone} still={still} hot={hot} select={setHot} px={px} py={py} progress={page} inkColor={inkColor}/>)}
    <motion.div style={{...abs,inset:0,pointerEvents:"none",zIndex:5,y:still?0:drift}}>
    <div aria-hidden style={{...abs,background:"#2a3b2845",borderRadius:"50%",bottom:bottom*.91,height:charH*.047,width:charH*.37,left:"50%",transform:"translateX(-50%)",filter:"blur(9px)"}}/>
    <div style={{...abs,zIndex:4,bottom,left:"50%",transform:"translateX(-50%)",width:charH*.53,height:charH}}>
     <motion.button type="button" aria-label={wave?"收起问候":"跟小熊打招呼"} aria-pressed={wave} onClick={()=>pose(!wave)} style={{...bare,...abs,width:"100%",height:"100%",bottom:0,left:0,pointerEvents:"auto",x:still?0:bearX,y:still?0:bearY,transformOrigin:"50% 85%"}} initial={still?false:{scale:.87,rotate:4,y:25}} animate={{scale:1,rotate:0}} whileHover={still?undefined:{rotate:-3,scale:1.035}} whileTap={{scale:.94}} transition={spring}>
      <motion.img draggable={false} key={String(wave)} src={props.character||heroImage("小熊")} onError={e=>fallbackImage(e,pic("站姿挥手"))} alt="背着包、抱着速写本挥手的秉汉" initial={still?false:{scale:.94,rotate:3}} animate={{scale:1,rotate:0}} transition={spring} style={{display:"block",width:"100%",height:"100%",objectFit:"contain",objectPosition:"center bottom",filter:"drop-shadow(0px 7px 3px rgba(50,39,38,.13))"}}/>
     </motion.button>
     {wave&&<motion.div initial={still?false:{scale:.6}} animate={{scale:1}} style={{...abs,top:phone?"-16%":"-2%",left:"85%",whiteSpace:"nowrap",borderRadius:"50%",background:"white",padding:"6% 12%",transform:"rotate(9deg)",font:(phone?20:Math.max(24,36*u))+"px "+mark}}>Hi!</motion.div>}
    </div>
    </motion.div>
    <motion.div aria-hidden style={{...abs,pointerEvents:"none",inset:0,zIndex:3,x:still?0:airX,y:still?0:airY,rotate:still?0:tilt}}>
     {[[phone?81:85,phone?26:20,1],[phone?89:90,phone?30:18,.44],[phone?6:5,phone?56:68,.6]].map(([x,y,scale],i)=><motion.span key={i} style={{...abs,top:y+"%",left:x+"%"}} initial={false} animate={still?{}:{rotate:[-8,15,-8],scale:[1,1.18,1]}} transition={{repeat:Infinity,duration:3.5+i,delay:i*.55,ease:"easeInOut"}}><Star color={accent} size={(phone?26:Math.max(32,u*57))*scale}/></motion.span>)}
     {wave&&!still&&Array.from({length:11},(_,i)=><motion.span key={"wave"+i} style={{...abs,left:"50%",top:"50%"}} initial={{x:0,y:0,scale:0}} animate={{x:Math.cos(i/11*Math.PI*2)*charH*.55,y:Math.sin(i/11*Math.PI*2)*charH*.42,scale:[.2,1.1,.2],opacity:[1,1,0],rotate:165}} transition={{duration:.96,delay:(i%3)*.06}}><Star size={phone?16:27} color={i%2?accent:"#fff"}/></motion.span>)}
     {!phone&&<svg viewBox="0 0 95 40" width={86*u} style={{...abs,bottom:"24%",right:"6.5%",overflow:"visible"}}><path d="M0 23q11-21 22-4t22-3t22-3t23-4" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round"/></svg>}
    </motion.div>
    <div style={{...abs,zIndex:5,bottom:height*(phone?.05:.067),left:phone?"4.4%":"5%",background:"#fffefa",padding:phone?"8px 11px 9px":height<725||compact?"9px 13px":"12px 19px",boxShadow:"1px 3px 5px #16355116",transform:"rotate(-3deg)"}}>
     <div style={{fontSize:phone?17:height<725||compact?20:27,fontWeight:900,lineHeight:1.43}}>你好，我是{name}。</div>
     <div style={{fontSize:phone?Math.min(10.8,w*.029):height<725||compact?12:15,fontWeight:600,lineHeight:1.6,whiteSpace:"pre",marginTop:3}}>{intro}</div>
    </div>
    <motion.a href="#works" onClick={linkScroll("works",still)} aria-label="向下查看作品" style={{...bare,...abs,...center,right:phone?"4.4%":"6.2%",bottom:height*(phone?.057:.082),zIndex:6,borderRadius:100,padding:phone?(w<355?"11px 9px":"12px 12px"):"15px 24px",background:accent,boxShadow:"0 3px 0px #63501e40",gap:8,color:inkColor,fontSize:phone?(w<355?12:14):17,fontWeight:800}} whileHover={{rotate:3,y:3}} whileTap={{scale:.96}}>看作品<Arrow rotate={90} c={inkColor} size={phone?18:24}/></motion.a>
   </div>
   <Tear bottom/>
  </section>
 </div>
}
type Work={title:string;scope:string;headline:string;summary:string;cover:string;alt:string;slug:string;english:string;accent:string;paper:string}
const repertoire:Work[]=[
 {title:"文艺复兴 · 重混计划",english:"Renaissance Remix",scope:"产品概念、场景效果图与动画",slug:"remix",headline:"把一幅名作缩到掌心，还能认出来吗？",summary:"我从六件文创里挑出两个主角，让他们在工作台上见面。蒙娜丽莎吹着泡泡糖，挂在背包上。大卫的卷发里，插着几支画笔。",cover:"上身效果",alt:"翻盖与搭扣",accent:"#75452B",paper:"#f6efe5"},
 {title:"蓝岸咖啡",english:"Lan’an Coffee",scope:"品牌形象与包装设计",slug:"lanan",headline:"离开海边，怎样一眼认出蓝岸？",summary:"在三亚，海风和一杯冰咖啡常常一起出现。我想把这种感觉带到街上。门头能铺开一整片海，纸杯上只留得下一道浪，两者要让人看出是同一家店。",cover:"海边店铺",alt:"海岛配色",accent:"#164E99",paper:"#eaf3fc"},
 {title:"羊气十足",english:"Baa Boom!",scope:"角色设计与 MG 动画",slug:"baa-boom",headline:"新年第一件事，先给自己打个气。",summary:"年末的最后一天，羊嘭嘭连站起来的力气都没了。我把「打气」拆成三个动作。踢开难字，踩着唱片跳舞，最后给观众递上一个福字。每做完一件事，电量就升一格。",cover:"羊年海报",alt:"电量",accent:"#B82B24",paper:"#fff4d9"},
 {title:"破框",english:"Beyond the Frame",scope:"毕业设计展主视觉与动态海报",slug:"beyond",headline:"一张海报里，先看年份，还是先看作品？",summary:"给三亚学院 2027 毕业设计展做主视觉时，我先用高亮的黄色交代年份，再用取景框把视线引向创作的人和过程。横版、竖版和动态海报各自有不同的阅读顺序。",cover:"穿过边界",alt:"横版",accent:"#202688",paper:"#efeffd"}
]
type Piece={title?:string;scope?:string;headline?:string;summary?:string;cover?:string;alt?:string}
interface AlbumProps{archiveTitle?:string;archiveNote?:string;effects?:boolean;style?:React.CSSProperties;heading?:string;label?:string;works?:Piece[];sheepFilm?:string;frameFilm?:string;showFilm?:string;inkColor?:string;accent?:string}
const chapterFirst=[4,26,56,63],chapterLast=[25,55,62,68], featured=[9,34,59,67]
const plateNames=[
 "文艺复兴 · 重混计划","从名画到随身物件","把艺术带出博物馆","笔触、材质与色彩","好奇心实验室","翻盖与搭扣的结构草图","达芬奇斜挎包","街头上身效果","蒙娜丽莎挂件","达芬奇挂件","灵感工作室","大卫雕像笔筒","笔筒的桌面场景","米开朗基罗挂件","大卫艺术马克杯","杯柄的握持空间","书桌上的艺术","六件文创的设计线索","穿搭与随身物件","挂件的四种场景","近看刺绣与材质","文创全系列",
 "蓝岸咖啡","把海边的记忆装进杯子","海岸与品牌字标","海蓝、活力红与暖沙白","浪浪的诞生","角色三视图","角色动作与表情","海滩上的小憩","咖啡车与立体场景","骑向海边","四幅海岛插画","海岸图形库","蓝岸手提袋","贴纸组合","外带包装系统","系列物料与周边","组合陈列","杯身与包装","日常饮用场景","四款海岛饮品","四种口味的海报","指尖上的蓝岸","点单场景","今日推荐","海边店铺","室内空间构想","移动咖啡车","海岛推广海报","横竖画幅延展","户外广告应用",
 "羊气十足","新年给自己打气","羊嘭嘭的四种表情","七幕分镜","奔跑与踢字的动作设计","电量表与场景配色","新年贺卡",
 "破框","让目光穿过画框","目光与笔尖","纸带在横竖版中的走向","折面上的网点","从圆心到落版"
]
const sheets=[
 {first:4,src:"作品画板04"},{first:10,src:"作品画板10"},{first:16,src:"作品画板16"},{first:22,src:"作品画板22"},
 {first:26,src:"作品画板26"},{first:32,src:"作品画板32"},{first:38,src:"作品画板38"},{first:44,src:"作品画板44"},{first:50,src:"作品画板50"},
 {first:56,src:"作品画板56"},{first:62,src:"作品画板62"},{first:63,src:"作品画板63"}
]
const chapterOf=(n:number)=>chapterLast.findIndex(k=>n<=k)
const cyclePage=(n:number,group=-1)=>{
 const start=group<0?4:chapterFirst[group],end=group<0?68:chapterLast[group],count=end-start+1
 return start+((n-start)%count+count)%count
}
function Plate({n,eager=false,zoom=false}:{n:number;eager?:boolean;zoom?:boolean}){
 const slot=useRef<HTMLSpanElement>(null),near=useNear(slot,330)
 const sheet=sheets.find(s=>n>=s.first&&n<=Math.min(s.first+5,chapterLast[chapterOf(s.first)]))!
 const offset=n-sheet.first
 const count=Math.min(6,chapterLast[chapterOf(n)]-sheet.first+1)
 const rect:React.CSSProperties={...abs,width:(count===1?100:200)+"%",height:Math.ceil(count/2)*100+"%",maxWidth:"none",maxHeight:"none",left:-(offset%2)*100+"%",top:-Math.floor(offset/2)*100+"%"}
 const full=eager&&(zoom||!smallCover)
 const [ready,decoded]=useState("")
 return <span ref={slot} style={{...abs,inset:0,background:"#edeadf",overflow:"hidden",pointerEvents:"none"}}>
  {(eager||near)&&<img alt={plateNames[n-4]} draggable={false} src={preview(sheet.src)} onError={e=>fallbackImage(e,pic(sheet.src))} decoding="async" style={rect}/>}
  {full&&<img key={sheet.src} alt="" aria-hidden draggable={false} src={pic(sheet.src)} decoding="async" onLoad={()=>decoded(sheet.src)} style={{...rect,opacity:ready===sheet.src?1:0,transition:"opacity .14s"}}/>}
 </span>
}
const pageTurn={duration:.52,ease:[.22,.82,.19,1] as [number,number,number,number]}
function BookReader({start,phone,still,close,projects,group=-1}:{start:number;phone:boolean;still:boolean;close:()=>void;projects:Work[];group?:number}){
 const [n,pick]=useState(start),[large,enlarge]=useState(false),[dir,sign]=useState(1)
 const overlay=useRef<HTMLDialogElement>(null),viewer=useRef<HTMLDivElement>(null),begin=useRef([0,0])
 const lo=group<0?4:chapterFirst[group],hi=group<0?68:chapterLast[group]
 const label=projects[chapterOf(n)].title
 const move=(k:number)=>{sign(k>=n?1:-1);enlarge(false);pick(cyclePage(k,group))}
 const btn:React.CSSProperties={...bare,...center,gap:7,minHeight:44,minWidth:44,flexShrink:0,color:"white",padding:phone?"8px 10px":"10px 15px",fontSize:phone?13:15,fontWeight:650,border:"1px solid #fffc",borderRadius:50}
 useEffect(()=>{
  const d=overlay.current;if(!d)return
  const prev=document.body.style.overflow
  document.body.style.overflow="hidden"
  d.showModal()
  return()=>{d.close();document.body.style.overflow=prev}
 },[])
 useEffect(()=>{const v=viewer.current;if(v){v.scrollLeft=large?(v.scrollWidth-v.clientWidth)*.5:0;v.scrollTop=large?(v.scrollHeight-v.clientHeight)*.5:0}},[large,n])
 return <dialog ref={overlay} lang="zh-CN" className="bh-page" aria-label="项目画册阅读器" onCancel={e=>{e.stopPropagation();e.preventDefault();large?enlarge(false):close()}}
  onKeyDown={e=>{if((e.target as HTMLElement).tagName==="INPUT")return;if(e.key==="ArrowRight")move(n+1);if(e.key==="ArrowLeft")move(n-1)}}
  style={{...flow,color:"white",position:"fixed",inset:0,width:"100vw",maxWidth:"100vw",height:"100dvh",maxHeight:"100dvh",margin:0,border:"none",background:"#0a203b",padding:0,overflow:"hidden"}}>
  <div style={{height:"100%",display:"flex",flexDirection:"column",padding:phone?"12px 0 20px":"18px 0 22px",gap:phone?13:18}}>
   <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 4%",gap:6}}>
    <span style={{fontWeight:800,fontSize:phone?14:20}}>{label}</span>
    <div style={{...center,gap:8}}>
     <button type="button" onClick={()=>enlarge(!large)} aria-pressed={large} style={{...btn,border:"none"}}>{large?"适应窗口":"放大细节"}</button>
     <button type="button" aria-label="关闭画册" onClick={close} style={btn}>关闭<span aria-hidden style={{fontFamily:en,fontSize:17}}>×</span></button>
    </div>
   </div>
   <div ref={viewer} style={{flex:1,minHeight:0,overflow:large?"auto":"hidden",overscrollBehavior:"contain",display:"grid",placeItems:large?"start":"center",containerType:"size",touchAction:large?"auto":"pan-y"} as React.CSSProperties}
    onTouchStart={e=>{begin.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{if(large)return;const t=e.changedTouches[0],dx=t.clientX-begin.current[0];if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(t.clientY-begin.current[1]))move(n+(dx>0?-1:1))}}>
     <motion.button key={n} type="button" style={{...bare,position:"relative",display:"block",overflow:"hidden",width:large?phone?"1250px":"max(140vw,1450px)":phone?"min(98vw,174cqh)":"min(94vw,174cqh)",aspectRatio:"16/9",cursor:large?"zoom-out":"zoom-in",boxShadow:"0 20px 60px #0003"}}
      initial={still?false:{opacity:.32,x:dir*70,rotate:dir*1.6}} animate={{opacity:1,x:0,rotate:0}} transition={{...pageTurn,duration:.34}}
      aria-label={large?"缩小原稿":"放大原稿"} onClick={()=>enlarge(!large)}><Plate n={n} eager zoom={large}/></motion.button>
   </div>
   <div style={{...center,flexDirection:"column",gap:phone?14:10,padding:"0 4%"}}>
    <div style={{...center,width:"100%",maxWidth:880,justifyContent:"space-between",gap:7}}>
     <button type="button" aria-label="上一页" style={btn} onClick={()=>move(n-1)}><Arrow c="#fffefa" size={20} rotate={180}/>{!phone&&"上一页"}</button>
     <div style={{textAlign:"center"}} aria-live="polite"><div style={{fontSize:phone?14:18,fontWeight:650}}>{plateNames[n-4]}</div><span style={{color:sun,fontFamily:en,fontWeight:600,fontSize:12}}>{n-lo+1} / {hi-lo+1}</span></div>
     <button type="button" aria-label="下一页" style={btn} onClick={()=>move(n+1)}>{!phone&&"下一页"}<Arrow c="#fffefa" size={20}/></button>
    </div>
    <input type="range" aria-label="定位画板" style={{width:"min(100%,880px)",accentColor:sun,cursor:"pointer",height:18,margin:0}} min={lo} max={hi} step={1} value={n} onChange={e=>move(Number(e.currentTarget.value))}/>
   </div>
  </div>
 </dialog>
}
function ArcPrint({n,distance,phone,progress,still,onChoose}:{n:number;distance:number;phone:boolean;progress:ReturnType<typeof useMotionValue<number>>;still:boolean;onChoose:()=>void}){
 const side=Math.sign(distance)
 const drop=useTransform(progress,[0,.53,1],[side*28,0,-side*23])
 const pivot=useTransform(progress,[0,.53,1],[-side*16,0,side*8])
 const driftX=useTransform(progress,[0,.53,1],[(phone?53:98),0,phone?-53:-98])
 const turn=distance*(phone?8:7)
 const delta=distance*(phone?89:86)
 const main=distance===0
 return <motion.div style={{...abs,pointerEvents:"none",left:phone?"12%":"25.5%",width:phone?"76%":"49%",top:"50%",aspectRatio:"16/9",zIndex:4-Math.abs(distance),x:still?0:driftX,y:still?0:drop,rotateZ:still?0:pivot}}>
 <motion.button type="button" aria-label={(main?"展开画册，":"切到画板，")+plateNames[n-4]} data-bh-sticker={main?"Open":undefined} style={{...bare,...abs,pointerEvents:"auto",inset:0,width:"100%",height:"100%",transformPerspective:1350,cursor:"pointer",padding:0,background:"#fffdf6",boxShadow:"0 22px 54px #00163050,0 2px 6px #08152c40",touchAction:"pan-y",border:"clamp(4px,.65vw,11px) solid #fffef9"}}
  initial={false} animate={{x:delta+"%",y:(-50+Math.abs(distance)*11)+"%",rotateY:-distance*19,rotateZ:turn,scale:main?1:.81,opacity:main?1:.88}} transition={still?{duration:0}:{...spring,damping:26}}
  whileHover={still?undefined:{scale:main?1.024:.85,opacity:1}} onClick={onChoose}><Plate n={n}/></motion.button>
 </motion.div>
}
function Archive({projects,still,phone,poster,heading,caption}:{projects:Work[];still:boolean;phone:boolean;poster:boolean;heading:string;caption:string}){
 const [n,set]=useState(9),[open,show]=useState(false)
 const stage=useRef<HTMLElement>(null)
 const {scrollYProgress:progress}=useScroll({target:stage,offset:["start end","end start"]})
 const markShift=useTransform(progress,[0,1],[-76,76])
 const drag=useRef<{id:number;x:number;y:number}|null>(null),swiped=useRef(false)
 const select=(k:number)=>set(cyclePage(k))
 const step=(dir:number)=>set(current=>cyclePage(current+dir))
 const btn:React.CSSProperties={...bare,...center,width:phone?46:54,height:phone?46:54,borderRadius:100,flexShrink:0,color:ink,backgroundColor:ivory,boxShadow:"0 3px 0 #081d3973",touchAction:"manipulation"}
 const arrow=(dir:-1|1)=><motion.button type="button" aria-label={dir===-1?"前一张画板":"后一张画板"} onClick={()=>step(dir)} style={btn}
  whileHover={{backgroundColor:sun,scale:still?1:1.07}} whileTap={{backgroundColor:sun,scale:still?1:.91}} transition={{duration:still?0:.15}}>
  <Arrow size={24} rotate={dir===-1?180:0}/>
 </motion.button>
 const group=chapterOf(n)
 return <section ref={stage} id="sketchbook" aria-label={heading} style={{position:"relative",isolation:"isolate",background:"#13345c",color:ivory,padding:phone?"66px 0 64px":"90px 0 88px",overflow:"hidden"}}>
  <div aria-hidden style={{...abs,inset:0,backgroundImage:"url("+pic("纸纹")+")",backgroundSize:"680px auto",mixBlendMode:"multiply",opacity:.9}}/>
  <Tear/>
  <motion.div aria-hidden style={{...abs,top:"12%",left:0,right:0,y:still?0:markShift,pointerEvents:"none"}}><Star color={sun} size={phone?22:42} style={{...abs,left:"10%",top:6,transform:"rotate(12deg)"}}/><Star color={sun} size={phone?13:26} style={{...abs,right:"11%",top:22,transform:"rotate(-13deg)"}}/></motion.div>
  <div style={{position:"relative",margin:"0 auto",maxWidth:phone||poster?"1640px":"clamp(940px,calc(280svh - 735px),1640px)"}}>
   <div style={{...center,gap:14,flexWrap:"wrap",marginBottom:phone?23:32}}>
    <h2 style={{fontSize:phone?30:"clamp(38px,4.2vw,63px)",fontWeight:900,margin:0,lineHeight:1.18}}>{heading}</h2>
    <span style={{font:(phone?20:34)+"px "+mark,color:sun,transform:"rotate(-6deg)"}}>{caption}</span>
   </div>
   <div style={{...center,gap:phone?10:28,flexWrap:"wrap",padding:"0 3%"}}>
    {["文艺复兴","蓝岸咖啡","羊气十足","破框"].map((k,i)=><button key={k} type="button" onClick={()=>select(featured[i])} aria-pressed={i===group} style={{...bare,position:"relative",lineHeight:1.4,fontSize:phone?13.5:17,fontWeight:700,color:i===group?sun:ivory,padding:"8px 4px"}}>{k}{i===group&&<motion.span style={{...abs,left:3,right:3,bottom:0,height:3,background:sun,rotate:-4}} initial={still?false:{scaleX:.1}} animate={{scaleX:1}}/>}</button>)}
   </div>
   <div style={{position:"relative",isolation:"isolate",zIndex:1,width:"100%",aspectRatio:phone?"1.75":"2.8",margin:phone?"16px 0 4px":"10px 0 0",touchAction:"pan-y",userSelect:"none"}}
     onPointerDown={e=>{
      if(!e.isPrimary||e.button!==0)return
      swiped.current=false
      drag.current={id:e.pointerId,x:e.clientX,y:e.clientY}
      const target=(e.target as Element).closest("button")||e.currentTarget
      target.setPointerCapture?.(e.pointerId)
     }}
     onPointerCancel={()=>{drag.current=null;swiped.current=false}}
     onPointerUp={e=>{
      const start=drag.current
      if(!start||e.pointerId!==start.id)return
      drag.current=null
      const dx=e.clientX-start.x
      if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(e.clientY-start.y)){swiped.current=true;step(dx<0?1:-1)}
     }}
     onClickCapture={e=>{if(swiped.current&&e.detail){e.preventDefault();e.stopPropagation();swiped.current=false}}}>
    {[-1,0,1].map(i=><ArcPrint key={cyclePage(n+i)} n={cyclePage(n+i)} phone={phone} distance={i} still={still} progress={progress} onChoose={()=>i===0?show(true):select(n+i)}/>)}
   </div>
   <div style={{...center,position:"relative",zIndex:2,gap:phone?12:34,padding:"0 5%"}}>
    {arrow(-1)}
    <div aria-live="polite" style={{minWidth:phone?"48%":310,textAlign:"center",maxWidth:"61%"}}>
     <div style={{fontWeight:700,fontSize:phone?15:22,lineHeight:1.4}}>{plateNames[n-4]}</div>
     <button type="button" onClick={()=>show(true)} style={{...bare,...center,margin:"7px auto 0",gap:8,fontWeight:650,color:sun,fontSize:phone?12:15,padding:"4px 6px"}}>展开画册 <span style={{fontFamily:en}}>{n-3} / 65</span><Arrow rotate={-38} size={16}/></button>
    </div>
    {arrow(1)}
   </div>
  </div>
  <Tear bottom/>
  {open&&!poster&&typeof document!=="undefined"&&createPortal(<BookReader start={n} still={still} projects={projects} phone={phone} close={()=>show(false)}/>,document.body)}
 </section>
}
function Spread({pages,phone,open,still}:{pages:number[];phone:boolean;open:(p:number)=>void;still:boolean}){
 return <div style={{display:"grid",gridTemplateColumns:phone||pages.length===1?"1fr":"1fr 1fr",gap:phone?18:24,marginTop:phone?22:35}}>
  {pages.map((p,i)=><motion.button type="button" data-bh-sticker="Open" aria-label={"翻看"+plateNames[p-4]} key={p} onClick={()=>open(p)}
   initial={still?false:{clipPath:"inset(0 0 25% 0)",y:20}} whileInView={{clipPath:"inset(0 0 0% 0)",y:0}} viewport={{once:true,amount:.08}} transition={{...pageTurn,delay:i*.05}}
   style={{...bare,display:"block",width:"100%",textAlign:"left"}}>
    <motion.span style={{display:"block",position:"relative",aspectRatio:"16/9",overflow:"hidden",boxShadow:"0 8px 20px #08183919"}} whileHover={still?undefined:{rotate:i?1.2:-1.2,scale:1.013}}><Plate n={p}/></motion.span>
    <span style={{...center,marginTop:10,gap:12,justifyContent:"space-between",color:ink,fontWeight:600,fontSize:phone?13:15}}>{plateNames[p-4]}<Arrow rotate={-40} size={18}/></span>
  </motion.button>)}
 </div>
}
function TurnSheet({work,phone}:{work:Work;phone:boolean}){
 const [visible,see]=useState(true)
 if(!visible)return null
 const edge="polygon(0 0,100% 0,100% 94%,88% 93.5%,72% 96%,64% 95.5%,51% 97%,40% 96.5%,25% 98%,16% 97.5%,0 100%)"
 const travel={duration:.78,ease:[.65,0,.23,1] as [number,number,number,number],times:[0,.27,1]}
 return <div aria-hidden style={{...abs,position:"fixed",inset:0,zIndex:8,overflow:"hidden",pointerEvents:"none"}}>
   <motion.div initial={{y:"0%"}} animate={{y:["0%","0%","-101%"]}} transition={{...travel,delay:.073}} onAnimationComplete={()=>see(false)} style={{...abs,inset:"-10% -3%",background:sun,clipPath:edge}}/>
   <motion.div initial={{y:"0%"}} animate={{y:["0%","0%","-101%"]}} transition={travel} style={{...abs,...center,inset:"-10% -3%",background:work.accent,clipPath:edge}}>
    <div style={{...abs,inset:0,backgroundImage:"url("+pic("纸纹")+")",backgroundSize:630,mixBlendMode:"multiply"}}/>
    <motion.div initial={{y:32,rotate:-1,scale:.86}} animate={{y:-10,rotate:-6,scale:1}} transition={{...pageTurn,duration:.42}} style={{fontFamily:mark,textAlign:"center",fontSize:phone?"9vw":"min(8.8vw,138px)",color:"#fffefa",lineHeight:1.13}}>
     {work.english}
     <motion.div initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:.32,delay:.06}} style={{height:phone?5:9,background:sun,transformOrigin:"left",rotate:-2,margin:"5px auto",width:"70%",borderRadius:"80%"}}/>
    </motion.div>
   </motion.div>
 </div>
}
function PrintCard({work,index,still,phone,dark}:{work:Work,index:number,still:boolean,phone:boolean,dark:string}){
 const [hot,heat]=useState(false)
 const rot=phone?[-2.8,2.2,-1.6,2.9][index]:[-5.4,4.1,3.6,-4.5][index]
 const duration:Record<string,string>={remix:"00:30","baa-boom":"00:50",beyond:"00:15 × 2"}
 const movie=duration[work.slug]
 const card=useRef<HTMLDivElement>(null)
 const near=useNear(card,90)
 const [altReady,markReady]=useState(false)
 const [requested,showAlt]=useState(false)
 useEffect(()=>{if(hot)showAlt(true)},[hot])
 const {scrollYProgress:track}=useScroll({target:card,offset:["start end","end start"]})
 const t=useTransform(track,[0,.43,1],[rot*2.6,0,-rot*.72])
 const side=useTransform(track,[0,.46,1],[(index%2?1:-1)*(phone?33:90),0,0])
 const offset=useTransform(track,[0,.48,1],[phone?36:(index%2?88:46),0,index%2?-26:15])
 return <motion.div ref={card} style={{position:"relative",minWidth:0,zIndex:hot?2:1,marginTop:!phone&&index%2?"14%":0,rotate:still?0:t,x:still?0:side,y:still?0:offset}}>
  <motion.a data-bh-sticker="See work" href={"#"+work.slug} aria-label={"查看"+work.title+"项目"} onHoverStart={()=>heat(true)} onHoverEnd={()=>heat(false)} onFocus={()=>heat(true)} onBlur={()=>heat(false)} onPointerCancel={()=>heat(false)} initial={false} animate={{rotate:hot&&!still?0:rot,y:hot&&!still?-9:0,scale:hot&&!still?1.035:1}} whileTap={still?undefined:{scale:.978}} transition={spring} style={{...bare,position:"relative",display:"block",width:"100%",background:"#fff",padding:"3.2% 3.2% 4.2%",boxShadow:hot?"0px 30px 45px -15px #142c4d3d,0px 2px 6px #1526481a":sh,color:dark}}>
   <div style={{position:"relative",aspectRatio:index===3?"1.5":"1.77778",overflow:"hidden",isolation:"isolate",background:work.paper}}>
    <img alt={work.title} src={near?preview(work.cover):undefined} decoding="async" onError={e=>fallbackImage(e,pic(work.cover))} draggable={false} style={{...abs,inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
    <motion.img aria-hidden alt="" draggable={false} src={requested?preview(work.alt):undefined} decoding="async" onLoad={()=>markReady(true)} onError={e=>fallbackImage(e,pic(work.alt))} initial={false} animate={{opacity:hot&&altReady&&!still?1:0,scale:hot&&!still?1.015:1.06}} transition={{duration:.36}} style={{...abs,inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
    {movie&&<span style={{...abs,...center,bottom:"5%",right:"3%",background:"#102238e3",font:"600 13px "+en,color:"#fff",gap:7,padding:"6px 11px",borderRadius:30}}><svg width="11" height="12" viewBox="0 0 11 12" aria-hidden><path fill="#fff" d="M1 0L11 6 1 12Z"/></svg>{movie}</span>}
   </div>
   <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"4.2% 1% 0",gap:9}}>
    <div><div style={{fontSize:phone?20:"clamp(19px, 2.1vw, 31px)",lineHeight:1.32,fontWeight:900,letterSpacing:"-.025em"}}>{work.title}</div>
     <div style={{fontSize:phone?13:15,fontWeight:500,color:blue,marginTop:6}}>{work.scope}</div></div>
    <span style={{...center,width:phone?36:44,aspectRatio:"1",background:hot?sun:"#f1f4f5",borderRadius:100,flexShrink:0}}><Arrow rotate={hot?0:-42} size={phone?21:26}/></span>
   </div>
   {(index===0||index===3)&&<Tape rot={index===0?3:-4}/>}
  </motion.a>
 </motion.div>
}
function WorkImage({src,description,still,first}:{src:string;description:string;still:boolean;first:boolean}){
 const frame=useRef<HTMLImageElement>(null)
 const near=useNear(frame,310)
 return <motion.img ref={frame} whileHover={still?undefined:{scale:1.027}} transition={{duration:.38}} decoding="async"
   style={{width:"100%",height:"100%",position:"absolute",inset:0,display:"block",objectFit:"cover"}} alt={description}
   src={(first||near)?(smallCover?preview(src):pic(src)):undefined} onError={e=>fallbackImage(e,pic(src))}/>
}
type Frame={src:string;description:string}
const economyFilms:Record<string,string>={
 "产品动画.mp4":"轻量/产品动画.mp4",
 "羊气十足.mp4":"轻量/羊气十足.mp4","破框.mp4":"轻量/破框.mp4","毕业展.mp4":"轻量/毕业展.mp4"
}
function preferEconomy(small:boolean){
 if(small)return true
 const link=(navigator as Navigator&{connection?:{saveData?:boolean;downlink?:number;effectiveType?:string}}).connection
 if(link?.saveData||/2g|3g/.test(link?.effectiveType||"")||(link?.downlink??10)<6)return true
 // 用本站已完成的加载估计慢连接，不发额外的测速请求。
 const entries=performance.getEntriesByType("resource") as PerformanceResourceTiming[]
 const main=entries.find(item=>item.initiatorType==="script"&&item.encodedBodySize>90000)
 return !!main&&main.duration>850&&main.transferSize>0
}
function Movie({name,poster,src,ratio,small,details,jumps=false,accent}:{name:string,poster:string,src:string,ratio:string,small:boolean,details:string,jumps?:boolean,accent:string}){
 const player=useRef<HTMLVideoElement>(null)
 const [started,setStarted]=useState(false),[bad,setBad]=useState(false),[at,update]=useState(-1)
 const light=economyFilms[src]
 const product=src==="产品动画.mp4"
 const [sd,chooseSD]=useState(()=>!!light&&preferEconomy(small))
 const pending=useRef<{time:number;play:boolean}|null>(null)
 const changeQuality=(next:boolean)=>{
  const v=player.current
  if(next===sd||!v)return
  if(started)pending.current=pending.current||{time:v.currentTime||0,play:!v.paused&&!v.ended}
  v.pause()
  setBad(false);chooseSD(next)
 }
 const resume=()=>{
  const v=player.current,handoff=pending.current
  if(!v||!handoff)return
  pending.current=null
  v.currentTime=handoff.time
  if(handoff.play)v.play().catch(()=>{})
 }
 const segments=[{t:0,label:"开场"},{t:5,label:"电量告急"},{t:12,label:"踢开难字"},{t:20,label:"唱片舞步"},{t:28,label:"送福"},{t:36,label:"满电"},{t:44,label:"贺岁"}]
 function run(t:number){
  const v=player.current;if(!v)return
  if(product&&!started){
   const r=v.getBoundingClientRect()
   if(r.bottom>window.innerHeight-4||r.top<70)
    v.scrollIntoView({block:"center",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})
  }
  setStarted(true);if(v.readyState>=1)v.currentTime=t;else v.addEventListener("loadedmetadata",()=>{v.currentTime=t},{once:true});v.play().catch(()=>{if(v.error)setBad(true)})}
 function track(){const v=player.current;if(!v)return;update(segments.filter(q=>q.t<=v.currentTime+.01).length-1)}
 return <div style={{minWidth:0}}>
  <div style={{position:"relative",background:product?"#211910":"#182142",aspectRatio:ratio,isolation:"isolate",overflow:"hidden"}}>
   <video aria-label={name} ref={player} onPlay={()=>{setStarted(true);window.dispatchEvent(new CustomEvent("bh:play",{detail:player.current}))}} onLoadedMetadata={resume} onError={()=>{if(sd)changeQuality(false);else setBad(true)}} onTimeUpdate={jumps?track:undefined} poster={preview(poster)} preload={started?"auto":"none"} controls={started} playsInline src={sd?light:pic(src)} style={{width:"100%",height:"100%",objectFit:"contain",display:"block",scrollMarginTop:product?70:0}}/>
   {!started&&!bad&&<button type="button" aria-label={"播放"+name} style={{...bare,...abs,...center,inset:0,width:"100%",height:"100%",background:product?"linear-gradient(transparent 71%,#23160822)":"linear-gradient(transparent 56%,#10204044)"}} onClick={()=>run(0)}>
    <motion.span whileHover={{scale:1.1}} whileTap={{scale:.95}} style={{...center,width:product?"clamp(46px,6.1vw,78px)":small?58:82,borderRadius:999,aspectRatio:"1",background:product?"#fffaf0f5":"#ffffffee",boxShadow:product?"0 0 0 1px #fff6,0 6px 28px #170b0155":sh}}>
     <svg width="44%" viewBox="0 0 40 40" aria-hidden><path d="M12 6Q12 3 15 5L36 18Q39 20 36 22L15 35Q12 37 12 34Z" fill={accent}/></svg>
    </motion.span>
   </button>}
   {bad&&<a href={pic(src)} target="_blank" rel="noreferrer" style={{...abs,bottom:14,left:14,color:ink,background:"white",padding:"12px 18px",borderRadius:40}}>打开视频文件</a>}
  </div>
  <div style={{display:"flex",gap:6,alignItems:product?"center":"baseline",justifyContent:"space-between",flexWrap:"wrap",marginTop:product?(small?11:16):12}}>
   {product?<div style={{display:"flex",alignItems:small?"flex-start":"baseline",flexDirection:small?"column":"row",gap:small?3:13,color:accent}}>
    <strong style={{fontSize:small?17:22,lineHeight:1.38,fontWeight:780}}>{name}</strong>
    <span style={{display:"flex",alignItems:"center",gap:8,fontSize:small?12:14,fontWeight:550}}>产品动画<span style={{fontFamily:en,fontSize:small?11:13,letterSpacing:".04em",fontWeight:600}}>{details}</span></span>
   </div>:<><strong style={{fontSize:small?16:18}}>{name}</strong><span style={{fontFamily:en,fontSize:12,fontWeight:600,letterSpacing:.3}}>{details}</span></>}
   {light&&<div role="group" aria-label={name+"画质"} style={{...center,gap:2,background:product?"#75452B12":"#1020400c",padding:2,borderRadius:25}}>
    {[true,false].map(low=><button type="button" key={String(low)} aria-pressed={sd===low} onClick={()=>changeQuality(low)}
     style={{...bare,borderRadius:22,fontSize:small?12:13,fontWeight:700,padding:small?"7px 10px":"7px 13px",background:sd===low?(product?accent:ink):"transparent",color:sd===low?"white":product?accent:ink}}>{low?"标清":"高清"}</button>)}
   </div>}
  </div>
  {jumps&&<div aria-label="分镜跳转" style={{display:"flex",gap:7,flexWrap:"wrap",marginTop:18}}>
    {segments.map(({t,label},i)=><button key={t} onClick={()=>run(t)} type="button" aria-pressed={at===i} style={{...bare,color:at===i?"white":ink,background:at===i?accent:"#fff",border:"1px solid "+(at===i?accent:"#dcd2bc"),borderRadius:8,padding:small?"8px 11px":"12px 15px",fontWeight:650,fontSize:small?13:14}}>
     <span style={{fontSize:11,fontFamily:en,opacity:.86,marginRight:7}}>00:{String(t).padStart(2,"0")}</span>{label}</button>)}
   </div>}
 </div>
}
function GalleryZoom({items,start,close}:{items:Frame[],start:number,close:()=>void}){
 const [n,move]=useState(start),dlg=useRef<HTMLDialogElement>(null)
 const prev=()=>move(x=>(x+items.length-1)%items.length),next=()=>move(x=>(x+1)%items.length)
 const btn:React.CSSProperties={...bare,...center,color:"white",minWidth:44,height:44,background:"#ffffff20",borderRadius:80}
 const touch=useRef(0)
 useEffect(()=>{const d=dlg.current;if(d&&!d.open)d.showModal();return()=>d?.close()},[])
 return <dialog ref={dlg} aria-label="放大查看作品" onCancel={e=>{e.stopPropagation();e.preventDefault();close()}} onKeyDown={e=>{if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")prev()}} style={{padding:0,border:0,margin:0,maxHeight:"100dvh",height:"100dvh",width:"100%",maxWidth:"100%",background:"#081225f7",color:"#fff",fontFamily:han}}>
  <div style={{display:"flex",height:"100%",alignItems:"center",flexDirection:"column",justifyContent:"center",padding:"15px 4vw 22px"}}>
   <div style={{display:"flex",alignItems:"center",gap:16,justifyContent:"space-between",width:"100%",color:"white",marginBottom:10}}><span style={{fontFamily:en,fontWeight:500}}>{n+1} / {items.length}</span><button type="button" style={{...btn,width:44,fontSize:28}} aria-label="关闭大图" onClick={close}>×</button></div>
   <div onClick={close} onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>60)dx<0?next():prev()}} style={{...center,flex:1,minHeight:0,width:"100%",cursor:"zoom-out"}}>
    <img alt={items[n].description} draggable={false} style={{width:"100%",height:"100%",objectFit:"contain"}} src={pic(items[n].src)}/>
   </div>
   <div style={{...center,gap:20,width:"100%",maxWidth:780,justifyContent:"space-between",marginTop:10}}><button type="button" style={btn} aria-label="上一张" onClick={prev}><Arrow c="white" rotate={180}/></button><span style={{fontSize:14,textAlign:"center"}}>{items[n].description}</span><button type="button" style={btn} aria-label="下一张" onClick={next}><Arrow c="white"/></button></div>
  </div>
 </dialog>
}
function CaseStudy({work,after,phone,still,settings,close:leave,projects}:{projects:Work[];work:Work;after:Work;phone:boolean;still:boolean;settings:AlbumProps;close:()=>void}){
 const dlg=useRef<HTMLDialogElement>(null)
 const [zoom,view]=useState(-1)
 const {accent,paper,slug}=work
 const [book,read]=useState(0)
 const [locked,lock]=useState(false)
 const group=projects.findIndex(q=>q.slug===slug)
 const {scrollYProgress:progress}=useScroll({container:dlg})
 function openBook(p:number){dlg.current?.querySelectorAll("video").forEach(el=>el.pause());read(p)}
 function close(){
  const d=dlg.current
  if(!d||still||!d.animate){leave();return}
  if(locked)return
  lock(true)
  const animation=d.animate([{clipPath:"polygon(0 0,100% 0,100% 100%,0 100%)"},{clipPath:"polygon(0 100%,100% 115%,100% 115%,0 100%)"}],{duration:355,easing:"cubic-bezier(.65,0,.25,1)",fill:"forwards"})
  animation.onfinish=leave
 }
 const album:Frame[]=[]
 const gap=phone?13:24
 useEffect(()=>{
  const box=dlg.current;if(!box)return
  const prev=document.body.style.overflow
  const original=document.title
  document.title=work.title+" · 熊秉汉"
  document.body.style.overflow="hidden"
  if(!box.open)box.showModal()
  box.scrollTop=0
  function quiet(e:Event){box?.querySelectorAll("video").forEach(el=>{if(el!==(e as CustomEvent).detail)el.pause()})}
  window.addEventListener("bh:play",quiet)
  return()=>{window.removeEventListener("bh:play",quiet);box.close();document.body.style.overflow=prev;document.title=original}
 },[])
 const img=(src:string,description:string,ratio="16/9",caption=true)=>{
  const index=album.push({src,description})-1
  return <figure key={src} style={{margin:0,minWidth:0}}>
   <button style={{...bare,position:"relative",display:"block",width:"100%",aspectRatio:ratio,overflow:"hidden",background:"#fff8",cursor:"zoom-in",textAlign:"left"}} type="button" aria-label={"放大"+description} onClick={()=>view(index)}>
    <WorkImage src={src} description={description} still={still} first={index===0&&slug!=="remix"}/>
   </button>
   {caption&&<figcaption style={{marginTop:phone?7:12,color:accent,fontSize:phone?13:15,fontWeight:600}}>{description}</figcaption>}
  </figure>
 }
 const grid=(num:number,children:React.ReactNode,keep=false)=><div style={{display:"grid",gridTemplateColumns:"repeat("+(phone&&!keep?Math.max(Math.floor(num/2),1):num)+", minmax(0,1fr))",gap:phone?16:24,alignItems:"start",marginTop:gap}}>{children}</div>
 const note=(title:string,content:string)=><div style={{display:"grid",gridTemplateColumns:phone?"1fr":"3fr 5fr",alignItems:"start",gap:phone?10:42,padding:phone?"44px 0 19px":"85px 0 32px"}}>
  <h3 style={{fontSize:phone?23:32,fontWeight:850,lineHeight:1.35,color:accent,margin:0,letterSpacing:"-.025em"}}>{title}</h3><p style={{fontSize:phone?16:18,margin:0,color:ink,fontWeight:450,lineHeight:1.85}}>{content}</p></div>
 const nextWork=(e:React.MouseEvent)=>{e.preventDefault();history.replaceState(history.state,"","#"+after.slug);window.dispatchEvent(new Event("hashchange"))}
 return <dialog ref={dlg} onCancel={e=>{e.stopPropagation();e.preventDefault();if(zoom>=0)view(-1);else close()}} className="bh-page" lang="zh-CN" aria-label={work.title} style={{...flow,background:paper,position:"fixed",inset:0,height:"100dvh",maxHeight:"100dvh",margin:0,padding:0,border:"none",maxWidth:"100vw",width:"100%",overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",fontFamily:han}}>
   {!still&&<TurnSheet phone={phone} work={work}/>}
   <div style={{position:"sticky",top:0,zIndex:3,background:paper+"f5",backdropFilter:"blur(9px)",padding:phone?"12px 5%":"16px 5%",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
    <button onClick={close} type="button" style={{...bare,...center,fontSize:phone?14:16,fontWeight:750,gap:9,padding:"8px 6px 8px 0"}}><Arrow rotate={180} size={21} c={accent}/>返回作品集</button>
    <button type="button" onClick={()=>openBook(chapterFirst[group])} style={{...bare,...center,fontSize:phone?12:15,padding:phone?"7px 9px":"9px 18px",color:accent,border:"1px solid currentColor",fontWeight:750,borderRadius:80}}>{phone?"画册":"翻看本辑"} · {chapterLast[group]-chapterFirst[group]+1} 页</button>
    <motion.span aria-hidden style={{...abs,left:0,bottom:0,height:3,width:"100%",background:accent,transformOrigin:"left",scaleX:progress}}/>
    <a href={"#"+after.slug} onClick={nextWork} style={{...bare,...center,gap:7,fontSize:phone?14:16,fontWeight:700,color:accent,padding:"8px 0 8px 5px"}}>下一个项目<Arrow size={21} c={accent}/></a>
   </div>
   <motion.article initial={still?false:{opacity:.4,y:72}} animate={{opacity:1,y:0}} transition={{...pageTurn,delay:still?0:.3}} style={{margin:"0 auto",maxWidth:1170,width:phone?"90%":"88%",padding:phone?"20px 0 65px":"40px 0 105px"}}>
    <div style={{display:"flex",alignItems:"baseline",flexWrap:"wrap",gap:phone?"5px 16px":"10px 25px"}}>
     <h2 style={{margin:0,fontWeight:900,fontSize:phone?"clamp(27px,7.9vw,46px)":"clamp(36px,4.9vw,80px)",lineHeight:1.28,color:accent,letterSpacing:"-.04em"}}>{work.title}</h2>
     <span style={{fontFamily:mark,fontSize:phone?19:31,color:accent,transform:"rotate(-4deg)"}}>{work.english}</span>
    </div>
    <div style={{fontSize:phone?14:17,fontWeight:650,marginTop:8,color:accent}}>{work.scope}</div>
    <div style={{display:"grid",gridTemplateColumns:phone?"1fr":"4fr 5fr",gap:phone?13:65,alignItems:"start",margin:phone?"24px 0 29px":"40px 0 50px"}}>
     <h3 style={{margin:0,fontSize:phone?21:"clamp(23px,2.35vw,36px)",fontWeight:800,lineHeight:1.49,whiteSpace:"pre-line"}}>{slug==="remix"?work.headline.replace("，","，\n"):work.headline}</h3>
     <p style={{margin:0,fontSize:phone?16:18,lineHeight:1.88,fontWeight:450}}>{work.summary}</p>
    </div>
    {slug==="remix"&&<>
     <Movie name="艺术，不必正经。" details="00:30" poster="文创短片封面" src="产品动画.mp4" ratio="16/9" small={phone} accent={accent}/>
     {note("把搭扣的位置先留出来","翻盖正中的皮带会把画面分成两半。我把达芬奇的手稿放在左边，人物放到右边。先在正面图里核对刺绣会不会被挡住，再放回街景里看远处能不能认出人物。")}
     <Spread pages={[9, 10]} phone={phone} still={still} open={openBook}/>
     {grid(2,<>{img("包袋正面","看翻盖两侧的刺绣与搭扣","3/2")}{img("翻盖与搭扣","看背在身上时的图案比例","3/2")}</>)}
     {note("一个挂件，留下哪些线索？","小到挂在拉链上时，五官很难辨认。我给达芬奇留下帽檐和白胡子，让米开朗基罗抱一件小雕塑，蒙娜丽莎则吹起了泡泡糖。")}
     {grid(3,<>{img("艺术家挂件","达芬奇","1.28")}{img("雕塑挂件","米开朗基罗","1.28")}{img("少女挂件","蒙娜丽莎","1.28")}</>)}
     <Spread pages={[12, 17]} phone={phone} still={still} open={openBook}/>
     {note("让雕塑也能收纳","把大卫的卷发当成笔筒开口，笔插进去时，人物的侧脸依然完整。杯子则借用古典柱头的卷涡，弯出手指能穿过的把手。")}
     {grid(2,<>{img("雕塑笔筒","大卫雕像笔筒")}{img("茶杯","卷涡杯柄与人物浮雕")}</>)}
     <Spread pages={[21, 24]} phone={phone} still={still} open={openBook}/>
     <div style={{marginTop:phone?38:68}}>{img("工作台","从斜挎包到桌面摆件，六件文创的场景效果图")}</div>
    </>}
    {slug==="lanan"&&<>
     {img("蓝岸","蓝岸的外带杯、纸袋与周边")}
     {note("先认出那顶红帽子","店外先看到海蓝色招牌，走近才能看清角色。我让浪浪从波浪后面探出头，只在帽檐和夕阳上保留一点红，在远近两种距离里都能找到它。")}
     {grid(2,<>{img("海边店铺","把海蓝色延伸到门头")}{img("浪浪","浪浪的海滩咖啡时间")}</>)}
     <Spread pages={[31, 32, 34, 36]} phone={phone} still={still} open={openBook}/>
     {note("杯身只留一道浪","纸袋可以完整放下名称和角色。杯身更窄，又会被握住，我把浪花沿杯底展开，标志留在上方。相同的曲线也出现在贴纸和小包装上。")}
     {img("海岛配色","外带包装与周边的图形延展")}
     <Spread pages={[37, 39]} phone={phone} still={still} open={openBook}/>
     {note("四种口味，四张海报","让杯子保持相近的大小和位置，底色和配料跟着口味变。四张并排时能认出蓝岸，单独看也能分清点的是哪一杯。")}
     {grid(4,<>{img("冰椰","海南冰椰拿铁","3/4")}{img("海盐","海盐奶盖冷萃","3/4")}{img("青柠","青柠气泡美式","3/4")}{img("斑斓","斑斓拿铁","3/4")}</>)}
     {note("从一只纸杯到一辆咖啡车","纸杯上的浪花到了车身，可以沿着窗沿展开。固定店铺用蓝色招牌标出入口，移动咖啡车把浪浪放到窗口旁，路过的人也能认出它。")}
     <Spread pages={[51, 52, 53, 55]} phone={phone} still={still} open={openBook}/>
    </>}
    {slug==="baa-boom"&&<>
     <Movie name="羊气十足" details="00:50  /  30 fps" poster={work.cover} src={settings.sheepFilm||"羊气十足.mp4"} small={phone} ratio="16/9" jumps accent={accent}/>
     {note("先把情绪画进姿势里","没电时，羊嘭嘭垂着眼皮，胳膊贴在身体两侧。踢字时身体后仰，跳舞时两脚交替抬起，最后把手臂完全打开。动作越来越大，电量也跟着涨。")}
     {img("角色动作","羊嘭嘭的动作设计","1440/750")}
     <Spread pages={[59]} phone={phone} still={still} open={openBook}/>
     {note("跟着鼓点换颜色","蓝色跑道拉开助跑的距离，切到黄色舞台后，脚步跟着唱片转。最后一幕把红包的红色铺满画面，福字朝观众飞来。")}
     {grid(3,<>{img("踢开难字","勇气 · 踢开难字")}{img("唱片","喜气 · 跟着节拍跳舞")}{img("福气","福气 · 接住红包")}</>)}
     <Spread pages={[60, 61]} phone={phone} still={still} open={openBook}/>
    </>}
    {slug==="beyond"&&<>
     <div style={{maxWidth:910,margin:"0 auto",display:"grid",gridTemplateColumns:phone?"1fr":"8fr 9fr",gap:phone?38:28}}>
      <Movie name="破框" details="2:3  /  60 fps" src={settings.frameFilm||"破框.mp4"} poster="破框.jpg" ratio="2/3" small={phone} accent={accent}/>
      <Movie name="毕业设计展" details="3:4  /  24 fps" src={settings.showFilm||"毕业展.mp4"} poster="毕业展.jpg" ratio="3/4" small={phone} accent={accent}/>
     </div>
     {note("两种速度的开场","竖长的海报从一个圆心开始，纸带顺着定位线向上展开。另一版把镜头拉近，先让圆环占据画面，等它扭转成纸带，才露出完整的年份和展名。")}
     {img("穿过边界","纸带穿过取景框的横版主视觉","3/2")}
     <Spread pages={[67, 68]} phone={phone} still={still} open={openBook}/>
     {note("从眼睛到握笔的手","在人像版里，我把两个取景框放到对角线上。第一处是眼睛，第二处是握笔的手，把看与画连在一起。竖版保留同一条线，让两个动作靠得更近。")}
     {img("横版","2027 三亚学院毕业设计展 · 人像版","3/2")}
     {grid(2,<>{img("竖版","人像版","2/3")}{img("纸带竖版","纸带版","2/3")}</>,true)}
     <Spread pages={[65, 66]} phone={phone} still={still} open={openBook}/>
    </>}
    <div style={{...center,flexWrap:"wrap",justifyContent:"space-between",gap:18,marginTop:phone?55:98}}>
     <button type="button" onClick={close} style={{...bare,...center,fontSize:phone?14:18,gap:6,fontWeight:700}}><Arrow rotate={180}/>作品集</button>
     <a href={"#"+after.slug} onClick={nextWork} style={{...bare,...center,flexWrap:"wrap",justifyContent:"flex-end",gap:8,fontWeight:850,color:accent,fontSize:phone?17:28}}> {after.title}<Arrow c={accent} size={phone?21:34}/></a>
    </div>
   </motion.article>
   {book>0&&<BookReader start={book} still={still} projects={projects} group={group} phone={phone} close={()=>read(0)}/>}
   {zoom>=0&&<GalleryZoom items={album} start={zoom} close={()=>view(-1)}/>}
  </dialog>
}
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 1280
 */
function PhotoAlbum(props:AlbumProps){
 const {node,phone,still:calm,poster}=useSize()
 const still=calm||props.effects===false
 const {heading="精选作品",label="Selected Work",inkColor=ink,accent=sun}=props
 const projects=repertoire.map((w,i)=>({...w,...Object.fromEntries(Object.entries(props.works?.[i]||{}).filter(([k,v])=>!!v&&["title","headline","cover","scope","summary","alt"].includes(k)))} as Work))
 const [current,open]=useState(-1)
 useEffect(()=>{
  if(poster)return
  const page=()=>open(repertoire.findIndex(item=>"#"+item.slug===window.location.hash))
  page();window.addEventListener("hashchange",page);window.addEventListener("popstate",page)
  return()=>{window.removeEventListener("hashchange",page);window.removeEventListener("popstate",page)}
 },[poster])
 const back=()=>{open(-1);history.replaceState(history.state,"",location.pathname+location.search)}
 return <div ref={node} className="bh-page" lang="zh-CN" style={{...flow,...props.style,color:inkColor}}><Type/>
  <section id="works" aria-label={heading} style={{backgroundColor:ivory,backgroundImage:"url("+pic("纸纹")+")",backgroundSize:"700px auto",padding:phone?"56px 8% 70px":"90px 8% 116px",position:"relative",overflow:"hidden"}}>
   <div style={{margin:"0 auto",maxWidth:1190}}>
    <div style={{...center,position:"relative",gap:phone?11:22,flexWrap:"wrap",marginBottom:phone?52:76}}>
     <h2 style={{fontWeight:900,fontSize:phone?31:"clamp(36px,4.6vw,64px)",margin:0,lineHeight:1.26,letterSpacing:"-.035em",position:"relative"}}>{heading}<span aria-hidden style={{...abs,bottom:"2%",left:"-2%",height:"14%",width:"104%",background:accent,transform:"rotate(-2deg)",mixBlendMode:"multiply"}}/></h2>
     <span style={{font:phone?"19px "+mark:"34px "+mark,transform:"rotate(-6deg)",color:blue}}>{label}</span>
    </div>
    <div style={{display:"grid",gridTemplateColumns:phone?"minmax(0,1fr)":"repeat(2,minmax(0,1fr))",columnGap:"10%",rowGap:phone?45:50,alignItems:"start"}}>
     {projects.map((w,i)=><PrintCard key={w.slug} work={w} index={i} still={still} phone={phone} dark={inkColor}/>)}
    </div>
   </div>
  </section>
  <Archive projects={projects} phone={phone} still={still} poster={poster} heading={props.archiveTitle||"项目画册"} caption={props.archiveNote||"Sketchbook"}/>
  {current>=0&&!poster&&typeof document!=="undefined"&&createPortal(<CaseStudy projects={projects} key={current} work={projects[current]} phone={phone} still={still} settings={props} after={projects[(current+1)%4]} close={back}/>,document.body)}
 </div>
}
interface NoteProps{style?:React.CSSProperties; name?:string; picture?:string; figure?:string; mail?:string; statement?:string; study?:string; award?:string;inkColor?:string}
const introText="我喜欢把一张画做成能带走的东西。画斜挎包时，我先找搭扣会盖住哪一块。给咖啡店做包装时，我会把杯子和门头放在一起看，试试同一道浪能不能让人认出来。"
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 950
 */
function StudioNote(props:NoteProps){
 const {node,w,phone,compact,still}=useSize()
 const {inkColor=ink,name="熊秉汉",mail="xbh2272728196@qq.com",statement=introText,study="三亚学院 · 视觉传达设计本科 · 2027 届",award="全国大学生广告艺术大赛  /  海南省一等奖、国赛优秀奖"}=props
 const [label,status]=useState("复制邮箱")
 const time=useRef<ReturnType<typeof setTimeout>|null>(null)
 useEffect(()=>()=>{if(time.current!==null)clearTimeout(time.current)},[])
 const copy=async()=>{
  try{await navigator.clipboard.writeText(mail);status("已复制")}
  catch{const field=document.createElement("textarea");field.value=mail;field.style.position="fixed";field.style.opacity="0";document.body.appendChild(field);field.select();let done=false;try{done=document.execCommand("copy")}catch{}field.remove();status(done?"已复制":"请长按邮箱复制")}
  if(time.current!==null)clearTimeout(time.current)
  time.current=setTimeout(()=>status("复制邮箱"),2450)
 }
 const footH=phone?456:compact?416:485
 const aboutNear=useNear(node,295)
 return <div ref={node} className="bh-page" lang="zh-CN" style={{...flow,...props.style,color:inkColor}}><Type/>
  <section id="about" aria-label="关于我" style={{backgroundColor:ivory,backgroundImage:"url("+pic("纸纹")+")",backgroundSize:"700px auto",padding:phone?"55px 8% 71px":"92px 9% 126px"}}>
   <div style={{maxWidth:1050,margin:"0 auto",display:"grid",gridTemplateColumns:phone?"1fr":"0.9fr 1.7fr",gap:phone?43:"11%",alignItems:"center"}}>
    <motion.figure whileHover={still?undefined:{rotate:0,y:-6}} initial={false} animate={{rotate:-6}} transition={spring} style={{margin:"0 auto",position:"relative",background:"white",boxShadow:sh,width:phone?"61%":"100%",maxWidth:307,padding:phone?"8px 8px 11px":"13px 13px 19px"}}>
     <img src={aboutNear?(props.picture||pic("秉汉")):undefined} decoding="async" style={{display:"block",width:"100%",aspectRatio:".88",objectFit:"cover",objectPosition:"center 37%"}} alt="熊秉汉" />
     <figcaption style={{marginTop:phone?7:14,textAlign:"center",font:phone?"18px "+mark:compact?"17px "+mark:"25px "+mark}}>Binghan, Sanya</figcaption>
     <Tape rot={3}/><Star size={phone?34:56} style={{...abs,right:"-10%",bottom:"15%",transform:"rotate(10deg)"}}/>
    </motion.figure>
    <div>
     <div style={{display:"flex",alignItems:"center",gap:phone?6:15,flexWrap:"wrap"}}><h2 style={{margin:0,fontSize:phone?Math.min(w*.077,30):compact?31:44,letterSpacing:-1.3,fontWeight:900}}>我是{name}。</h2><span style={{font:phone?"19px "+mark:compact?"26px "+mark:"32px "+mark,color:blue,transform:"rotate(-7deg)"}}>About Me</span></div>
     <p style={{fontSize:phone?14:compact?15:17,fontWeight:650,color:blue,margin:"9px 0 0"}}>{study}</p>
     <p style={{fontSize:phone?17:compact?17:20,color:"#24394f",lineHeight:1.9,fontWeight:460,margin:"21px 0 22px"}}>{statement}</p>
     <div style={{display:"flex",alignItems:"center",gap:11,fontSize:compact?14:16,fontWeight:650}}><Star color="#edac0b" size={20}/><span>{award}</span></div>
    </div>
   </div>
  </section>
  <footer id="contact" style={{position:"relative",height:footH,overflow:"hidden",background:"#c3ddf8"}}>
   <img style={{...abs,inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 90%"}} alt="" src={heroImage("海天")} onError={e=>fallbackImage(e,pic("海天"))}/>
   <Tear/>
   <div style={{width:phone?"90%":"84%",maxWidth:1150,margin:"0 auto",position:"relative",height:"100%"}}>
    <div style={{...abs,top:phone?"12%":"19%",left:phone?0:"1%",width:phone?"100%":"67%",textAlign:phone?"center":"left"}}>
     <div style={{display:"inline-block",fontFamily:mark,fontSize:phone?Math.min(w*.126,60):Math.min(w*.065,96),lineHeight:1.2,color:inkColor,transform:"rotate(-4deg)",WebkitTextStroke:phone?"9px #fff":"13px #fff",paintOrder:"stroke fill",filter:"drop-shadow(0 4px 1px #1b558122)"}}>Thank you!</div>
     <h2 style={{fontSize:phone?Math.min(w*.043,17):compact?20:27,lineHeight:1.5,fontWeight:800,margin:"19px 0 15px"}}>正在寻找视觉设计实习机会，欢迎联系我。</h2>
     <div style={{display:"flex",gap:phone?10:19,alignItems:"center",flexWrap:"wrap",justifyContent:phone?"center":"start"}}>
      <motion.a style={{...bare,...center,gap:6,color:inkColor,fontFamily:en,fontSize:phone?Math.min(w*.037,15):compact?18:23,fontWeight:650,letterSpacing:"-.02em",borderBottom:"2px solid "+inkColor,padding:"5px 0"}} href={"mailto:"+mail} whileHover={{y:-3}}>{mail}<Arrow rotate={-40} size={phone?17:23}/></motion.a>
      <motion.button style={{...bare,background:inkColor,borderRadius:40,padding:phone?"9px 11px":"11px 19px",color:"white",fontSize:phone?12:15,fontWeight:650}} type="button" aria-live="polite" whileHover={{rotate:-3}} whileTap={{scale:.96}} onClick={copy}>{label}</motion.button>
     </div>
    </div>
    <motion.img alt="小熊秉汉抱着速写本鞠躬致谢" draggable={false} src={aboutNear?(props.figure||pic("鞠躬")):undefined} decoding="async" style={{...abs,right:phone?"36%":"8%",bottom:phone?"4%":"7%",height:phone?"42%":"77%",width:phone?"28%":"23%",objectFit:"contain",objectPosition:"center bottom",transformOrigin:"50% 90%"}} whileHover={still?undefined:{rotate:6}} transition={spring}/>
    <motion.a href="#home" onClick={linkScroll("home",still)} aria-label="回到顶部" whileHover={{y:-5}} style={{...bare,...abs,...center,right:phone?0:"-4%",bottom:phone?"7%":"10%",width:phone?44:54,height:phone?44:54,borderRadius:99,background:"#fffefa",boxShadow:sh}}><Arrow rotate={-90} size={phone?22:26}/></motion.a>
   </div>
  </footer>
 </div>
}
createRoot(document.getElementById("app")!).render(<>
<SeasideCover/>
<PhotoAlbum/>
<StudioNote/>
</>)

if((location.protocol==="https:"||location.hostname==="127.0.0.1"||location.hostname==="localhost")&&"serviceWorker" in navigator){
 const enableReplay=async()=>{
  try{
   const registration=await navigator.serviceWorker.register("./快速访问.js",{scope:"./",updateViaCache:"none"})
   const worker=registration.active||(await navigator.serviceWorker.ready).active
   const urls=performance.getEntriesByType("resource").map(e=>e.name).filter(s=>s.startsWith(new URL("./",location.href).href))
   worker?.postMessage({type:"remember",urls:[location.href,...urls]})
  }catch{/* 关闭缓存或隐私浏览时，站点依然能直接加载。 */}
 }
 if(document.readyState==="complete")void enableReplay()
 else window.addEventListener("load",enableReplay,{once:true})
}
