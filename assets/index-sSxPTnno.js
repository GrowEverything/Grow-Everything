var to=Object.defineProperty;var oo=(e,o,t)=>o in e?to(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var P=(e,o,t)=>oo(e,typeof o!="symbol"?o+"":o,t);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();const i="#1a1c3a",b=(e,o,t,s,r,a,n={})=>`<g transform="rotate(${r} ${e} ${o})" opacity="${n.opacity??1}">
  <ellipse cx="${e}" cy="${o}" rx="${t}" ry="${s}" fill="${a}" stroke="${n.stroke??i}" stroke-width="${n.sw??3}"/>
  <path d="M${e-t*.62} ${o} Q${e} ${o-s*.4} ${e+t*.62} ${o}" stroke="${n.vein??"#ffffff"}" stroke-opacity=".3" stroke-width="2" fill="none" stroke-linecap="round"/>
</g>`,u=(e,o,t,s="#fff6c9",r=.95)=>`<path d="M${e} ${o-t} Q${e+t*.18} ${o-t*.18} ${e+t} ${o} Q${e+t*.18} ${o+t*.18} ${e} ${o+t} Q${e-t*.18} ${o+t*.18} ${e-t} ${o} Q${e-t*.18} ${o-t*.18} ${e} ${o-t}Z" fill="${s}" opacity="${r}"/>`,De=(e,o,t,s,r=1)=>`<circle cx="${e}" cy="${o}" r="${t}" fill="${s}" opacity="${r}"/>`,x=(e=60,o=112,t=28)=>`<ellipse cx="${e}" cy="${o}" rx="${t}" ry="5.5" fill="#2a1a12" opacity=".42"/>`,q=(e="#79d65a",o="#2f8f56")=>`${x()}
  <path d="M60 112 C60 102 60 96 60 88" stroke="${o}" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M60 96 C48 96 39 89 37 78 C49 76 58 84 60 96Z" fill="${e}" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M60 96 C72 96 81 89 83 78 C71 76 62 84 60 96Z" fill="${e}" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M41 82 Q50 86 56 93" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>`,G=(e,o,t=7,s="#3d55d9",r="#1b2145",a=0,n=0)=>`
  <ellipse cx="${e}" cy="${o}" rx="${(t*.86).toFixed(1)}" ry="${t}" fill="${r}"/>
  <circle cx="${(e+t*.12+a).toFixed(1)}" cy="${(o+t*.26+n).toFixed(1)}" r="${(t*.6).toFixed(1)}" fill="${s}"/>
  <circle cx="${(e+t*.12+a).toFixed(1)}" cy="${(o+t*.34+n).toFixed(1)}" r="${(t*.32).toFixed(1)}" fill="#0e1030"/>
  <circle cx="${(e-t*.28).toFixed(1)}" cy="${(o-t*.32).toFixed(1)}" r="${(t*.34).toFixed(1)}" fill="#ffffff"/>
  <circle cx="${(e+t*.34).toFixed(1)}" cy="${(o+t*.12).toFixed(1)}" r="${(t*.15).toFixed(1)}" fill="#ffffff" opacity=".85"/>`,ct=(e,o,t=7,s="#1b2145")=>`<path d="M${e-t} ${o+t*.28} Q${e} ${o-t*1.05} ${e+t} ${o+t*.28}" stroke="${s}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,R=(e,o,t=8,s=4.5,r="#ff8d84",a=.55)=>`<ellipse cx="${e}" cy="${o}" rx="${t}" ry="${s}" fill="${r}" opacity="${a}"/>`,Fe=(e,o,t=7,s="#5a2438",r=i)=>`<path d="M${e-t} ${o} Q${e} ${o+t*1.15} ${e+t} ${o} Z" fill="${s}" stroke="${r}" stroke-width="2.6" stroke-linejoin="round"/>`,Ne=(e,o,t=6,s=i)=>`<path d="M${e-t} ${o} Q${e-t*.5} ${o+t*.8} ${e} ${o} Q${e+t*.5} ${o+t*.8} ${e+t} ${o}" stroke="${s}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,so=(e,o="")=>`<g class="crop-art ${o}">${e}</g>`,W=(e,o,t,s=1)=>{let r=`<path d="M${e[0][0]} ${e[0][1]} Q${e[1][0]} ${e[1][1]} ${e[2][0]} ${e[2][1]}" stroke="${t}" stroke-width="${4.2*s}" fill="none" stroke-linecap="round"/>`;return e.slice(1).forEach(([a,n],l)=>{const f=l===e.length-2?1:-1;for(let p=0;p<3;p++){const k=.35+p*.28,$=e[1][0]+(a-e[1][0])*k+0,m=e[1][1]+(n-e[1][1])*k;r+=b($-7*f*(p%2?1:-1),m+2,9*s,3.4*s,-38*f-20*p,o,{stroke:t,sw:2.2}),r+=b($+7*f*(p%2?1:-1),m-2,9*s,3.4*s,38*f+18*p,p%2?o:t,{stroke:t,sw:2.2})}}),r},We=e=>{const o=e.glow?`style="filter:drop-shadow(0 0 7px ${e.glow})"`:"";return`${x()}
  <g ${o}>
    ${W([[60,88],[50,66],[36,38]],e.leaf,e.leafDark)}
    ${W([[60,88],[61,62],[63,24]],e.leaf,e.leafDark)}
    ${W([[60,88],[72,68],[88,40]],e.leaf,e.leafDark)}
  </g>
  <path d="M42 113 C42 98 45 85 53 78 Q60 73 67 78 C75 85 78 98 78 113 Z" fill="${e.body}" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M60 79 C68 82 72 96 72 111 L78 111 C78 98 75 85 67 78 Z" fill="${e.shade}" opacity=".85"/>
  <path d="M50 87 Q53 99 52 108" stroke="${e.light}" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".85"/>
  <path d="M47 93 Q60 98 72 93 M48 102 Q60 107 72 102" stroke="${e.shade}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  ${e.glow?u(30,58,5,"#c8fff3")+u(92,66,4,"#c8fff3")+u(72,40,3.4,"#ffffff"):""}`},Te=(e="#58c46a",o="#2f8b54")=>`${x()}
  ${W([[60,108],[54,88],[44,64]],e,o,.88)}
  ${W([[60,108],[62,86],[66,52]],e,o,.88)}
  ${W([[60,108],[68,90],[80,68]],e,o,.88)}
  <ellipse cx="60" cy="110" rx="14" ry="5" fill="#3a281d" opacity=".55"/>`,Se=(e="#58c46a",o="#2f8b54")=>`${x()}
  ${W([[60,108],[55,96],[46,82]],e,o,.62)}
  ${W([[60,108],[65,96],[74,82]],e,o,.62)}
  <ellipse cx="60" cy="110" rx="13" ry="4.5" fill="#3a281d" opacity=".55"/>`,se=(e,o,t,s,r,a,n=!1,l)=>{const f=n?Array.from({length:8},(k,$)=>`<g transform="rotate(${$*45} ${e} ${o})"><ellipse cx="${e}" cy="${o-t-6}" rx="${t*.3}" ry="${t*.52}" fill="#ffd23f" stroke="${i}" stroke-width="2.6"/></g>`).join(""):"",p=Array.from({length:5},(k,$)=>{const m=($*72-90)*Math.PI/180,w=e+Math.cos(m)*t*.62,C=o-t*.66+Math.sin(m)*t*.36;return`<ellipse cx="${w}" cy="${C}" rx="${t*.24}" ry="${t*.12}" fill="#3e9e58" stroke="#1f6138" stroke-width="2" transform="rotate(${$*72} ${e} ${o-t*.66})"/>`}).join("");return`<g ${l?`style="filter:drop-shadow(0 0 6px ${l})"`:""}>
    ${f}
    <circle cx="${e}" cy="${o}" r="${t}" fill="${s}" stroke="${i}" stroke-width="3.4"/>
    <path d="M${e-t*.72} ${o+t*.25} A${t*.8} ${t*.8} 0 0 0 ${e+t*.1} ${o+t*.8} A${t*1.05} ${t*1.05} 0 0 1 ${e-t*.72} ${o+t*.25}Z" fill="${r}" opacity=".7"/>
    <ellipse cx="${e-t*.36}" cy="${o-t*.36}" rx="${t*.26}" ry="${t*.17}" fill="${a}" opacity=".9" transform="rotate(-30 ${e-t*.36} ${o-t*.36})"/>
    ${p}
    <circle cx="${e}" cy="${o-t*.72}" r="${t*.12}" fill="#2f7d47"/>
  </g>`},be=(e=!0)=>`${x(60,112,36)}
  <path d="M60 111 C58 94 54 82 46 72 M60 111 C62 94 68 82 78 74 M60 111 C60 96 60 82 60 64" stroke="#2f7d47" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  ${b(40,88,18,8,-32,"#4fae5c")}
  ${b(82,90,18,8,30,"#439e55")}
  ${b(44,102,16,7,18,"#398f52")}
  ${b(78,102,16,7,-16,"#4fae5c")}
  ${b(60,60,13,6.5,-6,"#5cbc66")}
  ${e?[[44,66],[74,68],[60,48]].map(([o,t])=>`<g transform="translate(${o} ${t})">${[0,72,144,216,288].map(s=>`<ellipse cx="0" cy="-6.5" rx="3.4" ry="6" fill="#ffe27a" stroke="#b98a2f" stroke-width="1.6" transform="rotate(${s})"/>`).join("")}<circle r="3.2" fill="#ffb13d" stroke="#a8641b" stroke-width="1.6"/></g>`).join(""):""}`,ro=(e="#46e6d2",o="#1b9cb8",t="#49f2df")=>`<g style="filter:drop-shadow(0 0 7px ${t})">
  <ellipse cx="60" cy="76" rx="42" ry="30" fill="${t}" opacity=".14"/>
  ${x(60,112,34)}
  <path d="M24 106 C24 96 28 88 34 86 L42 92 C46 98 46 104 46 108 Z" fill="#dff5ec" stroke="${i}" stroke-width="3"/>
  <path d="M76 108 C76 98 78 92 84 88 C90 90 94 98 94 108 Z" fill="#dff5ec" stroke="${i}" stroke-width="3"/>
  <path d="M38 86 C38 80 42 78 46 78 L54 78 C58 82 56 90 52 92 Z" fill="${e}" stroke="${i}" stroke-width="3"/>
  <path d="M66 92 C64 86 68 80 74 80 L82 82 C86 86 84 92 78 94 Z" fill="${o}" stroke="${i}" stroke-width="3"/>
  <path d="M52 112 C48 98 48 84 52 76 L68 76 C72 86 72 100 68 112 Z" fill="#eef9f2" stroke="${i}" stroke-width="3.4"/>
  <path d="M60 80 C66 84 68 98 64 109 L68 109 C72 98 72 86 68 78 Z" fill="#bfe2da" opacity=".8"/>
  <path d="M26 66 C26 42 42 28 60 28 C78 28 94 42 94 66 C86 74 74 76 60 76 C46 76 34 74 26 66Z" fill="${e}" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M60 29 C78 29 93 43 93 65 C87 71 76 74 62 75 C74 62 74 44 60 29Z" fill="${o}" opacity=".75"/>
  <path d="M38 46 C42 37 50 33 58 32" stroke="#e8fffb" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".75"/>
  <path d="M34 68 Q60 78 88 68" stroke="#0f6f88" stroke-width="2.4" fill="none" opacity=".55"/>
  <ellipse cx="46" cy="48" rx="5.2" ry="3.8" fill="#eafff9" transform="rotate(-20 46 48)"/>
  <ellipse cx="68" cy="40" rx="4.2" ry="3.2" fill="#eafff9" transform="rotate(12 68 40)"/>
  <ellipse cx="78" cy="54" rx="5.6" ry="4" fill="#eafff9" transform="rotate(24 78 54)"/>
  <ellipse cx="56" cy="60" rx="3.6" ry="2.8" fill="#eafff9"/>
  ${u(24,40,4.5,"#c9fff7")}${u(98,44,3.6,"#ffffff")}
</g>`,dt=(e="#46e6d2")=>`${x(60,112,30)}
  <path d="M46 112 C44 102 46 94 50 92 L56 94 C58 100 58 106 58 112 Z" fill="#eef9f2" stroke="${i}" stroke-width="3"/>
  <path d="M64 112 C64 102 66 94 70 92 L76 94 C80 100 78 108 76 112 Z" fill="#eef9f2" stroke="${i}" stroke-width="3"/>
  <ellipse cx="52" cy="90" rx="10" ry="12" fill="${e}" stroke="${i}" stroke-width="3"/>
  <ellipse cx="72" cy="92" rx="8" ry="10" fill="#2fb8c8" stroke="${i}" stroke-width="3"/>
  <ellipse cx="48" cy="86" rx="2.6" ry="2" fill="#eafff9"/>`,ft=()=>`${x(60,112,26)}
  <path d="M50 112 C50 104 50 100 52 98 M70 112 C70 104 70 100 68 98" stroke="#eef9f2" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="52" cy="98" rx="7" ry="5.5" fill="#46e6d2" stroke="${i}" stroke-width="2.8"/>
  <ellipse cx="68" cy="99" rx="6" ry="4.8" fill="#2fb8c8" stroke="${i}" stroke-width="2.8"/>
  <circle cx="59" cy="109" r="4" fill="#46e6d2" stroke="${i}" stroke-width="2.4"/>`,qe=(e,o,t,s="#ff4d6d",r="#c2183f",a=!1,n)=>`<g transform="translate(${e} ${o}) scale(${t})" ${n?`style="filter:drop-shadow(0 0 6px ${n})"`:""}>
  ${a?Array.from({length:9},(l,f)=>`<ellipse cx="0" cy="-24" rx="5" ry="11" fill="#ffd23f" stroke="${i}" stroke-width="2.4" transform="rotate(${(f-4)*24})"/>`).join(""):""}
  <path d="M-15 -11 C-17 2 -9 15 0 23 C9 15 17 2 15 -11 C11 -19 3 -19 0 -15 C-3 -19 -11 -19 -15 -11Z" fill="${s}" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M4 -10 C10 -4 11 6 2 20 C10 14 16 3 15 -10 Z" fill="${r}" opacity=".65"/>
  <ellipse cx="-7" cy="-4" rx="3" ry="4.6" fill="#ffb3c1" opacity=".85" transform="rotate(20 -7 -4)"/>
  ${[[-9,3],[0,1],[8,3],[-4,10],[5,10],[0,16],[-10,-6],[7,-5]].map(([l,f])=>De(l,f,1.1,"#ffe08a")).join("")}
  ${[0,72,144,216,288].map(l=>`<ellipse cx="0" cy="-17" rx="4" ry="8" fill="#48b060" stroke="#1e6b3c" stroke-width="1.8" transform="rotate(${l})"/>`).join("")}
  <path d="M0 -16 L0 -26" stroke="#1e6b3c" stroke-width="3.4" stroke-linecap="round"/>
</g>`,He=(e,o,t=1)=>`<g transform="translate(${e} ${o}) scale(${t})">
  ${[0,72,144,216,288].map(s=>`<ellipse cx="0" cy="-8" rx="4.6" ry="8" fill="#fff7ee" stroke="${i}" stroke-width="2" transform="rotate(${s})"/>`).join("")}
  <circle r="4.4" fill="#ffcf4d" stroke="#a8641b" stroke-width="1.8"/>
</g>`,jt=(e="#ff4d6d",o="#c2183f",t=!1,s)=>`${x(60,112,36)}
  <path d="M60 108 C60 98 60 92 60 86" stroke="#2c7f48" stroke-width="4" stroke-linecap="round"/>
  ${b(38,100,21,9,-28,"#48ad60")}
  ${b(82,100,21,9,28,"#3c9c56")}
  ${b(46,88,18,8,-52,"#5cc070")}
  ${b(74,88,18,8,52,"#48ad60")}
  ${b(60,82,12,6,-4,"#66ca76")}
  ${qe(40,88,.92,e,o,t,s)}
  ${qe(80,88,.92,e,o,t,s)}
  ${qe(60,74,1.02,e,o,t,s)}`,pt=()=>`${x(60,112,34)}
  <path d="M60 108 C60 100 60 96 60 90" stroke="#2c7f48" stroke-width="4" stroke-linecap="round"/>
  ${b(40,102,20,9,-26,"#48ad60")}
  ${b(80,102,20,9,26,"#3c9c56")}
  ${b(50,90,16,7.5,-50,"#5cc070")}
  ${b(70,90,16,7.5,50,"#48ad60")}
  ${He(42,86)}${He(78,86)}${He(60,76,1.1)}`,ht=()=>`${x(60,112,30)}
  ${b(46,104,17,8,-24,"#48ad60")}
  ${b(74,104,17,8,24,"#3c9c56")}
  ${b(52,94,14,7,-54,"#5cc070")}
  ${b(68,94,14,7,54,"#48ad60")}
  <ellipse cx="60" cy="94" rx="6" ry="7" fill="#66ca76" stroke="${i}" stroke-width="2.6"/>`,io=(e,o,t=1,s=12,r=!0)=>{const a=Array.from({length:s},(n,l)=>`<g transform="rotate(${l*360/s} ${e} ${o})"><ellipse cx="${e}" cy="${o-27*t}" rx="${8.4*t}" ry="${18*t}" fill="#ffd23f" stroke="${i}" stroke-width="3"/><path d="M${e} ${o-39*t} L${e} ${o-18*t}" stroke="#e0a31e" stroke-width="2" stroke-linecap="round"/></g>`).join("");return`<g ${r?'style="filter:drop-shadow(0 0 8px rgba(255,210,70,.45))"':""}>
    ${a}
    <circle cx="${e}" cy="${o}" r="${17.5*t}" fill="#8a5322" stroke="${i}" stroke-width="3.4"/>
    <circle cx="${e}" cy="${o}" r="${12*t}" fill="#a8682d"/>
    ${Array.from({length:10},(n,l)=>{const f=l*36*Math.PI/180;return De(e+Math.cos(f)*7.2*t,o+Math.sin(f)*7.2*t,1.7*t,"#5f3514")}).join("")}
    <circle cx="${e}" cy="${o}" r="${3*t}" fill="#5f3514"/>
    <path d="M${e-12*t} ${o-9*t} Q${e-6*t} ${o-16*t} ${e+3*t} ${o-15*t}" stroke="#ffe9a8" stroke-width="${2.4*t}" fill="none" stroke-linecap="round" opacity=".55"/>
  </g>`},ao=()=>`${x(60,112,26)}
  <path d="M60 112 C58 94 56 76 60 52" stroke="#3f9a58" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M60 112 C58 94 56 76 60 52" stroke="#7bd27f" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6" transform="translate(-1.4 0)"/>
  ${b(42,92,20,9,-32,"#4fb164")}
  ${b(78,84,20,9,28,"#42a25a")}
  ${io(61,38,1)}`,no=()=>`${x(60,112,24)}
  <path d="M60 112 C58 96 58 82 60 66" stroke="#3f9a58" stroke-width="5.4" fill="none" stroke-linecap="round"/>
  ${b(46,94,17,8,-30,"#4fb164")}
  ${b(74,90,17,8,28,"#42a25a")}
  <g transform="translate(60 60)">
    ${Array.from({length:7},(e,o)=>`<ellipse cx="0" cy="-9" rx="5" ry="10" fill="#ffd23f" stroke="${i}" stroke-width="2.4" transform="rotate(${(o-3)*26})"/>`).join("")}
    <ellipse cx="0" cy="0" rx="12" ry="15" fill="#58b76a" stroke="${i}" stroke-width="3"/>
    <path d="M-6 -8 Q0 -13 6 -8" stroke="#b8f0b0" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  </g>`,lo=()=>`${x(60,112,24)}
  <path d="M60 112 C58 102 58 94 60 84" stroke="#3f9a58" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="60" cy="84" rx="8" ry="9" fill="#58b76a" stroke="${i}" stroke-width="2.8"/>
  ${b(46,102,15,7,-28,"#4fb164")}
  ${b(74,100,15,7,28,"#42a25a")}`,co=(e="#ff8f2e",o="#ffb65c",t="#d8621e",s="#4f9a54")=>`${x(60,112,44)}
  ${b(26,98,22,11,-22,"#3f9c5c")}
  ${b(96,100,22,11,24,"#358c52")}
  <path d="M86 92 C100 82 106 88 100 94 C96 98 90 94 94 90" stroke="#5cb56b" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="60" cy="84" rx="37" ry="26" fill="${e}" stroke="${i}" stroke-width="3.6"/>
  <path d="M40 62 C26 68 23 92 36 106 C30 94 32 76 44 66Z" fill="${t}" opacity=".8"/>
  <path d="M60 58 C48 66 46 96 58 110 C52 96 52 72 60 58Z" fill="${t}" opacity=".55"/>
  <path d="M60 58 C72 66 74 96 62 110 C68 96 68 72 60 58Z" fill="${t}" opacity=".55"/>
  <path d="M80 64 C94 70 97 92 84 106 C90 94 88 76 76 66Z" fill="${t}" opacity=".8"/>
  <ellipse cx="48" cy="72" rx="10" ry="5.5" fill="${o}" opacity=".85" transform="rotate(-24 48 72)"/>
  <path d="M55 60 C55 52 59 48 64 45 L71 47 C66 52 66 56 67 60 Z" fill="${s}" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M67 58 C76 56 80 50 78 46" stroke="${s}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,fo=()=>`${x(60,112,32)}
  <g style="filter:drop-shadow(0 0 6px rgba(80,230,190,.35))">
    <path d="M66 98 C86 92 90 108 76 108 C68 108 68 98 78 98" stroke="#2ba98d" stroke-width="6.5" fill="none" stroke-linecap="round"/>
    <path d="M66 98 C86 92 90 108 76 108 C68 108 68 98 78 98" stroke="#63e6c4" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M50 112 C48 94 50 78 56 62 C58 56 60 52 63 48 L73 50 C68 62 66 80 69 112 Z" fill="#41cfa8" stroke="${i}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M56 104 C55 88 57 72 62 58" stroke="#c5ffef" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".8"/>
    ${b(44,58,22,11,-38,"#5ae0bb")}
    ${b(86,52,22,11,34,"#37bfa0")}
    ${b(64,38,22,10,-12,"#7df0d0")}
    ${b(74,72,17,8,26,"#48d3b3")}
    <path d="M34 78 C30 84 34 90 38 86 C41 83 38 78 34 78Z" fill="#d6f7ff" stroke="#4f8fb3" stroke-width="2"/>
    <path d="M94 70 C90 77 94 83 98 79 C101 76 98 70 94 70Z" fill="#d6f7ff" stroke="#4f8fb3" stroke-width="2"/>
    ${u(30,42,4,"#d5fff2")}${u(98,36,3.4,"#ffffff")}
  </g>`,po=()=>`${x(60,112,28)}
  <path d="M52 112 C52 96 54 82 60 70 L68 72 C64 84 64 98 67 112 Z" fill="#41cfa8" stroke="${i}" stroke-width="3.3"/>
  ${b(48,74,17,8,-38,"#5ae0bb")}
  ${b(78,70,17,8,32,"#37bfa0")}
  <path d="M64 54 C70 44 80 48 76 56 C73 61 66 58 70 52" stroke="#58e3c0" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M42 92 C38 98 42 104 46 100 C49 97 46 92 42 92Z" fill="#d6f7ff" stroke="#4f8fb3" stroke-width="2"/>`,ho=()=>`${x(60,112,24)}
  <path d="M55 112 C55 102 56 94 60 86 L66 88 C63 96 64 104 65 112 Z" fill="#41cfa8" stroke="${i}" stroke-width="3"/>
  ${b(50,88,14,7,-34,"#5ae0bb")}
  ${b(72,86,14,7,30,"#37bfa0")}`,It=(e,o=1,t=!1)=>{const s=o;return`<g ${'style="filter:drop-shadow(0 0 8px '+e.glow+')"'}>
    ${x(60,112,34*s)}
    <ellipse cx="60" cy="86" rx="${40*s}" ry="${26*s}" fill="${e.glow}" opacity=".13"/>
    ${t?`<path d="M28 34 C14 44 15 64 30 72 C22 62 22 46 32 38 Z" fill="#ffe9a6" stroke="${i}" stroke-width="2.6" style="filter:drop-shadow(0 0 6px #ffe9a6)"/>`:""}
    <polygon points="60,${112-98*s} 72,${112-76*s} 71,${112-26*s} 62,${112-10*s} 51,${112-20*s} 48,${112-72*s}" fill="${e.a}" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="60,${112-98*s} 60,${112-12*s} 51,${112-20*s} 48,${112-72*s}" fill="${e.light}" opacity=".62"/>
    <path d="M60 ${112-98*s} L62 ${112-12*s}" stroke="#ffffff" stroke-width="2" opacity=".55"/>
    <polygon points="29,${112-60*s} 43,${112-70*s} 48,${112-22*s} 37,${112-10*s} 24,${112-32*s}" fill="${e.b}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="43,${112-70*s} 46,${112-34*s} 37,${112-10*s} 34,${112-40*s}" fill="${e.light}" opacity=".55"/>
    <polygon points="78,${112-64*s} 93,${112-54*s} 97,${112-28*s} 84,${112-10*s} 72,${112-22*s}" fill="${e.c}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="78,${112-64*s} 84,${112-10*s} 79,${112-30*s}" fill="#ffffff" opacity=".4"/>
    <polygon points="44,${112-16*s} 54,${112-24*s} 64,${112-18*s} 58,${112-4*s} 46,${112-4*s}" fill="${e.b}" stroke="${i}" stroke-width="2.6" stroke-linejoin="round"/>
    ${u(24,46*s+10,4.4*s,e.light)}${u(98,40*s+10,3.6*s,"#ffffff")}${u(72,24*s+4,3.2*s,e.light)}
  </g>`},uo=()=>It({a:"#8f7cf6",b:"#59d8f2",c:"#ee9bff",light:"#d9d0ff",glow:"#9d7bff"},1),ut=()=>`<g style="filter:drop-shadow(0 0 6px #9d7bff)">${x(60,112,24)}
  <polygon points="46,112 50,90 58,84 62,112" fill="#59d8f2" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="58,112 62,82 72,88 74,112" fill="#8f7cf6" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="62,82 66,94 64,110 76,110 72,88" fill="#d9d0ff" opacity=".55"/>
  ${u(42,80,3.4,"#d9d0ff")}</g>`,kt=()=>`<g style="filter:drop-shadow(0 0 5px #9d7bff)">${x(60,112,20)}
  <polygon points="50,112 53,98 60,94 62,112" fill="#71dff5" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
  <polygon points="62,112 64,92 72,96 72,112" fill="#9f8cf8" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/></g>`,ko=()=>We({body:"#ffb347",shade:"#e8802e",light:"#ffe2a6",leaf:"#5cf2cf",leafDark:"#1a9e98",glow:"#5cf2cf"}),$o=()=>`${x(60,112,36)}
  <path d="M60 111 C58 94 54 82 46 72 M60 111 C62 94 68 82 78 74 M60 111 C60 96 60 82 60 64" stroke="#2f7d47" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  ${b(40,90,18,8,-32,"#4fae5c")}
  ${b(84,92,18,8,30,"#439e55")}
  ${[0,72,144,216,288].map(e=>`<g transform="rotate(${e} 60 46)"><ellipse cx="60" cy="20" rx="8" ry="16" fill="#ffd23f" stroke="${i}" stroke-width="2.6"/></g>`).join("")}
  ${se(42,72,13,"#ffb627","#e06c12","#fff0b8",!0,"#ffb627")}
  ${se(77,80,12,"#ff9a1f","#d65c0c","#ffe2a1",!0,"#ff9a1f")}
  ${se(61,56,15,"#ffc93d","#e07812","#fff4c4",!0,"#ffd23f")}
  ${u(26,56,4,"#fff0b8")}${u(96,62,3.2,"#ffffff")}`,mo=()=>`${x(60,112,44)}
  ${b(26,98,22,11,-22,"#3f9c5c")}
  ${b(96,100,22,11,24,"#358c52")}
  <g style="filter:drop-shadow(0 0 7px rgba(255,70,110,.45))">
    <ellipse cx="60" cy="84" rx="37" ry="26" fill="#f2386a" stroke="${i}" stroke-width="3.6"/>
    <path d="M40 62 C26 68 23 92 36 106 C30 94 32 76 44 66Z" fill="#a51245" opacity=".85"/>
    <path d="M60 58 C48 66 46 96 58 110 C52 96 52 72 60 58Z" fill="#b8174e" opacity=".6"/>
    <path d="M60 58 C72 66 74 96 62 110 C68 96 68 72 60 58Z" fill="#b8174e" opacity=".6"/>
    <path d="M80 64 C94 70 97 92 84 106 C90 94 88 76 76 66Z" fill="#a51245" opacity=".85"/>
    <polygon points="44,72 54,66 58,82 48,90 40,84" fill="#ff9bb8" opacity=".75"/>
    <path d="M70 68 L75 86 L68 102" stroke="#ff9bb8" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M55 60 C55 52 59 48 64 45 L71 47 C66 52 66 56 67 60 Z" fill="#4f9a54" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
    ${u(28,56,4.4,"#ffd0de")}${u(94,60,3.6,"#ffffff")}
  </g>`,yo=()=>`<g style="filter:drop-shadow(0 0 8px #b58cff)">
  <ellipse cx="60" cy="76" rx="42" ry="30" fill="#b58cff" opacity=".14"/>
  ${x(60,112,34)}
  <path d="M24 106 C24 96 28 88 34 86 L42 92 C46 98 46 104 46 108 Z" fill="#e6e0ff" stroke="${i}" stroke-width="3"/>
  <path d="M76 108 C76 98 78 92 84 88 C90 90 94 98 94 108 Z" fill="#e6e0ff" stroke="${i}" stroke-width="3"/>
  <path d="M52 112 C48 98 48 84 52 76 L68 76 C72 86 72 100 68 112 Z" fill="#efeaff" stroke="${i}" stroke-width="3.4"/>
  <path d="M60 80 C66 84 68 98 64 109 L68 109 C72 98 72 86 68 78 Z" fill="#c3b3ea" opacity=".8"/>
  <polygon points="60,22 80,40 88,64 74,74 46,74 30,64 40,40" fill="#a78bfa" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
  <polygon points="60,22 60,74 46,74 30,64 40,40" fill="#c7b5ff" opacity=".8"/>
  <polygon points="60,22 88,64 74,74 60,74" fill="#6ed9f2" opacity=".75"/>
  <path d="M60 22 L80 40 L88 64 M60 22 L60 74 M60 22 L40 40 L30 64" stroke="#ffffff" stroke-opacity=".45" stroke-width="2.2" fill="none"/>
  <polygon points="22,82 34,74 38,92 28,100" fill="#6ed9f2" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
  <polygon points="86,76 98,84 94,98 82,94" fill="#a78bfa" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
  ${u(24,42,4.4,"#e6dcff")}${u(98,46,3.6,"#ffffff")}
</g>`,bo=()=>jt("#ff5a5f","#c2183f",!0,"#ffd23f"),wo=()=>`<g style="filter:drop-shadow(0 0 8px #7c7bff)">
  ${x(60,112,44)}
  ${b(26,98,22,11,-22,"#3b4a94")}
  ${b(96,100,22,11,24,"#33418a")}
  <ellipse cx="60" cy="84" rx="40" ry="17" fill="none" stroke="#ffd76a" stroke-width="5" transform="rotate(-16 60 84)" opacity=".9"/>
  <ellipse cx="60" cy="84" rx="37" ry="26" fill="#3d3f9c" stroke="${i}" stroke-width="3.6"/>
  <path d="M40 62 C26 68 23 92 36 106 C30 94 32 76 44 66Z" fill="#1d1b5e" opacity=".9"/>
  <path d="M60 58 C48 66 46 96 58 110 C52 96 52 72 60 58Z" fill="#262470" opacity=".65"/>
  <path d="M60 58 C72 66 74 96 62 110 C68 96 68 72 60 58Z" fill="#262470" opacity=".65"/>
  <path d="M80 64 C94 70 97 92 84 106 C90 94 88 76 76 66Z" fill="#1d1b5e" opacity=".9"/>
  <ellipse cx="48" cy="72" rx="10" ry="5.5" fill="#8b8cf5" opacity=".7" transform="rotate(-24 48 72)"/>
  ${[[45,90],[58,76],[72,92],[82,78],[54,100],[68,66]].map(([e,o])=>u(e,o,3,"#ffe9a6")).join("")}
  <path d="M55 60 C55 52 59 48 64 45 L71 47 C66 52 66 56 67 60 Z" fill="#62c7a5" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
  <ellipse cx="60" cy="84" rx="40" ry="17" fill="none" stroke="#ffd76a" stroke-width="5" transform="rotate(-16 60 84)" opacity=".9" stroke-dasharray="118 134"/>
</g>`,go=()=>It({a:"#ffe7a3",b:"#b8e8ff",c:"#fff3cf",light:"#fffbe8",glow:"#ffe6a0"},1,!0),vo=()=>We({body:"#6d63e8",shade:"#3b2f9e",light:"#c4bdff",leaf:"#67e8f9",leafDark:"#2b7fb8",glow:"#8f8cff"}).replace("</g>",`${u(58,98,3.4,"#ffe9a6")}${u(66,104,2.6,"#ffffff")}<ellipse cx="60" cy="98" rx="34" ry="10" fill="none" stroke="#ffd76a" stroke-width="4" transform="rotate(-14 60 98)" opacity=".9"/></g>`),Mo=()=>`<g style="filter:drop-shadow(0 0 7px rgba(255,210,90,.4))">
  ${x(60,113,30)}
  <path d="M84 94 C104 90 112 74 102 64 C94 57 86 65 93 72" stroke="${i}" stroke-width="11" fill="none" stroke-linecap="round"/>
  <path d="M84 94 C104 90 112 74 102 64 C94 57 86 65 93 72" stroke="#4fd9b0" stroke-width="6.4" fill="none" stroke-linecap="round"/>
  <path d="M60 113 C38 113 30 94 35 74 C40 56 60 48 60 48 C60 48 80 56 85 74 C90 94 82 113 60 113Z" fill="#4fd9b0" stroke="${i}" stroke-width="3.6"/>
  <path d="M40 82 C38 68 48 56 58 52" stroke="#bdffe9" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>
  ${G(51,83,7.4,"#e2a23e","#1b2145",-.6,.4)}${G(72,81,7.4,"#e2a23e","#1b2145",-.6,.4)}
  <path d="M43 74 Q50 70 56 73 M67 72 Q73 69 80 72" stroke="${i}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  ${R(44,92,7.5,4)}${R(80,90,7.5,4)}
  <path d="M48 93 Q61 108 78 91 Q63 98 48 93Z" fill="#7c2438" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M51 94 Q63 99 75 93 L74 96 Q62 101 52 97Z" fill="#fff7ee"/>
  <ellipse cx="60" cy="47" rx="42" ry="10" fill="#f6c453" stroke="${i}" stroke-width="3.4"/>
  <path d="M36 45 C36 21 48 12 60 12 C72 12 84 21 84 45 Q60 52 36 45Z" fill="#ffd76a" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M37 41 Q60 48 83 41 L83 46 Q60 53 37 46Z" fill="#e14b4b" stroke="${i}" stroke-width="2.6"/>
  <path d="M44 38 C45 26 52 20 58 18 M50 38 C51 29 55 24 60 21 M62 40 C64 30 68 26 72 24" stroke="#d9a53a" stroke-width="2" fill="none" opacity=".65" stroke-linecap="round"/>
  ${u(24,60,4.4,"#ffe9a6")}${u(102,48,3.6,"#ffffff")}
</g>`,Co=()=>`<g style="filter:drop-shadow(0 0 8px rgba(130,200,255,.45))">
  ${x(60,113,38)}
  <ellipse cx="60" cy="86" rx="37" ry="25" fill="#ff8f2e" stroke="${i}" stroke-width="3.5"/>
  <path d="M40 64 C26 70 23 94 36 108 C30 96 32 78 44 68Z" fill="#d8621e" opacity=".8"/>
  <path d="M80 66 C94 72 97 94 84 108 C90 96 88 78 76 68Z" fill="#d8621e" opacity=".8"/>
  <path d="M56 62 C56 54 60 50 65 48 L71 50 C67 54 66 58 67 62Z" fill="#9fb4d8" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="66" cy="44" r="4.8" fill="#ff6b6b" stroke="${i}" stroke-width="2.6"/>
  <ellipse cx="60" cy="80" rx="47" ry="42" fill="#bfe9ff" opacity=".2" stroke="#d7f2ff" stroke-width="3.4"/>
  <path d="M24 66 C28 48 42 38 58 36" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
  ${G(49,86,6.6,"#4a3bd6","#1b2145",0,0)}${G(72,86,6.6,"#4a3bd6","#1b2145",0,0)}
  ${R(42,95,6.5,3.6)}${R(80,95,6.5,3.6)}
  ${Ne(60,94,6)}
  ${u(22,48,4,"#d7f2ff")}${u(98,44,3.4,"#ffe9a6")}
</g>`,xo=()=>`<g>
  ${x(60,113,34)}
  <path d="M88 102 L106 44" stroke="${i}" stroke-width="9" stroke-linecap="round"/>
  <path d="M88 102 L106 44" stroke="#8fd06a" stroke-width="5" stroke-linecap="round"/>
  <path d="M92 88 L98 90 M98 68 L104 70" stroke="#3c7a43" stroke-width="3" stroke-linecap="round"/>
  <path d="M82 104 L92 98" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/>
  <path d="M82 104 L92 98" stroke="#9a6238" stroke-width="5" stroke-linecap="round"/>
  <circle cx="59" cy="80" r="33" fill="#ff5a5f" stroke="${i}" stroke-width="3.6"/>
  <path d="M32 96 C42 108 72 112 86 94 C76 104 46 106 32 96Z" fill="#c2183f" opacity=".7"/>
  <ellipse cx="42" cy="64" rx="9" ry="5.5" fill="#ffb3b8" opacity=".8" transform="rotate(-32 42 64)"/>
  ${[0,60,120,180,240,300].map(e=>`<ellipse cx="59" cy="44" rx="5" ry="12" fill="#48b060" stroke="#1e6b3c" stroke-width="2.4" transform="rotate(${e} 59 50)"/>`).join("")}
  <path d="M30 68 Q59 58 88 68 L88 75 Q59 66 30 75Z" fill="#e14b4b" stroke="${i}" stroke-width="2.8"/>
  <path d="M86 68 C98 64 102 72 108 68 C102 76 98 78 90 76Z" fill="#e14b4b" stroke="${i}" stroke-width="2.6"/>
  ${G(48,84,6.4,"#5b2c1f","#1b2145",1,0)}${G(70,84,6.4,"#5b2c1f","#1b2145",1,0)}
  <path d="M40 75 L55 79 M78 75 L63 79" stroke="${i}" stroke-width="3.2" stroke-linecap="round"/>
  ${R(40,94,6,3.4)}${R(78,94,6,3.4)}
  <path d="M54 96 Q62 101 70 94" stroke="${i}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  ${u(22,56,4,"#ffe9a6")}
</g>`,Lo=()=>`<g style="filter:drop-shadow(0 0 7px rgba(73,242,223,.45))">
  ${x(60,113,32)}
  <path d="M92 98 L104 80" stroke="${i}" stroke-width="7" stroke-linecap="round"/>
  <path d="M92 98 L104 80" stroke="#7a5a44" stroke-width="3.6" stroke-linecap="round"/>
  <ellipse cx="104" cy="70" rx="17" ry="11" fill="#3a3f5c" stroke="${i}" stroke-width="3.4" transform="rotate(-24 104 70)"/>
  <path d="M90 76 C90 62 98 54 108 54 C116 58 118 68 114 76Z" fill="#46e6d2" stroke="${i}" stroke-width="3.2"/>
  <path d="M46 113 C42 102 42 90 48 84 L72 84 C78 92 76 104 72 113Z" fill="#eef9f2" stroke="${i}" stroke-width="3.5"/>
  <path d="M60 86 C66 90 68 102 64 111 L72 111 C76 100 74 90 68 85Z" fill="#bfe2da" opacity=".8"/>
  <path d="M26 74 C26 50 42 38 60 38 C78 38 94 50 94 74 C86 82 74 84 60 84 C46 84 34 82 26 74Z" fill="#46e6d2" stroke="${i}" stroke-width="3.6"/>
  <path d="M60 39 C78 39 93 51 93 73 C87 79 76 82 62 83 C74 70 74 52 60 39Z" fill="#1b9cb8" opacity=".7"/>
  <ellipse cx="46" cy="58" rx="5" ry="3.6" fill="#eafff9" transform="rotate(-20 46 58)"/>
  <ellipse cx="76" cy="62" rx="5.2" ry="3.8" fill="#eafff9" transform="rotate(20 76 62)"/>
  <path d="M34 42 C34 30 42 26 48 28 C50 18 62 16 66 26 C76 22 84 30 80 40 L84 46 Q60 54 34 46Z" fill="#fffaf2" stroke="${i}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M36 42 Q60 50 82 42 L82 50 Q60 57 36 50Z" fill="#f0e4d2" stroke="${i}" stroke-width="3"/>
  ${G(48,68,5.8,"#2f7d8f","#1b2145",0,0)}${G(70,68,5.8,"#2f7d8f","#1b2145",0,0)}
  ${R(42,76,6,3.4)}${R(78,76,6,3.4)}
  ${Fe(59,76,5.4)}
  <path d="M100 44 C104 38 100 34 104 28 M108 46 C112 42 110 36 112 32" stroke="#d7f2ff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>
</g>`,jo=()=>`<g style="filter:drop-shadow(0 0 8px rgba(255,225,150,.5))">
  ${x(60,113,30)}
  <ellipse cx="60" cy="18" rx="21" ry="6" fill="none" stroke="#ffe27a" stroke-width="4.4"/>
  <ellipse cx="60" cy="18" rx="21" ry="6" fill="none" stroke="#fff6c9" stroke-width="1.8"/>
  <path d="M34 84 C12 70 8 48 22 42 C28 40 32 46 28 52 C24 58 30 66 40 72Z" fill="#eaf6ff" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M86 84 C108 70 112 48 98 42 C92 40 88 46 92 52 C96 58 90 66 80 72Z" fill="#eaf6ff" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M22 54 Q14 60 18 68 M26 62 Q20 70 28 76 M98 54 Q106 60 102 68 M94 62 Q100 70 92 76" stroke="#a8c9f5" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M44 56 C44 46 50 40 60 40 C70 40 76 46 76 56 C64 62 56 62 44 56Z" fill="#ff5a6d" stroke="${i}" stroke-width="3.4"/>
  <path d="M60 42 C76 46 86 62 82 82 C78 100 68 109 60 113 C52 109 42 100 38 82 C34 62 44 46 60 42Z" fill="#ff4d6d" stroke="${i}" stroke-width="3.6"/>
  <path d="M64 44 C78 52 84 68 80 86 C76 102 66 109 60 113 C70 104 74 86 72 70 C70 58 66 50 64 44Z" fill="#c2183f" opacity=".65"/>
  <ellipse cx="47" cy="66" rx="4.5" ry="7" fill="#ffb3c1" opacity=".85" transform="rotate(18 47 66)"/>
  ${[[50,84],[58,78],[68,82],[54,96],[66,94],[62,104],[46,76],[72,72]].map(([e,o])=>De(e,o,1.3,"#ffe08a")).join("")}
  ${ct(49,78,6.4)}${ct(71,78,6.4)}
  ${R(42,87,6.5,3.6)}${R(78,87,6.5,3.6)}
  ${Fe(60,88,5.6)}
  ${[0,60,120,180,240,300].map(e=>`<ellipse cx="60" cy="42" rx="4.6" ry="9" fill="#48b060" stroke="#1e6b3c" stroke-width="2.2" transform="rotate(${e} 60 48)"/>`).join("")}
  ${u(20,32,4,"#fff4c9")}${u(102,34,3.4,"#ffffff")}${u(90,60,2.8,"#fff4c9")}
</g>`,Io=()=>`<g style="filter:drop-shadow(0 0 7px rgba(190,140,255,.45))">
  ${x(60,113,28)}
  <path d="M96 104 L102 50" stroke="${i}" stroke-width="7" stroke-linecap="round"/>
  <path d="M96 104 L102 50" stroke="#8a5a3c" stroke-width="3.8" stroke-linecap="round"/>
  ${u(102,40,10,"#ffe27a")}${u(102,40,5.5,"#ffffff")}
  <path d="M42 56 C44 40 52 32 60 32 C70 32 76 44 78 58 C74 84 66 106 60 114 C52 104 46 82 42 56Z" fill="#ff9a3d" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M60 34 C70 36 76 46 78 58 C74 84 66 106 60 114 C68 98 72 76 70 58 C68 46 64 40 60 34Z" fill="#d8621e" opacity=".75"/>
  <path d="M47 64 Q50 84 56 102" stroke="#ffd28c" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M48 94 Q60 100 70 94 M51 84 Q60 89 69 84" stroke="#d8621e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  ${G(52,70,6.4,"#7c3aed","#1b2145",0,0)}${G(69,70,6.4,"#7c3aed","#1b2145",0,0)}
  ${R(45,79,6,3.4)}${R(75,79,6,3.4)}
  ${Ne(60,82,5.4)}
  <path d="M60 34 C52 20 70 8 88 12 C78 16 74 24 76 34Z" fill="#5b3fa8" stroke="${i}" stroke-width="3.4" stroke-linejoin="round"/>
  <ellipse cx="59" cy="36" rx="34" ry="10" fill="#6d4fc4" stroke="${i}" stroke-width="3.4"/>
  <path d="M40 31 C44 14 56 4 68 2 C66 12 72 24 80 32 Q60 38 40 31Z" fill="#6d4fc4" stroke="${i}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M42 28 Q60 34 79 28 L79 34 Q60 40 41 34Z" fill="#ffd76a" stroke="${i}" stroke-width="2.6"/>
  ${u(34,46,4,"#ffe27a")}${u(28,30,2.8,"#ffffff")}${u(86,62,3,"#e9d5ff")}
</g>`,Zo=()=>`<g style="filter:drop-shadow(0 0 8px rgba(140,220,255,.55))">
  ${x(60,113,32)}
  <path d="M78 104 C96 102 104 90 96 82" stroke="${i}" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M78 104 C96 102 104 90 96 82" stroke="#7fdcf5" stroke-width="5" fill="none" stroke-linecap="round"/>
  <polygon points="30,62 32,22 56,42" fill="#8f7cf6" stroke="${i}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="34,52 35,30 49,42" fill="#f0a8ff" opacity=".8"/>
  <polygon points="90,62 88,22 64,42" fill="#8f7cf6" stroke="${i}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="86,52 85,30 71,42" fill="#f0a8ff" opacity=".8"/>
  <polygon points="60,30 90,54 94,86 78,108 42,108 26,86 30,54" fill="#7fd8f2" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
  <polygon points="60,30 60,108 42,108 26,86 30,54" fill="#b6efff" opacity=".6"/>
  <polygon points="60,30 90,54 94,86 78,108 60,108" fill="#8f7cf6" opacity=".45"/>
  <path d="M60 30 L60 108 M30 54 L60 72 L90 54" stroke="#ffffff" stroke-opacity=".4" stroke-width="2.2" fill="none"/>
  ${G(48,72,6.8,"#ffb13d","#1b2145",0,0)}${G(72,72,6.8,"#ffb13d","#1b2145",0,0)}
  <path d="M34 80 L22 76 M34 86 L22 88 M86 80 L98 76 M86 86 L98 88" stroke="${i}" stroke-width="2.8" stroke-linecap="round"/>
  ${R(41,82,6,3.4,"#ff8fd1")}${R(79,82,6,3.4,"#ff8fd1")}
  ${Ne(60,82,5.6)}
  ${u(22,44,4,"#e6dcff")}${u(100,40,3.4,"#ffffff")}${u(96,72,2.8,"#ffe9a6")}
</g>`,To=()=>`<g style="filter:drop-shadow(0 0 7px rgba(255,210,70,.4))">
  ${x(60,113,26)}
  <path d="M40 70 C12 76 8 100 26 108 C24 96 34 88 48 86Z" fill="#e14b4b" stroke="${i}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M52 112 C54 98 56 86 60 76" stroke="#3f9a58" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${b(44,102,17,8,-32,"#4fb164")}
  ${b(76,102,17,8,26,"#42a25a")}
  ${Array.from({length:11},(e,o)=>`<g transform="rotate(${o*32.72727272727273} 60 52)"><ellipse cx="60" cy="23" rx="8" ry="16" fill="#ffd23f" stroke="${i}" stroke-width="3"/></g>`).join("")}
  <circle cx="60" cy="52" r="21" fill="#8a5322" stroke="${i}" stroke-width="3.4"/>
  <path d="M40 46 Q60 32 80 46 L76 52 Q60 42 44 52Z" fill="#e14b4b" stroke="${i}" stroke-width="2.8"/>
  <ellipse cx="52" cy="48" rx="6.5" ry="4.2" fill="#fff7ee" stroke="${i}" stroke-width="2.2"/>
  <ellipse cx="68" cy="48" rx="6.5" ry="4.2" fill="#fff7ee" stroke="${i}" stroke-width="2.2"/>
  <circle cx="52" cy="49" r="2" fill="${i}"/><circle cx="68" cy="49" r="2" fill="${i}"/>
  ${Fe(60,57,6,"#fff3d6",i)}
  <circle cx="44" cy="74" r="7" fill="#ffe27a" stroke="${i}" stroke-width="3"/>
  <circle cx="76" cy="76" r="7" fill="#ffe27a" stroke="${i}" stroke-width="3"/>
  ${u(22,46,4,"#ffe9a6")}${u(100,58,3.4,"#ffffff")}
</g>`,So={carrot:e=>e===3?We({body:"#ff8f3f",shade:"#df6a28",light:"#ffd08a",leaf:"#58c46a",leafDark:"#2f8b54"}):e===2?Te():e===1?Se():q(),tomato:e=>e===3?`${x(60,112,36)}
      <path d="M60 111 C58 94 54 82 46 72 M60 111 C62 94 68 82 78 74 M60 111 C60 96 60 82 60 64" stroke="#2f7d47" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      ${b(40,90,18,8,-32,"#4fae5c")}${b(82,92,18,8,30,"#439e55")}${b(44,102,15,7,18,"#398f52")}${b(78,102,15,7,-16,"#4fae5c")}${b(60,60,13,6.5,-6,"#5cbc66")}
      ${se(42,72,13,"#ff5a5f","#c2183f","#ffc2c4")}${se(77,80,12,"#ff5a5f","#c2183f","#ffc2c4")}${se(61,54,15,"#ff666a","#c2183f","#ffc9cb")}`:e===2?be(!0):e===1?be(!1):q(),mushroom:e=>e===3?ro():e===2?dt():e===1?ft():q("#8fe8dc"),strawberry:e=>e===3?jt():e===2?pt():e===1?ht():q(),sunflower:e=>e===3?ao():e===2?no():e===1?lo():q(),pumpkin:e=>e===3?co():e===2?`${x(60,112,34)}
      <path d="M60 110 C58 96 58 86 62 76" stroke="#3f9a58" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${b(42,102,20,10,-26,"#3f9c5c")}${b(80,102,20,10,24,"#358c52")}
      ${[0,72,144,216,288].map(o=>`<ellipse cx="62" cy="64" rx="6" ry="12" fill="#ffd23f" stroke="${i}" stroke-width="2.6" transform="rotate(${o} 62 72)"/>`).join("")}
      <circle cx="62" cy="74" r="8" fill="#7ccf6a" stroke="${i}" stroke-width="2.8"/>`:e===1?`${x(60,112,28)}${b(48,104,17,8,-24,"#3f9c5c")}${b(73,104,17,8,24,"#358c52")}<path d="M60 110 C62 100 68 94 76 92" stroke="#5cb56b" stroke-width="3.6" fill="none" stroke-linecap="round"/>`:q("#8bd46a","#3d8f52"),rubber:e=>e===3?fo():e===2?po():e===1?ho():q("#7ff0d0","#1fa08f"),crystal:e=>e===3?uo():e===2?ut():e===1?kt():q("#b3e9ff","#5b8fd6"),glowcarrot:e=>e===3?ko():e===2?Te("#5cf2cf","#1a9e98"):e===1?Se("#5cf2cf","#1a9e98"):q("#a8fbe9"),suntomato:e=>e===3?$o():e===2?be(!0):e===1?be(!1):q("#8bd46a"),rubypumpkin:e=>e===3?mo():e===2?`${x(60,112,34)}<path d="M60 110 C58 96 58 86 62 76" stroke="#c21f4d" stroke-width="5" fill="none" stroke-linecap="round"/>${b(42,102,20,10,-26,"#e0517c")}${b(80,102,20,10,24,"#c93a68")}<circle cx="62" cy="74" r="9" fill="#ff7a9c" stroke="${i}" stroke-width="2.8"/>`:e===1?`${x(60,112,28)}${b(48,104,17,8,-24,"#e0517c")}${b(73,104,17,8,24,"#c93a68")}`:q("#ff9bb8","#b53f68"),crystalmushroom:e=>e===3?yo():e===2?dt("#a78bfa"):e===1?ft():q("#d5c8ff","#6f5bd0"),sunstrawberry:e=>e===3?bo():e===2?pt():e===1?ht():q("#ffd76a","#b8892f"),cosmicpumpkin:e=>e===3?wo():e===2?`${x(60,112,34)}<path d="M60 110 C58 96 58 86 62 76" stroke="#5b5bd6" stroke-width="5" fill="none" stroke-linecap="round"/>${b(42,102,20,10,-26,"#4a55b8")}${b(80,102,20,10,24,"#3b4599")}<circle cx="62" cy="74" r="9" fill="#6b6be0" stroke="${i}" stroke-width="2.8"/>${u(62,66,3,"#ffe9a6")}`:e===1?`${x(60,112,28)}${b(48,104,17,8,-24,"#4a55b8")}${b(73,104,17,8,24,"#3b4599")}`:q("#9da6ff","#4a55b8"),mooncrystal:e=>e===3?go():e===2?ut():e===1?kt():q("#fff0c2","#c7a258"),spacecarrot:e=>e===3?vo():e===2?Te("#67e8f9","#2b7fb8"):e===1?Se("#67e8f9","#2b7fb8"):q("#b9c4ff","#5b5bd6"),luffy:()=>Mo(),spacepumpkin:()=>Co(),swordtomato:()=>xo(),chefmushroom:()=>Lo(),angelstrawberry:()=>jo(),witchcarrot:()=>Io(),catcrystal:()=>Zo(),heroflower:()=>To()};function Zt(e,o=3){const t=So[e];return t?so(t(o),o===3?"ripe":"growing"):q()}function I(e,o=72,t=""){return`<svg class="crop-icon ${t}" width="${o}" height="${o}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Zt(e,3)}</svg>`}const qo={meteor:()=>`
    <polygon points="48,50 94,8 80,38 62,58" fill="#ff9a3d" stroke="${i}" stroke-width="3.4" stroke-linejoin="round"/>
    <polygon points="52,48 86,16 76,36 62,52" fill="#ffe27a"/>
    <polygon points="20,66 32,48 52,50 60,68 46,84 26,82" fill="#8b7cf6" stroke="${i}" stroke-width="3.8" stroke-linejoin="round"/>
    <polygon points="32,48 52,50 46,62 28,60" fill="#c3b7ff" opacity=".85"/>
    <circle cx="36" cy="68" r="4.6" fill="#5b4bc4"/><circle cx="48" cy="74" r="3" fill="#5b4bc4"/>
    <circle cx="53" cy="58" r="2.4" fill="#e9e2ff"/>
    ${u(20,28,7,"#ffe27a")}${u(84,68,5,"#c8f5ff")}${u(30,18,3.6,"#ffffff")}
  `,stardust:()=>`
    <path d="M40 32 L60 32 L60 42 C74 48 82 60 80 72 C78 86 64 94 50 94 C36 94 22 86 20 72 C18 60 26 48 40 42 Z" fill="#fff7da" stroke="${i}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M22 70 C28 58 38 54 50 54 C62 54 72 58 78 70 C76 84 64 91 50 91 C36 91 24 84 22 70Z" fill="#ffc94d"/>
    <path d="M26 72 C32 66 40 70 46 66 C54 62 62 70 74 66" stroke="#ffe9a6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
    <rect x="39" y="14" width="22" height="18" rx="5" fill="#c98a52" stroke="${i}" stroke-width="3.6"/>
    <path d="M44 18 L44 28 M50 17 L50 28 M56 18 L56 28" stroke="#8f5b34" stroke-width="2.2" stroke-linecap="round"/>
    ${u(50,76,8,"#fffbe8")}${u(36,68,3.6,"#ffffff")}
    ${u(84,30,7,"#ffd76a")}${u(16,46,5,"#ffe9a6")}${u(74,14,3.6,"#ffffff")}
  `,moonlight:()=>`
    <path d="M66 10 C38 14 16 34 16 58 C16 80 34 94 56 92 C42 82 36 68 40 52 C44 34 54 22 66 10Z" fill="#ffe08a" stroke="${i}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M50 22 C34 34 26 50 30 68" stroke="#fff6d4" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M62 22 C58 34 62 44 74 46" stroke="#9fd9f5" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="2 6" opacity=".8"/>
    ${u(74,30,10,"#bfeaff")}${u(74,30,5,"#ffffff")}
    ${u(82,62,6,"#ffe9a6")}${u(56,78,4,"#bfeaff")}${u(70,84,3,"#ffffff")}
  `,strawhat:()=>`
    <ellipse cx="50" cy="62" rx="43" ry="15" fill="#ffd76a" stroke="${i}" stroke-width="3.8"/>
    <path d="M26 60 C26 30 36 16 50 16 C64 16 74 30 74 60 Q50 68 26 60Z" fill="#ffd76a" stroke="${i}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M27 54 Q50 62 73 54 L74 62 Q50 70 26 62Z" fill="#e14b4b" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M36 42 C38 30 43 24 48 21 M46 46 C47 35 50 28 53 23 M58 46 C60 36 63 30 67 27" stroke="#d9a53a" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M18 68 Q50 78 82 66" stroke="#d9a53a" stroke-width="2.2" fill="none" opacity=".65" stroke-linecap="round"/>
    ${u(84,24,7,"#ffe9a6")}${u(16,38,5,"#ffffff")}
  `,spacehelmet:()=>`
    <circle cx="50" cy="45" r="33" fill="#c9efff" fill-opacity=".5" stroke="${i}" stroke-width="3.8"/>
    <path d="M26 36 C30 24 40 18 52 17" stroke="#ffffff" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M70 62 C74 56 76 50 76 44" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".6"/>
    <rect x="20" y="72" width="60" height="15" rx="7.5" fill="#cdd7ee" stroke="${i}" stroke-width="3.8"/>
    <circle cx="32" cy="79.5" r="3.2" fill="#ff6b6b"/><circle cx="41" cy="79.5" r="3.2" fill="#ffd76a"/><circle cx="50" cy="79.5" r="3.2" fill="#5ce6c0"/>
    <path d="M68 74 L74 64" stroke="${i}" stroke-width="3.4" stroke-linecap="round"/><circle cx="75" cy="62" r="4" fill="#ff6b6b" stroke="${i}" stroke-width="2.4"/>
    ${u(14,22,6,"#bfeaff")}${u(86,34,4,"#ffffff")}
  `,bamboosword:()=>`
    <path d="M24 80 L82 20" stroke="${i}" stroke-width="17" stroke-linecap="round"/>
    <path d="M24 80 L82 20" stroke="#7ecf6b" stroke-width="9.5" stroke-linecap="round"/>
    <path d="M24 80 L82 20" stroke="#b9f3a0" stroke-width="3" stroke-linecap="round" opacity=".8" transform="translate(-1.6 1.6)"/>
    <path d="M44 62 L52 70 M58 47 L66 55 M70 34 L78 42" stroke="#2f8b54" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M18 82 L30 70" stroke="${i}" stroke-width="12" stroke-linecap="round"/>
    <path d="M18 82 L30 70" stroke="#7a4a2e" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M29 73 L37 65" stroke="${i}" stroke-width="8" stroke-linecap="round"/>
    <path d="M29 73 L37 65" stroke="#ffd76a" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M16 82 C10 88 14 94 20 90" stroke="#e14b4b" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    ${u(82,62,6,"#ffe9a6")}${u(18,36,4.6,"#ffffff")}
  `,chefhat:()=>`
    <path d="M24 60 C10 58 8 42 22 36 C22 18 44 14 52 26 C62 8 88 16 84 36 C98 42 94 62 76 60 Z" fill="#fffaf2" stroke="${i}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M36 34 C38 26 44 22 50 24 M62 26 C68 20 76 24 76 32" stroke="#d9cbb8" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <rect x="25" y="58" width="50" height="22" rx="6" fill="#fffaf2" stroke="${i}" stroke-width="3.8"/>
    <path d="M36 66 L36 74 M46 66 L46 74 M56 66 L56 74 M66 66 L66 74" stroke="#d9cbb8" stroke-width="2.6" stroke-linecap="round"/>
    ${u(84,22,6,"#ffe9a6")}${u(14,70,4,"#ffffff")}
  `,angelswings:()=>`
    <ellipse cx="50" cy="16" rx="21" ry="6.5" fill="none" stroke="${i}" stroke-width="8"/>
    <ellipse cx="50" cy="16" rx="21" ry="6.5" fill="none" stroke="#ffd76a" stroke-width="4"/>
    <path d="M47 56 C31 34 12 32 8 44 C16 44 18 50 14 56 C24 56 26 62 24 68 C34 64 42 66 47 78 Z" fill="#f2faff" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M53 56 C69 34 88 32 92 44 C84 44 82 50 86 56 C76 56 74 62 76 68 C66 64 58 66 53 78 Z" fill="#f2faff" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M20 48 C26 48 32 52 36 58 M18 58 C24 58 28 62 30 66 M80 48 C74 48 68 52 64 58 M82 58 C76 58 72 62 70 66" stroke="#a8c9f5" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${u(50,60,7,"#ffe27a")}${u(12,78,4.6,"#ffe9a6")}${u(88,78,4.6,"#bfeaff")}
  `,witchhat:()=>`
    <ellipse cx="50" cy="74" rx="43" ry="13" fill="#5b3fa8" stroke="${i}" stroke-width="3.8"/>
    <path d="M22 72 C34 52 46 28 68 10 C64 28 68 52 82 72 Q52 82 22 72Z" fill="#6d4fc4" stroke="${i}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M23 64 Q52 74 81 64 L82 72 Q52 82 22 72Z" fill="#ffd76a" stroke="${i}" stroke-width="3"/>
    <circle cx="54" cy="70" r="6.5" fill="#6d4fc4" stroke="${i}" stroke-width="2.6"/>
    ${u(54,70,4,"#ffe27a")}
    <path d="M42 52 C46 42 52 32 58 24" stroke="#a48bf0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    ${u(84,30,7,"#ffe9a6")}${u(16,42,5,"#e9d5ff")}${u(74,46,3,"#ffffff")}
  `,catmask:()=>`
    <path d="M14 62 C20 28 80 28 86 62" stroke="${i}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M14 62 C20 28 80 28 86 62" stroke="#b7a4ff" stroke-width="8.5" fill="none" stroke-linecap="round"/>
    <polygon points="12,60 18,12 48,42" fill="#7fd8f2" stroke="${i}" stroke-width="3.8" stroke-linejoin="round"/>
    <polygon points="19,48 22,23 39,40" fill="#f4b8ff" opacity=".85"/>
    <polygon points="88,60 82,12 52,42" fill="#7fd8f2" stroke="${i}" stroke-width="3.8" stroke-linejoin="round"/>
    <polygon points="81,48 78,23 61,40" fill="#f4b8ff" opacity=".85"/>
    <polygon points="50,36 60,48 50,62 40,48" fill="#ffe27a" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 41 L54 48 L50 55 L46 48Z" fill="#fff7d6"/>
    <path d="M26 78 L14 76 M26 86 L16 90 M74 78 L86 76 M74 86 L84 90" stroke="${i}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    ${u(80,62,6,"#ffe9a6")}${u(20,66,4,"#ffffff")}
  `,redscarf:()=>`
    <path d="M12 34 C26 22 44 24 58 36 C72 48 84 44 92 30 L92 52 C82 66 66 68 52 56 C40 46 28 46 16 58 Z" fill="#e14b4b" stroke="${i}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M40 46 C44 64 38 80 26 90 L48 90 C58 80 60 64 54 48 Z" fill="#c23038" stroke="${i}" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="54" cy="44" r="8" fill="#ff6b6b" stroke="${i}" stroke-width="3.4"/>
    <path d="M22 36 C34 30 44 34 52 40" stroke="#ff9b9b" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>
    ${u(54,44,5.5,"#ffe27a")}
    ${u(84,64,6,"#ffe9a6")}${u(16,78,4.6,"#ffd0de")}${u(76,18,3.6,"#ffffff")}
  `};function U(e,o=72,t=""){const s=qo[e];return s?`<svg class="item-icon ${t}" width="${o}" height="${o}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s()}</svg>`:""}const he=[{name:"ธรรมดา",stars:1,color:"#2f8f6b",bg:"#e2f6ec",edge:"#8fd6b4"},{name:"หายากขึ้น",stars:2,color:"#2277c4",bg:"#e2f2ff",edge:"#7cc6f5"},{name:"หายาก",stars:3,color:"#7448d6",bg:"#efe6ff",edge:"#b899ff"},{name:"ตำนาน",stars:4,color:"#a8650a",bg:"#fff0cf",edge:"#ffc24d"}],de={garden:{name:"พืชสวน",plural:"พืชสวน",hint:"เมล็ดฐานจากตู้แคปซูลหรือพ่อค้าเร่"},hybrid:{name:"พืชผสม",plural:"พืชผสม",hint:"ผสมในเครื่อง ปลูกชิดกัน หรือใส่ของวิเศษ"},mascot:{name:"พืชสมมุติ",plural:"พืชสมมุติ",hint:"ใส่ไอเทมธีมตอนปลูก แล้วจะได้ตัวละครพืชขำ ๆ"}},O=[{id:"carrot",name:"แครอท",category:"garden",rarity:0,growSec:16,sell:14,yield:2,seedBack:.35,flavor:"หวานกรอบแบบไม่ต้องใส่เสียงเอฟเฟกต์"},{id:"tomato",name:"มะเขือเทศ",category:"garden",rarity:0,growSec:24,sell:22,yield:2,seedBack:.35,flavor:"ฉ่ำน้ำจนต้องเช็ดปากก่อนคุย"},{id:"mushroom",name:"เห็ดเรืองแสง",category:"garden",rarity:0,growSec:32,sell:32,yield:2,seedBack:.35,flavor:"เรืองแสงเบา ๆ พอให้อ่านหนังสือตอนดึกได้"},{id:"strawberry",name:"สตรอว์เบอร์รี",category:"garden",rarity:1,growSec:40,sell:36,yield:2,seedBack:.35,flavor:"หวานอมเปรี้ยว กินแล้วอยากกระโดดสองที"},{id:"sunflower",name:"ทานตะวัน",category:"garden",rarity:1,growSec:50,sell:46,yield:2,seedBack:.35,flavor:"หันตามแสงจันทร์แทนที่จะหันตามตะวัน"},{id:"pumpkin",name:"ฟักทอง",category:"garden",rarity:1,growSec:62,sell:60,yield:2,seedBack:.35,flavor:"กลมโต พร้อมกลายเป็นซุปหรือรถม้าก็ได้"},{id:"rubber",name:"ต้นยางยืดหยุ่น",category:"garden",rarity:2,growSec:76,sell:78,yield:2,seedBack:.35,flavor:"ยืดหยุ่นดีจนสงสัยว่าเป็นต้นไม้หรือลูกโป่ง"},{id:"crystal",name:"ต้นคริสตัล",category:"garden",rarity:2,growSec:90,sell:92,yield:2,seedBack:.35,flavor:"ผลึกใสกะพริบวิบวับ ชาวสวนชอบเอาไปตั้งโชว์"},{id:"glowcarrot",name:"แครอทเรืองแสง",category:"hybrid",rarity:2,growSec:58,sell:140,yield:1,seedBack:.25,flavor:"แครอทเรืองแสงนวล ปอกแล้วสว่างจนไม่ต้องเปิดไฟ",recipe:{method:"machine",a:"carrot",b:"mushroom"}},{id:"suntomato",name:"มะเขือตะวัน",category:"hybrid",rarity:2,growSec:68,sell:170,yield:1,seedBack:.25,flavor:"มะเขือเทศสีทองกลิ่นดอกไม้ รสหวานซ่อนเปรี้ยว",recipe:{method:"machine",a:"tomato",b:"sunflower"}},{id:"rubypumpkin",name:"ฟักทองทับทิม",category:"hybrid",rarity:3,growSec:82,sell:240,yield:1,seedBack:.25,flavor:"ผิวเป็นทับทิมแวววาว กรุบกรอบแม้จะเอาไปตุ๋นก็ตาม",recipe:{method:"machine",a:"pumpkin",b:"strawberry"}},{id:"sunstrawberry",name:"สตรอว์สุริยัน",category:"hybrid",rarity:2,growSec:60,sell:160,yield:1,seedBack:.25,flavor:"สตรอว์เบอร์รีกลีบสุริยัน หวานแสบตาเวลาโดนแสง",recipe:{method:"adjacent",a:"strawberry",b:"sunflower"}},{id:"crystalmushroom",name:"เห็ดคริสตัล",category:"hybrid",rarity:3,growSec:84,sell:250,yield:1,seedBack:.25,flavor:"เห็ดหัวผลึกเล่นแสง เอาไปผัดแล้วมีเสียงกรุ๊งกริ๊ง",recipe:{method:"adjacent",a:"mushroom",b:"crystal"}},{id:"cosmicpumpkin",name:"ฟักทองจักรวาล",category:"hybrid",rarity:3,growSec:78,sell:260,yield:1,seedBack:.25,flavor:"ฟักทองที่มีวงแหวนดาวล้อมรอบ หนักกว่าที่เห็นเยอะ",recipe:{method:"charm",a:"pumpkin",b:"stardust"}},{id:"mooncrystal",name:"คริสตัลจันทรา",category:"hybrid",rarity:3,growSec:92,sell:320,yield:1,seedBack:.25,flavor:"คริสตัลที่ดูดแสงจันทร์ไว้เต็มลูก เปล่งประกายตอนดึก",recipe:{method:"charm",a:"crystal",b:"moonlight"}},{id:"spacecarrot",name:"แครอทอวกาศ",category:"hybrid",rarity:3,growSec:66,sell:210,yield:1,seedBack:.25,flavor:"แครอทสีจักรวาล ใครกินแล้วอิ่มเหมือนได้เดินทางไกล",recipe:{method:"charm",a:"carrot",b:"meteor"}},{id:"luffy",name:"ต้นลูฟี่",category:"mascot",rarity:3,growSec:105,sell:520,yield:1,seedBack:0,flavor:"ยืดได้ไม่จำกัด แต่ไม่ยอมห่างหมวกฟาง",note:"ชื่อเล่นช่วงต้นแบบ — ถ้าเปิดเกมจริงจะใช้ชื่อออริจินัลว่า “หน่อหมวกฟาง”",recipe:{method:"theme",a:"rubber",b:"strawhat"}},{id:"spacepumpkin",name:"ฟักทองนักบินอวกาศ",category:"mascot",rarity:3,growSec:88,sell:300,yield:1,seedBack:0,flavor:"ก้าวเล็ก ๆ ของฟักทอง ก้าวใหญ่ ๆ ของสวน",recipe:{method:"theme",a:"pumpkin",b:"spacehelmet"}},{id:"swordtomato",name:"มะเขือนักดาบ",category:"mascot",rarity:2,growSec:80,sell:240,yield:1,seedBack:0,flavor:"ไม่ยอมให้ใครมาเก็บก่อนสุก",recipe:{method:"theme",a:"tomato",b:"bamboosword"}},{id:"chefmushroom",name:"เห็ดเชฟกระทะร้อน",category:"mascot",rarity:2,growSec:74,sell:220,yield:1,seedBack:0,flavor:"ตำรับลับ: เห็ดผัดแสงจันทร์",recipe:{method:"theme",a:"mushroom",b:"chefhat"}},{id:"angelstrawberry",name:"สตรอว์เทพธิดา",category:"mascot",rarity:2,growSec:82,sell:250,yield:1,seedBack:0,flavor:"หวานจนมีปีกบินไปหาเอง",recipe:{method:"theme",a:"strawberry",b:"angelswings"}},{id:"witchcarrot",name:"แครอทแม่มด",category:"mascot",rarity:2,growSec:70,sell:200,yield:1,seedBack:0,flavor:"ร่ายเวทเรียกความอร่อย",recipe:{method:"theme",a:"carrot",b:"witchhat"}},{id:"catcrystal",name:"คริสตัลหูแมว",category:"mascot",rarity:3,growSec:108,sell:500,yield:1,seedBack:0,flavor:"ติ๊ก ๆ แต่อย่าลองตบ",recipe:{method:"theme",a:"crystal",b:"catmask"}},{id:"heroflower",name:"ทานตะวันฮีโร่",category:"mascot",rarity:3,growSec:94,sell:360,yield:1,seedBack:0,flavor:"มีประโยชน์ทุกมื้อ แต่วันนี้ขอเป็นฮีโร่",recipe:{method:"theme",a:"sunflower",b:"redscarf"}}],g=Object.fromEntries(O.map(e=>[e.id,e])),Me={garden:O.filter(e=>e.category==="garden"),hybrid:O.filter(e=>e.category==="hybrid"),mascot:O.filter(e=>e.category==="mascot")},Ho=Me.garden,Ao=Ho.map(e=>e.id),me=[{id:"meteor",name:"เศษอุกกาบาต",kind:"charm",rarity:2,short:"ของวิเศษ",desc:"หินจากฟากฟ้าที่ยังอุ่น ๆ เอาไปใส่ตอนปลูกกับ “แครอท” แล้วจะได้แครอทอวกาศ"},{id:"stardust",name:"ฝุ่นดาว",kind:"charm",rarity:2,short:"ของวิเศษ",desc:"ผงวิบวับจากทางช้างเผือก เอาไปใส่ตอนปลูกกับ “ฟักทอง” แล้วจะได้ฟักทองจักรวาล"},{id:"moonlight",name:"ประกายจันทร์",kind:"charm",rarity:2,short:"ของวิเศษ",desc:"เศษแสงจันทร์เย็น ๆ เอาไปใส่ตอนปลูกกับ “ต้นคริสตัล” แล้วจะได้คริสตัลจันทรา"},{id:"witchhat",name:"หมวกแม่มด",kind:"theme",rarity:2,short:"ไอเทมธีม",desc:"หมวกยอดแหลมสำหรับแม่มดมือใหม่ ใส่คู่กับ “แครอท” แล้วจะได้แครอทแม่มด"},{id:"chefhat",name:"หมวกเชฟ",kind:"theme",rarity:2,short:"ไอเทมธีม",desc:"หมวกฟูฟ่องของเชฟผู้จริงจัง ใส่คู่กับ “เห็ดเรืองแสง” แล้วจะได้เห็ดเชฟกระทะร้อน"},{id:"angelswings",name:"ปีกนางฟ้า",kind:"theme",rarity:2,short:"ไอเทมธีม",desc:"ปีกขนนุ่มสีขาวบริสุทธิ์ ใส่คู่กับ “สตรอว์เบอร์รี” แล้วจะได้สตรอว์เทพธิดา"},{id:"bamboosword",name:"ดาบไม้ไผ่",kind:"theme",rarity:2,short:"ไอเทมธีม",desc:"ดาบไม้ไผ่ที่เบาจนแทบไม่รู้สึกว่าถือ ใส่คู่กับ “มะเขือเทศ” แล้วจะได้มะเขือนักดาบ"},{id:"spacehelmet",name:"หมวกนักบินอวกาศ",kind:"theme",rarity:2,short:"ไอเทมธีม",desc:"หมวกแก้วใสมีเสาอากาศจิ๋ว ใส่คู่กับ “ฟักทอง” แล้วจะได้ฟักทองนักบินอวกาศ"},{id:"redscarf",name:"ผ้าคลุมฮีโร่",kind:"theme",rarity:3,short:"ไอเทมธีม",desc:"ผ้าคลุมสีแดงที่ปลิวสวยแม้ไม่มีลม ใส่คู่กับ “ทานตะวัน” แล้วจะได้ทานตะวันฮีโร่"},{id:"catmask",name:"หูแมวคริสตัล",kind:"theme",rarity:3,short:"ไอเทมธีม",desc:"ที่คาดหูแมวแวววาวแบบผลึก ใส่คู่กับ “ต้นคริสตัล” แล้วจะได้คริสตัลหูแมว"},{id:"strawhat",name:"หมวกฟาง",kind:"theme",rarity:3,short:"ไอเทมธีม",desc:"หมวกฟางยอดนิยมของชาวสวนนักผจญภัย ใส่คู่กับ “ต้นยางยืดหยุ่น” แล้วจะได้ต้นลูฟี่"}],A=Object.fromEntries(me.map(e=>[e.id,e])),Oe=me.filter(e=>e.kind==="theme");me.filter(e=>e.kind==="charm");const Tt=O.filter(e=>e.recipe&&(e.recipe.method==="charm"||e.recipe.method==="theme")).map(e=>({seedId:e.recipe.a,itemId:e.recipe.b,resultId:e.id,method:e.recipe.method}));function Bo(e){return Tt.filter(o=>o.seedId===e)}const St=(e,o)=>[e,o].sort().join("|"),qt=O.filter(e=>e.recipe?.method==="machine").map(e=>({a:e.recipe.a,b:e.recipe.b,result:e.id})),Oo=O.filter(e=>e.recipe?.method==="adjacent").map(e=>({a:e.recipe.a,b:e.recipe.b,result:e.id})),Qo=Object.fromEntries(qt.map(e=>[St(e.a,e.b),e.result])),Ht=Object.fromEntries(Oo.map(e=>[St(e.a,e.b),e.result]));function Ro(e,o){return Tt.find(t=>t.seedId===e&&t.itemId===o)??null}const $t=[.5,.32,.14,.04],Ue=[[{kind:"seed",id:"carrot",qty:1,weight:40},{kind:"seed",id:"tomato",qty:1,weight:35},{kind:"seed",id:"mushroom",qty:1,weight:25}],[{kind:"seed",id:"strawberry",qty:1,weight:30},{kind:"seed",id:"sunflower",qty:1,weight:25},{kind:"seed",id:"pumpkin",qty:1,weight:20},{kind:"seed",id:"rubber",qty:1,weight:13},{kind:"seed",id:"crystal",qty:1,weight:12}],[{kind:"item",id:"witchhat",qty:1,weight:11},{kind:"item",id:"chefhat",qty:1,weight:11},{kind:"item",id:"angelswings",qty:1,weight:11},{kind:"item",id:"bamboosword",qty:1,weight:11},{kind:"item",id:"spacehelmet",qty:1,weight:11},{kind:"item",id:"stardust",qty:1,weight:8},{kind:"item",id:"moonlight",qty:1,weight:8},{kind:"item",id:"meteor",qty:1,weight:8},{kind:"seed",id:"glowcarrot",qty:1,weight:5},{kind:"seed",id:"suntomato",qty:1,weight:5},{kind:"seed",id:"rubypumpkin",qty:1,weight:4},{kind:"seed",id:"sunstrawberry",qty:1,weight:3},{kind:"seed",id:"crystalmushroom",qty:1,weight:4}],[{kind:"item",id:"strawhat",qty:1,weight:22},{kind:"item",id:"catmask",qty:1,weight:14},{kind:"item",id:"redscarf",qty:1,weight:14},{kind:"item",id:"stardust",qty:2,weight:8},{kind:"item",id:"moonlight",qty:2,weight:7},{kind:"item",id:"meteor",qty:2,weight:7},{kind:"seed",id:"cosmicpumpkin",qty:1,weight:10},{kind:"seed",id:"mooncrystal",qty:1,weight:9},{kind:"seed",id:"spacecarrot",qty:1,weight:9}]],z=50,oe=450,ee=10,Qe=300*1e3,Eo=[{id:"carrot",qty:3,price:24,stock:1},{id:"tomato",qty:3,price:40,stock:1},{id:"mushroom",qty:2,price:44,stock:1},{id:"strawberry",qty:2,price:64,stock:1},{id:"sunflower",qty:2,price:82,stock:1},{id:"pumpkin",qty:2,price:104,stock:1},{id:"rubber",qty:1,price:90,stock:1},{id:"crystal",qty:1,price:108,stock:1}],Go=[{id:"witchhat",price:120,stock:1},{id:"chefhat",price:130,stock:1},{id:"angelswings",price:150,stock:1},{id:"bamboosword",price:140,stock:1},{id:"spacehelmet",price:170,stock:1},{id:"redscarf",price:250,stock:1},{id:"catmask",price:290,stock:1},{id:"strawhat",price:280,stock:1}],Vo=[{id:"meteor",price:58,stock:2},{id:"stardust",price:64,stock:2},{id:"moonlight",price:72,stock:2}],Ke=[{id:"sprout",name:"ชุดชาวสวนน้อย",price:0,desc:"ชุดเริ่มต้นจากค่ายกลางคืน ใส่มาก็อบอุ่นเหมือนกลับบ้าน",main:"#3f9f78",dark:"#256a56",accent:"#ffe27a"},{id:"frog",name:"ชุดกบตาคม",price:180,desc:"ฮู้ดกบตาโตสำหรับคนชอบนั่งเงียบ ๆ ริมกองไฟ",main:"#58b85c",dark:"#2d7a45",accent:"#f6e27a"},{id:"fox",name:"ชุดจิ้งจอกจอมก้าว",price:260,desc:"หางฟู ๆ อบอุ่นเหมือนกองไฟ ใครเห็นก็อยากลูบ",main:"#e9783a",dark:"#a84a20",accent:"#fff0d2"},{id:"star",name:"ชุดดาวหลับปุ๋ย",price:320,desc:"ชุดนอนลายดาว ใส่แล้วง่วงทันทีแม้ยังไม่ได้รดน้ำ",main:"#4a4fae",dark:"#2c2f78",accent:"#ffe27a"}],F=Object.fromEntries(Ke.map(e=>[e.id,e])),re=[{name:"น้ำตาลเกาลัด",base:"#5b3a2e",dark:"#3b251f",light:"#8a5c47"},{name:"น้ำเงินราตรี",base:"#232a5c",dark:"#15193c",light:"#4a56a0"},{name:"ชมพูซากุระ",base:"#f08fb4",dark:"#c25f88",light:"#ffc0d7"},{name:"ทองแสงจันทร์",base:"#f2d48a",dark:"#c9a252",light:"#fff0be"}],ie=[{name:"ผิวขาวอมชมพู",base:"#ffe0c2",shade:"#f2b995",blush:"#ff8e88"},{name:"ผิวอุ่นแสงแดด",base:"#f6c9a0",shade:"#dfa27a",blush:"#ff8b7e"},{name:"ผิวสีน้ำผึ้ง",base:"#d9a06c",shade:"#b97d4e",blush:"#ff8a7a"},{name:"ผิวดาร์กละมุน",base:"#9a6a4a",shade:"#7a4e34",blush:"#f07a70"}],ae=[{name:"ส้มกองไฟ",base:"#ffb454",dark:"#e08a2e"},{name:"เขียวมิ้นต์",base:"#5cd6b4",dark:"#2a9e85"},{name:"ชมพูอมเบอร์รี",base:"#ff8fa8",dark:"#d45c7a"},{name:"ม่วงฝันดี",base:"#8f8cf5",dark:"#5a56c4"},{name:"ครีมนมสด",base:"#f5efe0",dark:"#cfc5ad"}],Ce=[{id:0,name:"บ๊อบนุ่ม"},{id:1,name:"หางม้าเปียก"}],_o=(e,o,t,s,r=5)=>{const a=[];for(let n=0;n<r*2;n++){const l=n%2===0?t:s,f=Math.PI/r*n-Math.PI/2;a.push(`${(e+Math.cos(f)*l).toFixed(1)},${(o+Math.sin(f)*l).toFixed(1)}`)}return a.join(" ")},mt={sprout:"#2f9b7a",frog:"#c9782c",fox:"#d99a25",star:"#6d63e8"},yt={sprout:"#fff0d2",frog:"#f8efb0",fox:"#fff4e0",star:"#3d4296"};function bt(e,o,t){return`<g>
    <ellipse cx="${e}" cy="${o}" rx="13.2" ry="15.2" fill="#1b2145"/>
    <ellipse cx="${e}" cy="${o+1}" rx="9.6" ry="11.8" fill="${t}"/>
    <ellipse cx="${e}" cy="${o+3.5}" rx="6.2" ry="7.4" fill="#13152e"/>
    <path d="M${e-6} ${o+6} Q${e} ${o+11.5} ${e+6} ${o+6}" stroke="${t}" stroke-width="2.4" fill="none" opacity=".75" stroke-linecap="round"/>
    <circle cx="${e-4.6}" cy="${o-5.6}" r="4.4" fill="#ffffff"/>
    <circle cx="${e+4.2}" cy="${o+2.8}" r="2" fill="#ffffff" opacity=".85"/>
    <path d="M${e-14} ${o-7} Q${e-9} ${o-17} ${e+1} ${o-16}" stroke="${i}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M${e-14} ${o-8} L${e-18.5} ${o-11.5}" stroke="${i}" stroke-width="3" stroke-linecap="round"/>
  </g>`}function Re(e,o=220,t="av",s=""){const r=F[e.outfit]??F.sprout,a=ie[e.skin]??ie[0],n=re[e.hair]??re[0],l=ae[e.shirt]??ae[0],f=mt[r.id]??mt.sprout,p=yt[r.id]??yt.sprout,k=e.themeItem,$=(ye,Jt,lt,Xt="#ffe27a",zt=i,eo=2.2)=>`<polygon points="${_o(ye,Jt,lt,lt*.46)}" fill="${Xt}" stroke="${zt}" stroke-width="${eo}" stroke-linejoin="round"/>`;let m="";e.hairstyle===1&&(m+=`<g>
      <ellipse cx="178" cy="118" rx="21" ry="38" fill="${n.base}" stroke="${i}" stroke-width="4.2" transform="rotate(20 178 118)"/>
      <path d="M176 96 C188 112 190 132 180 148" stroke="${n.light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7" transform="rotate(20 178 118)"/>
      <circle cx="164" cy="92" r="8" fill="${r.accent}" stroke="${i}" stroke-width="3.4"/>
    </g>`),r.id==="fox"&&(m+=`<g>
      <path d="M150 224 C186 232 206 202 200 172 C196 150 174 148 168 166 C182 168 184 190 166 204 C158 210 148 214 140 216Z" fill="${r.main}" stroke="${i}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M200 172 C196 150 174 148 168 166 C180 168 186 178 184 190 C192 186 198 180 200 172Z" fill="#fff4e0" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
    </g>`),k==="angelswings"&&(m+=`<g>
      <path d="M74 168 C40 138 8 138 4 160 C16 158 20 168 12 180 C28 178 32 190 26 202 C44 194 60 198 72 220 Z" fill="#f4fbff" stroke="${i}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M146 168 C180 138 212 138 216 160 C204 158 200 168 208 180 C192 178 188 190 194 202 C176 194 160 198 148 220 Z" fill="#f4fbff" stroke="${i}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M32 160 C44 160 56 168 64 180 M28 176 C40 176 48 184 52 194 M188 160 C176 160 164 168 156 180 M192 176 C180 176 172 184 168 194" stroke="#a8c9f5" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    </g>`),k==="redscarf"&&(m+=`<g>
      <path d="M76 158 C44 152 18 132 12 100 C30 112 50 118 68 114 C56 132 58 148 82 168 Z" fill="#c9313b" stroke="${i}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M22 110 C36 118 48 122 62 122" stroke="#ff8b8b" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".75"/>
    </g>`),k==="bamboosword"&&(m+=`<g>
      <path d="M186 244 L206 42" stroke="${i}" stroke-width="18" stroke-linecap="round"/>
      <path d="M186 244 L206 42" stroke="#7ecf6b" stroke-width="10.5" stroke-linecap="round"/>
      <path d="M188 240 L205 58" stroke="#c0f5a8" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <path d="M191 202 L204 206 M195 160 L208 164 M199 116 L212 120 M202 78 L214 82" stroke="#2f8b54" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M176 232 L196 240" stroke="${i}" stroke-width="9" stroke-linecap="round"/>
      <path d="M198 46 L212 38" stroke="#e14b4b" stroke-width="5" stroke-linecap="round"/>
      <path d="M178 244 C168 252 174 262 184 256" stroke="#e14b4b" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>`),k==="strawhat"&&(m+=u(26,84,5,"#ffe9a6",.9)+u(198,76,4,"#ffffff",.85));let w=`
    <ellipse cx="110" cy="250" rx="62" ry="11" fill="#0b0c26" opacity=".42"/>
    <!-- boots / feet -->
    <ellipse cx="86" cy="240" rx="19" ry="12" fill="${r.dark}" stroke="${i}" stroke-width="4"/>
    <ellipse cx="134" cy="240" rx="19" ry="12" fill="${r.dark}" stroke="${i}" stroke-width="4"/>
    <path d="M73 238 H95 M121 238 H143" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>
    <!-- body / onesie -->
    <path d="M62 236 C55 198 68 162 110 156 C152 162 165 198 158 236 C140 245 80 245 62 236Z" fill="${r.main}" stroke="${i}" stroke-width="4.4" stroke-linejoin="round"/>
    <path d="M138 164 C154 178 158 210 152 236 C142 241 132 242 124 243 C138 222 142 190 132 170Z" fill="${r.dark}" opacity=".55"/>
    <path d="M70 176 C64 190 62 206 64 220" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".28"/>
    <ellipse cx="110" cy="210" rx="27" ry="31" fill="${p}" opacity=".97"/>
  `;r.id==="sprout"?w+=`
      <circle cx="110" cy="190" r="11" fill="${l.base}" stroke="${i}" stroke-width="3.4"/>
      <path d="M110 198 C109 190 108 185 110 180" stroke="${i}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M110 187 C103 187 99 183 98 178 C105 177 109 181 110 186Z" fill="#6fd07c" stroke="${i}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M110 186 C117 185 121 181 122 175 C115 175 111 179 110 185Z" fill="#9de68f" stroke="${i}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M90 228 H130" stroke="${i}" stroke-width="2.8" stroke-linecap="round" opacity=".35"/>
    `:r.id==="frog"?w+=`
      <ellipse cx="110" cy="220" rx="17" ry="12" fill="#fff6cf" stroke="${i}" stroke-width="3" opacity=".9"/>
      <path d="M78 196 C84 204 96 208 110 208 C124 208 136 204 142 196" stroke="${i}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".65"/>
      <circle cx="88" cy="180" r="4" fill="#f6e27a" stroke="${i}" stroke-width="2.4"/><circle cx="132" cy="180" r="4" fill="#f6e27a" stroke="${i}" stroke-width="2.4"/>
      <path d="M96 232 C102 236 118 236 124 232" stroke="${i}" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".5"/>
    `:r.id==="fox"?w+=`
      <path d="M110 182 C102 188 100 200 108 208 C104 200 106 190 110 182Z" fill="#fff4e0" opacity=".9"/>
      <path d="M110 182 C118 188 120 200 112 208 C116 200 114 190 110 182Z" fill="#ffe3c4" opacity=".9"/>
      <circle cx="86" cy="190" r="4.5" fill="#ffb27a" stroke="${i}" stroke-width="2.4"/><circle cx="134" cy="190" r="4.5" fill="#ffb27a" stroke="${i}" stroke-width="2.4"/>
    `:w+=`
      ${$(88,190,7,"#ffe27a",i,2)}${$(132,196,6,"#ffe27a",i,2)}${$(110,222,8,"#ffe27a",i,2.2)}
      <circle cx="88" cy="222" r="3.4" fill="#ffe27a"/><circle cx="132" cy="218" r="3.4" fill="#ffe27a"/>
    `,w+=`
    <!-- arms -->
    <g transform="rotate(14 66 196)"><ellipse cx="66" cy="196" rx="14" ry="21" fill="${r.main}" stroke="${i}" stroke-width="4.2"/></g>
    <g transform="rotate(-14 154 196)"><ellipse cx="154" cy="196" rx="14" ry="21" fill="${r.main}" stroke="${i}" stroke-width="4.2"/></g>
    <circle cx="60" cy="216" r="10.5" fill="${a.base}" stroke="${i}" stroke-width="3.8"/>
    <circle cx="160" cy="216" r="10.5" fill="${a.base}" stroke="${i}" stroke-width="3.8"/>
  `;let C="";r.id==="frog"&&(C+=`
      <circle cx="74" cy="40" r="22" fill="${r.main}" stroke="${i}" stroke-width="4.4"/>
      <circle cx="146" cy="40" r="22" fill="${r.main}" stroke="${i}" stroke-width="4.4"/>
      <circle cx="74" cy="36" r="13" fill="#fffdf0" stroke="${i}" stroke-width="3.4"/>
      <circle cx="146" cy="36" r="13" fill="#fffdf0" stroke="${i}" stroke-width="3.4"/>
      <circle cx="76" cy="38" r="6.4" fill="${i}"/><circle cx="148" cy="38" r="6.4" fill="${i}"/>
      <circle cx="73.5" cy="35.5" r="2.4" fill="#fff"/><circle cx="145.5" cy="35.5" r="2.4" fill="#fff"/>
    `),r.id==="fox"&&(C+=`
      <polygon points="42,82 52,14 96,50" fill="${r.main}" stroke="${i}" stroke-width="4.4" stroke-linejoin="round"/>
      <polygon points="54,64 58,32 82,52" fill="#fff1dc"/>
      <polygon points="178,82 168,14 124,50" fill="${r.main}" stroke="${i}" stroke-width="4.4" stroke-linejoin="round"/>
      <polygon points="166,64 162,32 138,52" fill="#fff1dc"/>
    `);let B=`
    <ellipse cx="110" cy="104" rx="71" ry="65" fill="${r.main}" stroke="${i}" stroke-width="4.6"/>
    <path d="M150 44 C172 56 182 82 176 112 C172 88 160 66 140 52Z" fill="${r.dark}" opacity=".5"/>
    <path d="M52 86 C48 104 50 122 58 136" stroke="#ffffff" stroke-width="4.4" fill="none" stroke-linecap="round" opacity=".24"/>
    <ellipse cx="110" cy="108" rx="57" ry="52" fill="${r.dark}" stroke="${i}" stroke-width="3.4"/>
  `;r.id==="sprout"?B+=`
      <path d="M110 42 C109 30 108 22 110 14" stroke="${i}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M110 42 C109 30 108 22 110 14" stroke="#4fae72" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M110 25 C94 26 82 17 80 2 C96 0 108 10 110 24Z" fill="#6fd07c" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M110 19 C126 20 138 11 140 -4 C124 -6 112 4 110 18Z" fill="#9de68f" stroke="${i}" stroke-width="3.6" stroke-linejoin="round" transform="translate(0 5)"/>
      <path d="M90 12 C96 13 102 17 106 22" stroke="#d7ffd2" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
      <circle cx="88" cy="60" r="3" fill="${r.accent}" opacity=".9"/><circle cx="132" cy="60" r="3" fill="${r.accent}" opacity=".9"/>
    `:r.id==="frog"?B+=`
      <ellipse cx="66" cy="110" rx="7" ry="10" fill="#f6e27a" opacity=".8" transform="rotate(-18 66 110)"/>
      <ellipse cx="154" cy="110" rx="7" ry="10" fill="#f6e27a" opacity=".8" transform="rotate(18 154 110)"/>
      <path d="M86 52 Q110 42 134 52" stroke="${r.accent}" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".85"/>
    `:r.id==="fox"?B+=`
      <path d="M80 70 Q96 60 110 66 Q124 60 140 70 Q128 96 110 96 Q92 96 80 70Z" fill="#fff4e0" opacity=".22"/>
      <path d="M84 56 L92 68 L100 58 L110 70 L120 58 L128 68 L136 56" stroke="#fff1dc" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
      <circle cx="60" cy="126" r="4.5" fill="#ffb27a" opacity=".8"/><circle cx="160" cy="126" r="4.5" fill="#ffb27a" opacity=".8"/>
    `:B+=`
      <path d="M110 43 V22" stroke="${i}" stroke-width="5" stroke-linecap="round"/>
      <path d="M110 43 V22" stroke="${r.dark}" stroke-width="2.6" stroke-linecap="round"/>
      ${$(110,15,12,"#ffe27a",i,3)}
      ${$(60,80,5.5,r.accent,i,2)}${$(160,82,5.5,r.accent,i,2)}${$(68,134,4,r.accent,i,1.8)}
    `;let j=`
    <ellipse cx="110" cy="110" rx="51" ry="47" fill="${a.base}" stroke="${i}" stroke-width="4.2"/>
    <path d="M134 68 C150 78 160 96 158 116 C156 136 142 150 124 154 C144 140 150 112 142 90Z" fill="${a.shade}" opacity=".38"/>
    <!-- blush & freckles -->
    <ellipse cx="70" cy="132" rx="9" ry="5" fill="${a.blush}" opacity=".55"/>
    <ellipse cx="150" cy="132" rx="9" ry="5" fill="${a.blush}" opacity=".55"/>
    <circle cx="78" cy="127" r="1.3" fill="${a.shade}" opacity=".85"/><circle cx="84" cy="129" r="1.3" fill="${a.shade}" opacity=".85"/><circle cx="136" cy="129" r="1.3" fill="${a.shade}" opacity=".85"/><circle cx="142" cy="127" r="1.3" fill="${a.shade}" opacity=".85"/>
  `;r.id==="fox"&&(j+=`<path d="M80 68 L92 82 L102 70 L112 84 L122 70 L132 80 L140 68 Q112 52 80 68Z" fill="#fff4e0" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>`),j+=`
    <path d="M60 104 C58 74 80 56 110 56 C140 56 162 74 160 104 C154 90 146 84 138 84 C132 74 124 70 117 82 C110 72 100 72 94 84 C82 82 70 90 60 104Z" fill="${n.base}" stroke="${i}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M88 66 C98 62 112 62 122 66" stroke="${n.light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M60 98 C54 114 54 132 61 146 C66 132 68 116 68 102Z" fill="${n.base}" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M160 98 C166 114 166 132 159 146 C154 132 152 116 152 102Z" fill="${n.base}" stroke="${i}" stroke-width="3.6" stroke-linejoin="round"/>
    ${e.hairstyle===1?`<path d="M140 62 C148 66 154 74 158 84" stroke="${n.light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`:""}
  `,j+=`
    <g class="avatar-eyes">
      ${bt(86,116,f)}
      ${bt(134,116,f)}
    </g>
    <path d="M99 134 Q104.5 140.5 110 135 Q115.5 140.5 121 134" stroke="${i}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  `;let E="";switch(k){case"strawhat":E+=`
        <ellipse cx="110" cy="60" rx="88" ry="21" fill="#ffd76a" stroke="${i}" stroke-width="4.6"/>
        <path d="M22 62 Q110 80 198 62" stroke="#d9a53a" stroke-width="2.6" fill="none" opacity=".55" stroke-linecap="round"/>
        <path d="M64 60 C64 26 82 8 110 8 C138 8 156 26 156 60 Q110 72 64 60Z" fill="#ffd76a" stroke="${i}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M66 50 Q110 60 154 50 L154 60 Q110 72 66 60Z" fill="#e14b4b" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M82 40 C84 28 90 20 98 16 M96 44 C97 32 102 24 108 19 M112 44 C114 33 118 26 124 22" stroke="#d9a53a" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".68"/>
        ${u(30,46,5,"#ffe9a6")}${u(190,48,4,"#ffffff")}
      `;break;case"spacehelmet":E+=`
        <rect x="60" y="168" width="100" height="22" rx="11" fill="#cdd7ee" stroke="${i}" stroke-width="4.2"/>
        <circle cx="78" cy="179" r="3.6" fill="#ff6b6b"/><circle cx="90" cy="179" r="3.6" fill="#ffd76a"/><circle cx="102" cy="179" r="3.6" fill="#6be0c2"/>
        <circle cx="110" cy="102" r="83" fill="#bfe9ff" fill-opacity=".18" stroke="${i}" stroke-width="8"/>
        <circle cx="110" cy="102" r="80" fill="none" stroke="#dff6ff" stroke-width="4" opacity=".9"/>
        <path d="M48 88 C54 62 74 44 100 40" stroke="#ffffff" stroke-width="6.4" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M170 126 C168 138 162 148 154 156" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>
        <path d="M166 34 L178 18" stroke="${i}" stroke-width="4" stroke-linecap="round"/><circle cx="180" cy="14" r="6" fill="#ff6b6b" stroke="${i}" stroke-width="3"/>
        ${u(24,46,5,"#bfeaff")}${u(198,60,4,"#ffffff")}
      `;break;case"chefhat":E+=`
        <path d="M70 46 C46 44 42 18 70 18 C74 4 102 2 112 16 C128 4 154 10 150 28 C176 26 176 50 152 50 Z" fill="#fffaf2" stroke="${i}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M86 26 C90 20 98 18 104 22 M128 24 C134 20 142 24 142 32" stroke="#d9cbb8" stroke-width="3" fill="none" stroke-linecap="round"/>
        <rect x="72" y="44" width="76" height="26" rx="10" fill="#fffaf2" stroke="${i}" stroke-width="4.2"/>
        <path d="M88 52 V62 M102 52 V62 M118 52 V62 M132 52 V62" stroke="#d9cbb8" stroke-width="3" stroke-linecap="round"/>
        ${u(188,26,5,"#ffe9a6")}${u(32,58,4,"#ffffff")}
      `;break;case"witchhat":E+=`
        <ellipse cx="110" cy="58" rx="86" ry="20" fill="#5c3fb0" stroke="${i}" stroke-width="4.6"/>
        <path d="M56 56 C74 36 96 14 138 4 C126 22 140 42 164 56 Q110 70 56 56Z" fill="#6d4fc4" stroke="${i}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M58 50 Q110 60 162 50 L164 57 Q110 70 56 57Z" fill="#ffd76a" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
        ${$(110,57,9,"#ffe27a",i,2.6)}
        <path d="M86 46 C92 34 102 22 114 14" stroke="#a48bf0" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".7"/>
        ${u(190,24,6,"#ffe9a6")}${u(30,36,4.6,"#e9d5ff")}${u(174,50,3.2,"#ffffff")}
      `;break;case"catmask":E+=`
        <path d="M40 68 C48 26 172 26 180 68" stroke="${i}" stroke-width="18" fill="none" stroke-linecap="round"/>
        <path d="M40 68 C48 26 172 26 180 68" stroke="#b7a4ff" stroke-width="10.5" fill="none" stroke-linecap="round"/>
        <polygon points="38,64 46,12 88,44" fill="#7fd8f2" stroke="${i}" stroke-width="4.4" stroke-linejoin="round"/>
        <polygon points="49,52 53,28 74,45" fill="#f4b8ff" opacity=".85"/>
        <polygon points="182,64 174,12 132,44" fill="#7fd8f2" stroke="${i}" stroke-width="4.4" stroke-linejoin="round"/>
        <polygon points="171,52 167,28 146,45" fill="#f4b8ff" opacity=".85"/>
        <polygon points="110,38 121,51 110,66 99,51" fill="#ffe27a" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="110,44 114,51 110,59 106,51" fill="#fff7d6"/>
        <path d="M44 128 L24 124 M44 135 L24 136 M46 142 L28 147 M176 128 L196 124 M176 135 L196 136 M174 142 L192 147" stroke="${i}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
        ${u(196,44,5,"#ffe9a6")}${u(24,50,4,"#ffffff")}
      `;break;case"angelswings":E+=`
        <ellipse cx="110" cy="14" rx="42" ry="9" fill="none" stroke="${i}" stroke-width="14"/>
        <ellipse cx="110" cy="14" rx="42" ry="9" fill="none" stroke="#ffd76a" stroke-width="7"/>
        <path d="M80 12 C92 6 108 5 120 7" stroke="#fff3c9" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        ${u(200,34,5,"#fff3c9")}${u(20,44,4,"#bfeaff")}${u(188,196,3.6,"#ffe9a6")}
      `;break;case"redscarf":E+=`
        <path d="M60 158 C74 144 146 144 160 158 C166 170 154 182 140 174 C124 166 96 166 80 174 C66 182 54 170 60 158Z" fill="#e14b4b" stroke="${i}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M78 156 C92 150 128 150 142 156" stroke="#ff9b9b" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M140 172 C152 176 158 184 156 196 L132 196 C138 188 138 180 134 174Z" fill="#c9313b" stroke="${i}" stroke-width="4" stroke-linejoin="round"/>
        ${$(142,162,8,"#ffe27a",i,2.4)}
      `;break;case"bamboosword":E+=`
        <path d="M58 88 Q110 78 162 88" stroke="${i}" stroke-width="13" fill="none" stroke-linecap="round"/>
        <path d="M58 88 Q110 78 162 88" stroke="#e14b4b" stroke-width="7.5" fill="none" stroke-linecap="round"/>
        <path d="M154 88 L170 84 M156 86 L166 98" stroke="${i}" stroke-width="5" stroke-linecap="round"/>
        <path d="M154 88 L170 84 M156 86 L166 98" stroke="#e14b4b" stroke-width="2.8" stroke-linecap="round"/>
        ${u(200,62,5,"#ffe9a6")}${u(18,70,4,"#ffffff")}
      `;break}return`<svg class="avatar-svg ${s}" width="${o}" height="${Math.round(o*270/220)}" viewBox="0 0 220 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ตัวละครของฉัน">
    <defs>
      <radialGradient id="${t}-cheek" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    </defs>
    ${m}
    ${w}
    ${C}
    ${B}
    ${j}
    ${E}
  </svg>`}const Po=(e,o,t,s,r=5)=>{const a=[];for(let n=0;n<r*2;n++){const l=n%2===0?t:s,f=Math.PI/r*n-Math.PI/2;a.push(`${(e+Math.cos(f)*l).toFixed(2)},${(o+Math.sin(f)*l).toFixed(2)}`)}return a.join(" ")},wt={coin:`<circle cx="12" cy="12" r="9.4" fill="#ffcf4d" stroke="${i}" stroke-width="2.4"/><circle cx="12" cy="12" r="6.4" fill="#ffe28a"/><path d="M12 7.7 L13.4 10.6 L16.3 12 L13.4 13.4 L12 16.3 L10.6 13.4 L7.7 12 L10.6 10.6Z" fill="#c67a16"/>`,book:`<path d="M2.8 5.6 C6 4 9 4 12 6 C15 4 18 4 21.2 5.6 V18.4 C18 17 15 17 12 19 C9 17 6 17 2.8 18.4Z" fill="#a9dcff" stroke="${i}" stroke-width="2.3" stroke-linejoin="round"/><path d="M12 6 V19" stroke="${i}" stroke-width="2.1"/><path d="M8.2 8.4 C9.2 9 9.6 10 9.6 11 C8.2 11 7.4 10.2 7.4 9.2 C7.4 8.7 7.8 8.4 8.2 8.4Z" fill="#3b9a62" stroke="#1f5e3a" stroke-width="1.2"/><path d="M9.5 10.7 C10.8 10.7 11.8 10 12 9.1 C11 8.5 9.8 9.2 9.5 10.7Z" fill="#6fd07c" stroke="#1f5e3a" stroke-width="1.1"/>`,sprout:`<path d="M12 21 V11.5" stroke="#2d8a58" stroke-width="2.8" stroke-linecap="round"/><path d="M12 13 C6.5 13 3.5 9.5 3 5.5 C7.5 5 11.2 7.5 12 12Z" fill="#6fd07c" stroke="${i}" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 11.5 C17.5 11.5 20.5 8 21 4 C16.5 3.5 12.8 6 12 10.5Z" fill="#9de68f" stroke="${i}" stroke-width="2.2" stroke-linejoin="round"/>`,soundOn:`<path d="M3.5 9.5 H7.5 L12.5 5.5 V18.5 L7.5 14.5 H3.5Z" fill="currentColor" stroke="${i}" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 8.5 C17.5 10 17.5 14 15.5 15.5 M18.2 6 C21.5 9 21.5 15 18.2 18" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,soundOff:`<path d="M3.5 9.5 H7.5 L12.5 5.5 V18.5 L7.5 14.5 H3.5Z" fill="currentColor" stroke="${i}" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 9.5 L20.5 14.5 M20.5 9.5 L15.5 14.5" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>`,help:'<path d="M9 8.8 C9 6.5 10.4 5.2 12.2 5.2 C14.1 5.2 15.4 6.5 15.4 8.2 C15.4 10.8 12 11 12 13.6" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.6" fill="currentColor"/>',close:'<path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',hanger:'<path d="M12 7.5 C12 5.8 13.6 5 14.6 5.8 C15.6 6.6 15.4 8 14.2 8.7 L12 10 L3.5 15.6 C2.4 16.4 3 18 4.5 18 H19.5 C21 18 21.6 16.4 20.5 15.6 L12 10" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',bag:`<path d="M7.5 8.5 H16.5 L18.5 19.5 H5.5Z" fill="currentColor" stroke="${i}" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 8.5 C9 5.8 10.2 4.5 12 4.5 C13.8 4.5 15 5.8 15 8.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>`,drop:`<path d="M12 3 C12 3 5.2 10.8 5.2 15.4 A6.8 6.8 0 0 0 18.8 15.4 C18.8 10.8 12 3 12 3Z" fill="#7fd7ff" stroke="${i}" stroke-width="2.1" stroke-linejoin="round"/><path d="M8.8 14.8 C8.8 16.6 10 17.8 11.6 18" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/>`,basket:`<path d="M4.5 9.5 H19.5 L17.6 19.5 H6.4Z" fill="#ffc46b" stroke="${i}" stroke-width="2.1" stroke-linejoin="round"/><path d="M8.5 9.5 C8.5 5.8 10 4 12 4 C14 4 15.5 5.8 15.5 9.5" stroke="${i}" stroke-width="2.1" fill="none" stroke-linecap="round"/><path d="M8 12.5 L9 17.5 M12 12.5 V17.5 M16 12.5 L15 17.5" stroke="#b9792e" stroke-width="1.8" stroke-linecap="round"/>`,check:'<path d="M5 12.5 L10 17.5 L19.5 6.5" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',lock:`<rect x="5.5" y="10.5" width="13" height="10" rx="3" fill="currentColor" stroke="${i}" stroke-width="1.8"/><path d="M8.2 10.5 V8 C8.2 5.2 10 3.5 12 3.5 C14 3.5 15.8 5.2 15.8 8 V10.5" stroke="${i}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="12" cy="15" r="1.7" fill="${i}"/><path d="M12 15 V18" stroke="${i}" stroke-width="2" stroke-linecap="round"/>`,clock:'<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M12 7.2 V12 L15.6 14" stroke="currentColor" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',star:`<polygon points="${Po(12,12,9.4,4.5)}" fill="currentColor" stroke="${i}" stroke-width="1.7" stroke-linejoin="round"/>`,sparkle:'<path d="M12 2.8 Q13 10.5 21.2 12 Q13 13.5 12 21.2 Q11 13.5 2.8 12 Q11 10.5 12 2.8Z" fill="currentColor"/>',cart:`<path d="M3 5 H6 L8.5 15 H18.5 L21 8 H7" stroke="${i}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="19" r="2" fill="currentColor" stroke="${i}" stroke-width="1.5"/><circle cx="17" cy="19" r="2" fill="currentColor" stroke="${i}" stroke-width="1.5"/>`,capsule:`<g transform="rotate(-32 12 12)"><rect x="4" y="8.5" width="16" height="7" rx="3.5" fill="#ff8fa8" stroke="${i}" stroke-width="1.9"/><path d="M12 8.5 H16.5 A3.5 3.5 0 0 1 16.5 15.5 H12Z" fill="#fff3da" stroke="${i}" stroke-width="1.9"/><path d="M8 10.4 H11" stroke="#ffd0dc" stroke-width="1.6" stroke-linecap="round"/></g>`,mixer:`<path d="M5 10 C5 16 8 18.5 12 18.5 C16 18.5 19 16 19 10Z" fill="#b39bff" stroke="${i}" stroke-width="2.1" stroke-linejoin="round"/><rect x="3.5" y="7.5" width="17" height="4" rx="2" fill="#ffd76a" stroke="${i}" stroke-width="2"/><circle cx="10" cy="13.5" r="1.5" fill="#fff"/><circle cx="14.5" cy="12" r="1.1" fill="#fff"/>`,note:`<path d="M9.5 17.5 V6.5 L18 4.5 V15.5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="7" cy="17.8" rx="3" ry="2.3" fill="currentColor" stroke="${i}" stroke-width="1.5"/><ellipse cx="15.5" cy="15.8" rx="3" ry="2.3" fill="currentColor" stroke="${i}" stroke-width="1.5"/>`,refresh:'<path d="M19 8 C17.5 5 14.5 3.5 11.5 4 C7.5 4.6 4.5 8 4.3 12 M5 16 C6.5 19 9.5 20.5 12.5 20 C16.5 19.4 19.5 16 19.7 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M19.5 3.5 V8 H15 M4.5 20.5 V16 H9" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',arrowRight:'<path d="M4 12 H19 M13.5 6.5 L19.5 12 L13.5 17.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',arrowLeft:'<path d="M20 12 H5 M10.5 6.5 L4.5 12 L10.5 17.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',info:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="7.6" r="1.5" fill="currentColor"/><path d="M12 11 V16.8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',heart:`<path d="M12 20 C4.5 15 3 10.8 3 8.2 C3 5.4 5.2 3.6 7.6 3.6 C9.5 3.6 11 4.8 12 6.4 C13 4.8 14.5 3.6 16.4 3.6 C18.8 3.6 21 5.4 21 8.2 C21 10.8 19.5 15 12 20Z" fill="currentColor" stroke="${i}" stroke-width="1.7" stroke-linejoin="round"/>`,trash:'<path d="M5.5 7 H18.5 M9 7 V4.5 H15 V7 M7 7 L8 19.5 H16 L17 7" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'};function d(e,o=22,t=""){const s=wt[e]??wt.sparkle;return`<svg class="ui-icon ${t}" width="${o}" height="${o}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`}function K(e,o,t,s,r,a){return`<g transform="rotate(${s} ${e} ${o})">
    <circle cx="${e}" cy="${o}" r="${t}" fill="${r}" stroke="${i}" stroke-width="3"/>
    <path d="M${e-t} ${o} A${t} ${t} 0 0 0 ${e+t} ${o} Z" fill="${a}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="${e-t*.34}" cy="${o-t*.4}" r="${t*.2}" fill="#ffffff" opacity=".8"/>
  </g>`}function gt(e=200,o="cap"){const t=[K(78,74,16,-22,"#ff8fa8","#fff0cf"),K(115,58,15,24,"#6be0c2","#fff7d6"),K(130,90,16,12,"#ffd76a","#ff9a3d"),K(93,106,16,38,"#b39bff","#eadfff"),K(62,100,13,-34,"#ffa25c","#ffe6bf"),K(104,82,13,5,"#ff7a9e","#ffe27a"),K(146,68,11,30,"#6bb8f5","#e6f6ff")].join("");return`<svg class="sprite capsule-machine" width="${e}" height="${Math.round(e*1.15)}" viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="${o}-globe"><circle cx="100" cy="78" r="59"/></clipPath>
      <radialGradient id="${o}-glass" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".45" stop-color="#d6f3ff" stop-opacity=".5"/><stop offset="1" stop-color="#8fd5f5" stop-opacity=".35"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="219" rx="72" ry="8.5" fill="#0b0c26" opacity=".45"/>
    ${u(24,58,7,"#ffe9a6")}${u(182,92,6,"#ffffff")}${u(166,26,4.4,"#bfeaff")}${u(36,22,4,"#ffd0e0")}
    <rect x="40" y="207" width="120" height="14" rx="7" fill="#5b3fa8" stroke="${i}" stroke-width="4"/>
    <rect x="42" y="142" width="116" height="72" rx="22" fill="#ff7a9e" stroke="${i}" stroke-width="4.5"/>
    <path d="M54 152 H64 V200 H54 C50 188 50 164 54 152Z" fill="#ffa6c0" opacity=".8"/>
    <circle cx="64" cy="160" r="3" fill="#ffd6e1"/><circle cx="64" cy="192" r="3" fill="#ffd6e1"/>
    <rect x="76" y="156" width="68" height="44" rx="12" fill="#fff3da" stroke="${i}" stroke-width="3.4"/>
    <rect x="84" y="165" width="15" height="25" rx="5" fill="#3a2a5e" stroke="${i}" stroke-width="2.6"/>
    <circle cx="91.5" cy="171" r="4.2" fill="#ffd24d" stroke="${i}" stroke-width="2"/>
    <path d="M91.5 173.5 V183" stroke="#ffd24d" stroke-width="3" stroke-linecap="round"/>
    <circle cx="122" cy="178" r="12" fill="#ffd24d" stroke="${i}" stroke-width="3.4"/>
    <circle cx="122" cy="178" r="5.4" fill="#ff8f3d" stroke="${i}" stroke-width="2.2"/>
    <path d="M122 166.5 V170" stroke="${i}" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="74" y="188" width="52" height="18" rx="9" fill="#3a2a5e" stroke="${i}" stroke-width="3.4"/>
    <circle cx="100" cy="197" r="8.4" fill="#ffd76a" stroke="${i}" stroke-width="2.8"/>
    <path d="M92 197 A8 8 0 0 0 108 197 Z" fill="#ff9a3d" stroke="${i}" stroke-width="2.8"/>
    <circle cx="97" cy="193.5" r="1.8" fill="#ffffff" opacity=".8"/>
    <rect x="52" y="132" width="96" height="18" rx="9" fill="#ffd76a" stroke="${i}" stroke-width="4"/>
    <circle cx="66" cy="141" r="2.6" fill="#c98a2e"/><circle cx="100" cy="141" r="2.6" fill="#c98a2e"/><circle cx="134" cy="141" r="2.6" fill="#c98a2e"/>
    <circle cx="100" cy="78" r="62" fill="#c9ecff" fill-opacity=".55"/>
    <g clip-path="url(#${o}-globe)">${t}</g>
    <circle cx="100" cy="78" r="61" fill="url(#${o}-glass)"/>
    <circle cx="100" cy="78" r="61" fill="none" stroke="${i}" stroke-width="4.5"/>
    <path d="M56 66 C60 44 78 26 102 24" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M142 108 C138 118 132 126 124 132" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>
  </svg>`}function Do(e=220,o="mix"){return`<svg class="sprite mixer-machine" width="${e}" height="${Math.round(e*.86)}" viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="${o}-bowl"><path d="M48 96 C48 134 76 152 110 152 C144 152 172 134 172 96 Z"/></clipPath>
      <linearGradient id="${o}-liquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7b4ff"/><stop offset="1" stop-color="#6d51e8"/></linearGradient>
    </defs>
    <ellipse cx="110" cy="178" rx="74" ry="8" fill="#0b0c26" opacity=".42"/>
    ${u(22,64,6.5,"#ffe9a6")}${u(198,86,5,"#bfeaff")}${u(182,22,4,"#ffffff")}
    <g opacity=".9">
      <circle cx="60" cy="48" r="9" fill="#e8dcff"/><circle cx="72" cy="38" r="12" fill="#f3edff"/><circle cx="86" cy="48" r="8" fill="#e8dcff"/>
      <circle cx="146" cy="18" r="6" fill="#d9ffef"/><circle cx="156" cy="10" r="8" fill="#ecfff8"/>
    </g>
    <path d="M130 82 V54 C130 44 138 38 150 38 H164" stroke="${i}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M130 82 V54 C130 44 138 38 150 38 H164" stroke="#f0a35c" stroke-width="8.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M131 70 H131" stroke="#ffd6a6" stroke-width="3" stroke-linecap="round"/>
    <circle cx="180" cy="38" r="15" fill="#fff3da" stroke="${i}" stroke-width="3.8"/>
    <path d="M180 38 L188 30" stroke="#e14b4b" stroke-width="3" stroke-linecap="round"/>
    <circle cx="180" cy="38" r="3" fill="${i}"/>
    <path d="M88 82 V58 C88 50 82 46 72 46" stroke="${i}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M88 82 V58 C88 50 82 46 72 46" stroke="#7b6be0" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="44" y="138" width="132" height="34" rx="17" fill="#6d5bd0" stroke="${i}" stroke-width="4.4"/>
    <path d="M58 146 H132" stroke="#9a8bea" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <circle cx="58" cy="173" r="9" fill="#3a2a7a" stroke="${i}" stroke-width="3.6"/>
    <circle cx="162" cy="173" r="9" fill="#3a2a7a" stroke="${i}" stroke-width="3.6"/>
    <circle cx="152" cy="155" r="7.5" fill="#ffd76a" stroke="${i}" stroke-width="3"/>
    <path d="M152 155 L156 151.5" stroke="${i}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="74" cy="155" r="4" fill="#6be0c2" stroke="${i}" stroke-width="2"/>
    <circle cx="88" cy="155" r="4" fill="#ff8fa8" stroke="${i}" stroke-width="2"/>
    <circle cx="102" cy="155" r="4" fill="#ffd76a" stroke="${i}" stroke-width="2"/>
    <g clip-path="url(#${o}-bowl)">
      <rect x="40" y="90" width="140" height="70" fill="#e3d9ff"/>
      <path d="M42 108 C58 100 72 116 90 110 C108 104 122 116 140 110 C154 106 166 110 178 106 V160 H42Z" fill="url(#${o}-liquid)"/>
      <path d="M52 122 C64 116 74 126 88 122 C102 118 112 128 126 122 C140 117 150 125 168 120" stroke="#e3d9ff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".65"/>
      <circle cx="84" cy="136" r="6.5" fill="#d9ccff" opacity=".85"/><circle cx="92" cy="126" r="3.6" fill="#ffffff" opacity=".8"/>
      <circle cx="128" cy="134" r="8" fill="#a48bf0" opacity=".8"/><circle cx="136" cy="124" r="4" fill="#ffffff" opacity=".75"/>
      <circle cx="110" cy="142" r="4" fill="#6be0c2" opacity=".85"/>
      <path d="M68 142 C64 132 70 124 78 126 C80 134 76 141 68 142Z" fill="#8be08b" stroke="#2d7a4a" stroke-width="2"/>
      ${u(114,124,6,"#fff3b8")}
    </g>
    <path d="M48 96 C48 134 76 152 110 152 C144 152 172 134 172 96 Z" fill="none" stroke="${i}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M60 104 C62 122 72 134 86 142" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
    <circle cx="48" cy="116" r="15" fill="#ffd76a" stroke="${i}" stroke-width="3.8"/>
    <circle cx="48" cy="116" r="6.4" fill="#c98a2e" stroke="${i}" stroke-width="2.4"/>
    <rect x="38" y="80" width="144" height="20" rx="10" fill="#ffcf5c" stroke="${i}" stroke-width="4.5"/>
    <path d="M56 86 H164" stroke="#fff0b8" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
    <circle cx="54" cy="90" r="2.4" fill="#b9792e"/><circle cx="96" cy="90" r="2.4" fill="#b9792e"/><circle cx="138" cy="90" r="2.4" fill="#b9792e"/><circle cx="166" cy="90" r="2.4" fill="#b9792e"/>
  </svg>`}const Fo={capsule:`
    <ellipse cx="32" cy="56" rx="19" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <rect x="13" y="46" width="38" height="9" rx="4.5" fill="#5b3fa8" stroke="${i}" stroke-width="2.8"/>
    <rect x="16" y="32" width="32" height="18" rx="7" fill="#ff7a9e" stroke="${i}" stroke-width="2.8"/>
    <rect x="21" y="36" width="10" height="10" rx="3" fill="#fff3da" stroke="${i}" stroke-width="2"/>
    <circle cx="40" cy="41" r="4.4" fill="#ffd24d" stroke="${i}" stroke-width="2"/>
    <rect x="20" y="28" width="24" height="6" rx="3" fill="#ffd76a" stroke="${i}" stroke-width="2.4"/>
    <circle cx="32" cy="20" r="16" fill="#c9ecff" stroke="${i}" stroke-width="2.8"/>
    <circle cx="26" cy="22" r="5.6" fill="#ff8fa8" stroke="${i}" stroke-width="1.8"/><path d="M20.4 22 A5.6 5.6 0 0 0 31.6 22Z" fill="#fff0cf" stroke="${i}" stroke-width="1.8"/>
    <circle cx="38" cy="18" r="5.2" fill="#6be0c2" stroke="${i}" stroke-width="1.8"/><path d="M32.8 18 A5.2 5.2 0 0 0 43.2 18Z" fill="#fff7d6" stroke="${i}" stroke-width="1.8"/>
    <circle cx="33" cy="27" r="4.6" fill="#ffd76a" stroke="${i}" stroke-width="1.8"/>
    <path d="M22 13 C24 9 28 6.5 32 6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
  `,mixer:`
    <ellipse cx="32" cy="56" rx="18" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <path d="M14 36 V27 C14 23 18 21 22 21" stroke="${i}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 36 V27 C14 23 18 21 22 21" stroke="#7b6be0" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M44 35 C44 48 39 56 32 56 C25 56 20 48 20 35Z" fill="#b39bff" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M23 42 C26 46 30 48 33 48 C37 48 40 45 42 40 C39 44 36 45 32 45 C28 45 25 44 23 42Z" fill="#7a5cf0"/>
    <circle cx="27" cy="40" r="2.4" fill="#fff" opacity=".8"/><circle cx="36" cy="38" r="3" fill="#d9ccff" opacity=".8"/>
    <rect x="16" y="30" width="32" height="8" rx="4" fill="#ffcf5c" stroke="${i}" stroke-width="2.8"/>
    <circle cx="23" cy="34" r="1.3" fill="#b9792e"/><circle cx="32" cy="34" r="1.3" fill="#b9792e"/><circle cx="41" cy="34" r="1.3" fill="#b9792e"/>
    ${u(12,14,4,"#ffe9a6")}${u(52,20,3.2,"#bfeaff")}${u(44,10,2.4,"#ffffff")}
  `,merchant:`
    <ellipse cx="32" cy="56" rx="22" ry="3.8" fill="#0b0c26" opacity=".3"/>
    <path d="M14 26 H26 L30 42 H48 L51 29 H26" fill="none"/>
    <path d="M12 23 H50 V28 H12Z" fill="#fff3da" stroke="${i}" stroke-width="2.6"/>
    <path d="M13 23 L16 15 H30 L28 23Z" fill="#ff7a9e" stroke="${i}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M28 23 L30 15 H40 L40 23Z" fill="#fff3da" stroke="${i}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M40 23 L40 15 H48 L51 23Z" fill="#ffb454" stroke="${i}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M14 28 H50 L47 43 H17Z" fill="#ffd76a" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="23" cy="36" r="4" fill="#ff8f3d" stroke="${i}" stroke-width="2"/><circle cx="36" cy="36" r="4" fill="#6be0c2" stroke="${i}" stroke-width="2"/>
    <circle cx="22" cy="49" r="5.4" fill="#5b3fa8" stroke="${i}" stroke-width="2.8"/><circle cx="22" cy="49" r="1.8" fill="#ffd76a"/>
    <circle cx="43" cy="49" r="5.4" fill="#5b3fa8" stroke="${i}" stroke-width="2.8"/><circle cx="43" cy="49" r="1.8" fill="#ffd76a"/>
    <path d="M50 28 V34" stroke="${i}" stroke-width="2.4"/><circle cx="50" cy="37" r="3.6" fill="#ffe27a" stroke="${i}" stroke-width="2"/>
    ${u(10,38,3.4,"#ffe9a6")}
  `,sell:`
    <ellipse cx="32" cy="56" rx="18" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <circle cx="46" cy="46" r="7" fill="#ffd24d" stroke="${i}" stroke-width="2.6"/><circle cx="46" cy="46" r="3" fill="#ffe28a"/>
    <path d="M18 26 C18 19 24 15 32 15 C40 15 46 19 46 26 L48 49 C48 53 42 56 32 56 C22 56 16 53 16 49Z" fill="#ffcf5c" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M21 24 C24 21 28 20 32 20" stroke="#fff0b8" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M20 26 C25 29 26 32 24 36 M44 26 C39 29 38 32 40 36" stroke="#b9792e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M32 28 C36 32 38 36 38 40 C38 44 35 47 32 47 C29 47 26 44 26 40 C26 36 28 32 32 28Z" fill="#fff7d6" stroke="${i}" stroke-width="2.2"/>
    <path d="M32 33 V43 M29 36 H35" stroke="#c98a2e" stroke-width="2.2" stroke-linecap="round"/>
    ${u(12,18,4,"#ffe9a6")}${u(52,26,3,"#ffffff")}
  `,book:`
    <ellipse cx="32" cy="56" rx="20" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <path d="M10 20 C16 17 22 17 32 22 C42 17 48 17 54 20 V48 C48 45 42 45 32 50 C22 45 16 45 10 48Z" fill="#a9dcff" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M13 20 V46 M51 20 V46" stroke="#5a9fd6" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M32 22 V50" stroke="${i}" stroke-width="2.6"/>
    <path d="M32 36 V26" stroke="#2d8a58" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M32 30 C27 30 23 27 22 23 C27 22 31 25 32 29Z" fill="#6fd07c" stroke="${i}" stroke-width="2"/>
    <path d="M32 28 C37 28 41 25 42 21 C37 20 33 23 32 27Z" fill="#9de68f" stroke="${i}" stroke-width="2"/>
    <path d="M38 36 H47 M38 41 H45 M17 36 H26 M17 41 H24" stroke="#5a9fd6" stroke-width="2.2" stroke-linecap="round"/>
    ${u(48,12,4.4,"#ffe27a")}${u(14,12,3.2,"#ffffff")}
  `,music:`
    <path d="M24 46 V18 L46 12 V40" stroke="${i}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 46 V18 L46 12 V40" stroke="#ffd76a" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="19" cy="46" rx="8" ry="6" fill="#ff7a9e" stroke="${i}" stroke-width="2.8"/><ellipse cx="41" cy="40" rx="8" ry="6" fill="#ff7a9e" stroke="${i}" stroke-width="2.8"/>
    ${u(14,16,4.4,"#ffe9a6")}${u(52,28,3.4,"#bfeaff")}${u(14,32,2.6,"#ffffff")}
  `,bag:`
    <ellipse cx="32" cy="56" rx="18" ry="3.4" fill="#0b0c26" opacity=".28"/>
    <path d="M20 20 C20 12 24 8 32 8 C40 8 44 12 44 20" stroke="${i}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M16 24 C16 18 22 16 32 16 C42 16 48 18 48 24 L52 48 C52 53 42 57 32 57 C22 57 12 53 12 48Z" fill="#8f8cf5" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M20 24 C24 22 28 21 32 21" stroke="#c6c4ff" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M22 32 H42 V44 C42 48 38 50 32 50 C26 50 22 48 22 44Z" fill="#e6e3ff" stroke="${i}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="32" cy="40" r="4" fill="#ffd76a" stroke="${i}" stroke-width="2"/>
  `};function V(e,o=54){const t=Fo[e]??"";return`<svg class="dock-icon" width="${o}" height="${o}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${t}</svg>`}const v="#1a1c3a";function we(e){let o=e|0;return()=>{o=o+1831565813|0;let t=Math.imul(o^o>>>15,1|o);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ce(e,o,t,s,r=1){const a=t*.4;return`<g opacity="${r}">
    <rect x="${e-t*.035}" y="${o-t*.14}" width="${t*.07}" height="${t*.18}" fill="${s}"/>
    <polygon points="${e},${o-t} ${e+a*.48},${o-t*.62} ${e+a*.26},${o-t*.62} ${e+a*.7},${o-t*.3} ${e+a*.38},${o-t*.3} ${e+a},${o} ${e-a},${o} ${e-a*.38},${o-t*.3} ${e-a*.7},${o-t*.3} ${e-a*.26},${o-t*.62} ${e-a*.48},${o-t*.62}" fill="${s}"/>
  </g>`}function Y(e,o,t,s,r){return`<path d="M${e} ${o-t} Q${e+t*.18} ${o-t*.18} ${e+t} ${o} Q${e+t*.18} ${o+t*.18} ${e} ${o+t} Q${e-t*.18} ${o+t*.18} ${e-t} ${o} Q${e-t*.18} ${o-t*.18} ${e} ${o-t}Z" fill="${s}" opacity="${r}"/>`}function J(e,o,t,s=1){return`<g transform="translate(${e} ${o}) scale(${s})">
    <path d="M0 0 C-2 -8 -1 -14 1 -19" stroke="#3a8a66" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="-5" cy="-4" rx="5" ry="2.6" fill="#3f9a70" transform="rotate(-28 -5 -4)"/>
    ${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-5.6" rx="3" ry="4.8" fill="${t}" transform="rotate(${r} 0 -20)"/>`).join("")}
    <circle cx="0" cy="-20" r="3" fill="#ffe27a"/>
  </g>`}function No(e,o,t=1,s="#1d4a4a"){return`<path d="M${e} ${o} C${e-4*t} ${o-12*t} ${e-9*t} ${o-16*t} ${e-12*t} ${o-22*t} C${e-5*t} ${o-18*t} ${e-2*t} ${o-10*t} ${e} ${o} C${e+1*t} ${o-12*t} ${e+4*t} ${o-20*t} ${e+8*t} ${o-26*t} C${e+5*t} ${o-14*t} ${e+3*t} ${o-6*t} ${e} ${o} C${e+5*t} ${o-10*t} ${e+10*t} ${o-12*t} ${e+15*t} ${o-14*t} C${e+9*t} ${o-8*t} ${e+4*t} ${o-3*t} ${e} ${o}Z" fill="${s}" opacity=".9"/>`}function Wo(){return[[355,640],[470,590],[640,690],[905,620],[1015,700],[1120,590],[300,760],[840,720],[730,650],[1240,740]].map(([o,t],s)=>`<g class="ff-dot" style="animation-delay:${(-s*.7).toFixed(1)}s"><circle cx="${o}" cy="${t}" r="8" fill="#ffe27a" opacity=".16"/><circle cx="${o}" cy="${t}" r="2.6" fill="#fff3b0"/></g>`).join("")}const Uo=`
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#070b2a"/><stop offset=".32" stop-color="#141646"/>
      <stop offset=".58" stop-color="#2f2468"/><stop offset=".8" stop-color="#5b3a7a"/><stop offset="1" stop-color="#8f517e"/>
    </linearGradient>
    <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffe9a6" stop-opacity=".42"/><stop offset=".4" stop-color="#ffd88a" stop-opacity=".16"/><stop offset="1" stop-color="#ffd88a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="moonGrad" cx="38%" cy="34%" r="75%">
      <stop offset="0" stop-color="#fff8dd"/><stop offset=".55" stop-color="#ffe8a6"/><stop offset="1" stop-color="#f4c96f"/>
    </radialGradient>
    <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1b3a4a"/><stop offset=".35" stop-color="#132d3c"/><stop offset="1" stop-color="#091524"/>
    </linearGradient>
    <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffcf6b" stop-opacity=".55"/><stop offset=".55" stop-color="#ff9c4d" stop-opacity=".18"/><stop offset="1" stop-color="#ff9c4d" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tentInside" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe7a8"/><stop offset=".6" stop-color="#ffb45e"/><stop offset="1" stop-color="#c0643e"/>
    </linearGradient>
    <linearGradient id="auroraA" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5ce6c0" stop-opacity="0"/><stop offset=".3" stop-color="#5ce6c0" stop-opacity=".55"/><stop offset=".65" stop-color="#8f8cff" stop-opacity=".55"/><stop offset="1" stop-color="#ff8fd1" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="auroraB" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#b28dff" stop-opacity="0"/><stop offset=".45" stop-color="#b28dff" stop-opacity=".45"/><stop offset="1" stop-color="#6be0c2" stop-opacity="0"/>
    </linearGradient>
    <filter id="softBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26"/></filter>
    <filter id="tinyBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
    <radialGradient id="soilGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#5ce6c0" stop-opacity=".16"/><stop offset="1" stop-color="#5ce6c0" stop-opacity="0"/></radialGradient>
  </defs>

  <!-- sky -->
  <rect width="1440" height="900" fill="url(#sky)"/>

  <!-- aurora / milky way wisps -->
  <g filter="url(#softBlur)">
    <path d="M-80 250 C220 120 430 290 720 190 C980 100 1210 220 1520 120" stroke="url(#auroraA)" stroke-width="86" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M-60 380 C280 290 430 400 760 310 C1040 235 1240 320 1500 250" stroke="url(#auroraB)" stroke-width="58" fill="none" stroke-linecap="round" opacity=".42"/>
  </g>

  <!-- stars -->
  <g class="scene-stars">
    ${Array.from({length:130},(e,o)=>{const t=we(1337+o*17),s=Math.round(t()*1440),r=Math.round(t()*520),a=+(.7+t()*1.7).toFixed(2),n=["#ffffff","#fff3c9","#cfe8ff","#ffe3c2"],l=n[Math.floor(t()*n.length)],f=+(.35+t()*.6).toFixed(2),p=o%5===0?` class="tw" style="animation-delay:${(-t()*5).toFixed(1)}s"`:"";return`<circle cx="${s}" cy="${r}" r="${a}" fill="${l}" opacity="${f}"${p}/>`}).join("")}
    ${Y(180,96,8,"#fff3c9",.9)}${Y(420,168,6,"#cfe8ff",.8)}${Y(760,84,9,"#fff3c9",.85)}${Y(980,210,5,"#ffffff",.8)}${Y(1320,72,7,"#ffe3c2",.9)}${Y(590,260,4,"#ffffff",.7)}${Y(130,300,5,"#cfe8ff",.7)}
  </g>

  <!-- moon -->
  <g>
    <circle cx="1130" cy="168" r="220" fill="url(#moonHalo)"/>
    <circle cx="1130" cy="168" r="96" fill="#ffe9a6" opacity=".1"/>
    <circle cx="1130" cy="168" r="66" fill="url(#moonGrad)"/>
    <ellipse cx="1108" cy="146" rx="14" ry="10" fill="#edc57d" opacity=".55" transform="rotate(-24 1108 146)"/>
    <ellipse cx="1152" cy="182" rx="18" ry="12" fill="#edc57d" opacity=".45" transform="rotate(18 1152 182)"/>
    <ellipse cx="1116" cy="196" rx="9" ry="6" fill="#edc57d" opacity=".5"/>
    <circle cx="1152" cy="146" r="5" fill="#edc57d" opacity=".45"/>
    <path d="M1090 128 C1106 110 1138 104 1160 116" stroke="#fffbe9" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
  </g>

  <!-- clouds near moon & horizon -->
  <g filter="url(#softBlur)" opacity=".55">
    <ellipse cx="1010" cy="214" rx="150" ry="22" fill="#5b4699"/>
    <ellipse cx="1240" cy="242" rx="170" ry="20" fill="#6b4c9e"/>
    <ellipse cx="820" cy="330" rx="210" ry="26" fill="#4d3a91" opacity=".8"/>
    <ellipse cx="190" cy="360" rx="190" ry="24" fill="#4d3a91" opacity=".65"/>
  </g>

  <!-- far mountains -->
  <path d="M0 520 L90 462 L190 500 L300 424 L410 492 L520 448 L640 506 L760 430 L880 492 L990 452 L1110 504 L1230 438 L1340 492 L1440 456 L1440 640 L0 640 Z" fill="#2c2869" opacity=".85"/>
  <path d="M0 560 L120 500 L250 536 L380 470 L520 538 L660 486 L800 544 L950 494 L1100 544 L1260 486 L1440 532 L1440 660 L0 660 Z" fill="#242460"/>

  <!-- pine ridge (back) -->
  <g>
    ${Array.from({length:26},(e,o)=>{const t=we(555+o*31),s=Math.round(o*58+t()*26-10),r=o<4||o>21,a=r?88+t()*46:44+t()*34,n=r?610+t()*14:566+t()*16;return ce(s,n,a,o%2?"#182354":"#1c2a5c",.95)}).join("")}
  </g>

  <!-- big framing pines left / right -->
  ${ce(42,720,250,"#0c1740")}
  ${ce(112,700,190,"#0f1d4a",.95)}
  ${ce(1408,730,270,"#0b153c")}
  ${ce(1332,696,190,"#0f1d4a",.95)}

  <!-- ground / clearing -->
  <path d="M0 606 C210 566 430 598 710 582 C985 566 1210 596 1440 604 L1440 900 L0 900 Z" fill="url(#groundGrad)"/>
  <path d="M0 606 C210 566 430 598 710 582 C985 566 1210 596 1440 604" stroke="#2a5560" stroke-width="5" fill="none" opacity=".55"/>
  <!-- soft glow patches on meadow -->
  <ellipse cx="720" cy="760" rx="520" ry="160" fill="url(#soilGlow)"/>
  <path d="M470 900 C560 800 640 742 730 704 C790 680 840 664 900 664 C850 690 800 716 760 756 C690 820 660 868 640 900 Z" fill="#234455" opacity=".55"/>
  <path d="M520 900 C600 812 680 764 760 730" stroke="#3a6a6e" stroke-width="3" stroke-dasharray="3 16" fill="none" opacity=".5" stroke-linecap="round"/>

  <!-- little meadow grass and flowers -->
  ${Array.from({length:26},(e,o)=>{const t=we(900+o*13),s=Math.round(t()*1440),r=Math.round(640+t()*240);return No(s,r,.7+t()*.5,o%3===0?"#215453":"#1a4648")}).join("")}
  ${J(338,838,"#ff9ec2",1)}${J(386,862,"#ffe27a",.85)}${J(584,842,"#bfe6ff",.95)}${J(1046,850,"#ffb38a",1)}${J(1122,828,"#c8b6ff",.9)}${J(1254,846,"#ffe27a",.9)}${J(230,800,"#ffd0dc",.8)}

  <!-- mushrooms near left -->
  <g transform="translate(300 780)">
    <ellipse cx="0" cy="24" rx="34" ry="7" fill="#091524" opacity=".5"/>
    <rect x="-8" y="2" width="15" height="22" rx="6" fill="#f6ead8" stroke="${v}" stroke-width="2.6"/>
    <path d="M-26 6 C-26 -12 -14 -22 0 -22 C14 -22 26 -12 26 6 C18 12 8 13 0 13 C-8 13 -18 12 -26 6Z" fill="#ff8fa8" stroke="${v}" stroke-width="2.8"/>
    <ellipse cx="-9" cy="-8" rx="5" ry="3.4" fill="#fff3e6"/><ellipse cx="9" cy="-4" rx="4" ry="3" fill="#fff3e6"/>
    <g transform="translate(42 16) scale(.72)">
      <rect x="-8" y="2" width="15" height="22" rx="6" fill="#f6ead8" stroke="${v}" stroke-width="2.6"/>
      <path d="M-26 6 C-26 -12 -14 -22 0 -22 C14 -22 26 -12 26 6 C18 12 8 13 0 13 C-8 13 -18 12 -26 6Z" fill="#8f8cff" stroke="${v}" stroke-width="2.8"/>
      <ellipse cx="-8" cy="-7" rx="5" ry="3.4" fill="#f2efff"/>
    </g>
  </g>

  <!-- ======================= TENT (left bottom) ======================= -->
  <g transform="translate(402 628)">
    <ellipse cx="120" cy="170" rx="165" ry="34" fill="url(#warmGlow)"/>
    <ellipse cx="118" cy="176" rx="126" ry="16" fill="#071221" opacity=".55"/>
    <!-- back ropes -->
    <path d="M110 26 L-4 168 M128 26 L244 166" stroke="#e4c68f" stroke-width="2.4" opacity=".55"/>
    <!-- main canvas -->
    <path d="M118 10 L4 170 Q118 188 236 170 Z" fill="#ef8c6b" stroke="${v}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M118 10 L36 176 Q70 180 104 178 Z" fill="#ffb18b" opacity=".7"/>
    <path d="M118 10 L210 172 Q170 180 132 178 Z" fill="#c96750" opacity=".55"/>
    <!-- inner glowing opening -->
    <path d="M118 38 L82 174 Q118 180 154 174 Z" fill="url(#tentInside)"/>
    <path d="M118 38 L82 174 Q100 177 118 177 Z" fill="#ffe9b0" opacity=".6"/>
    <!-- flaps tied back -->
    <path d="M118 34 C96 76 82 128 70 174 L86 176 C94 128 104 76 118 34Z" fill="#ffd6a3" stroke="${v}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M118 34 C140 76 154 128 166 174 L150 176 C142 128 132 76 118 34Z" fill="#ffc485" stroke="${v}" stroke-width="3" stroke-linejoin="round"/>
    <!-- lantern inside -->
    <path d="M118 60 V84" stroke="${v}" stroke-width="2.4"/>
    <rect x="108" y="84" width="20" height="26" rx="7" fill="#ffe27a" stroke="${v}" stroke-width="2.8"/>
    <path d="M108 92 H128 M108 102 H128" stroke="#c98a2e" stroke-width="2"/>
    <circle cx="118" cy="98" r="22" fill="#ffe27a" opacity=".2"/>
    <!-- pole + pennant -->
    <path d="M118 10 V-30" stroke="${v}" stroke-width="4" stroke-linecap="round"/>
    <path d="M118 -30 L154 -20 L118 -10 Z" fill="#5ce6c0" stroke="${v}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="118" cy="10" r="5" fill="#ffd76a" stroke="${v}" stroke-width="2.6"/>
    <!-- string lights -->
    <path d="M8 158 Q64 122 118 120 Q174 122 232 158" stroke="${v}" stroke-width="2" fill="none" opacity=".7"/>
    ${[22,48,76,104,132,160,188,216].map((e,o)=>{const t=(e-8)/224,s=158-76*t*(1-t)+20,r=["#ffd76a","#ff8fa8","#6be0c2","#bfe6ff"][o%4];return`<g><circle cx="${e+4}" cy="${s}" r="9" fill="${r}" opacity=".22"/><circle cx="${e+4}" cy="${s}" r="4.2" fill="${r}" stroke="${v}" stroke-width="1.8"/></g>`}).join("")}
    <!-- little mat & crate -->
    <ellipse cx="118" cy="180" rx="66" ry="9" fill="#2b5860" opacity=".8"/>
    <rect x="212" y="146" width="46" height="32" rx="6" fill="#b9824f" stroke="${v}" stroke-width="3"/>
    <path d="M212 156 H258 M212 166 H258" stroke="#8a5a35" stroke-width="2.4"/>
    <circle cx="128" cy="145" r="15" fill="#ffb347" stroke="${v}" stroke-width="3"/><ellipse cx="140" cy="150" rx="17" ry="12" fill="#ff8f3d" stroke="${v}" stroke-width="3"/>
  </g>

  <!-- ======================= CAMPFIRE (center bottom) ======================= -->
  <g transform="translate(742 772)">
    <ellipse cx="0" cy="6" rx="140" ry="54" fill="url(#warmGlow)"/>
    <ellipse cx="0" cy="38" rx="76" ry="16" fill="#06101e" opacity=".6"/>
    <!-- stones -->
    ${[[-55,30,13],[-34,42,12],[-8,46,13],[20,45,12],[46,36,13],[62,24,10],[-68,16,10]].map(([e,o,t])=>`<ellipse cx="${e}" cy="${o}" rx="${t}" ry="${t*.72}" fill="#56637d" stroke="${v}" stroke-width="2.8"/><ellipse cx="${e-t*.25}" cy="${o-t*.22}" rx="${t*.42}" ry="${t*.22}" fill="#7c8ba5" opacity=".7"/>`).join("")}
    <!-- logs -->
    <g stroke="${v}" stroke-width="3.4" stroke-linecap="round">
      <path d="M-42 26 L34 44" stroke="${v}" stroke-width="19"/><path d="M-42 26 L34 44" stroke="#8a5a3c" stroke-width="12"/>
      <path d="M42 26 L-34 44" stroke="${v}" stroke-width="19"/><path d="M42 26 L-34 44" stroke="#6f4630" stroke-width="12"/>
      <path d="M-14 40 L16 18" stroke="${v}" stroke-width="17"/><path d="M-14 40 L16 18" stroke="#9a6842" stroke-width="10"/>
    </g>
    <!-- flames -->
    <g class="campfire-flame">
      <path d="M0 -48 C14 -30 28 -22 22 2 C18 18 8 24 0 24 C-10 24 -22 16 -24 -2 C-26 -18 -12 -26 0 -48Z" fill="#ff8f3d" stroke="${v}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M0 -26 C8 -14 14 -6 10 10 C8 18 2 22 -2 22 C-8 22 -14 16 -12 6 C-11 -6 -4 -12 0 -26Z" fill="#ffd24d" stroke="#d8791c" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-1 -2 C4 4 5 10 2 16 C0 19 -4 18 -6 13 C-8 8 -4 4 -1 -2Z" fill="#fff6c9"/>
    </g>
    <!-- sparks -->
    <g class="campfire-sparks">
      <circle cx="-18" cy="-58" r="3" fill="#ffe27a"/><circle cx="14" cy="-66" r="2.4" fill="#ffb454"/><circle cx="26" cy="-44" r="2" fill="#ffe27a"/>
    </g>
  </g>

  <!-- ======================= MERCHANT CART (right bottom) ======================= -->
  <g transform="translate(1002 646)">
    <ellipse cx="120" cy="140" rx="170" ry="38" fill="url(#warmGlow)"/>
    <ellipse cx="118" cy="158" rx="120" ry="15" fill="#06101e" opacity=".55"/>
    <!-- posts -->
    <path d="M26 96 V24 M210 96 V24" stroke="${v}" stroke-width="8" stroke-linecap="round"/>
    <path d="M26 96 V24 M210 96 V24" stroke="#b9824f" stroke-width="4" stroke-linecap="round"/>
    <!-- canopy stripes -->
    <path d="M8 30 Q118 -8 228 30 L212 56 Q118 22 24 56 Z" fill="#fff3da" stroke="${v}" stroke-width="3.8" stroke-linejoin="round"/>
    ${[0,1,2,3,4,5].map(e=>`<path d="M${22+e*35} ${28-e*4} L${2+e*38} ${30-e*4} L${20+e*38} ${56-e*4} L${38+e*33} ${52-e*4} Z" fill="${e%2===0?"#ff8fa8":"#ffd76a"}" opacity=".95"/>`).join("")}
    <path d="M8 30 Q118 -8 228 30" stroke="${v}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- scalloped edge -->
    ${Array.from({length:6},(e,o)=>`<circle cx="${30+o*35}" cy="${54-(o===0||o===5?8:o===1||o===4?4:0)}" r="10" fill="${o%2===0?"#ff8fa8":"#ffd76a"}" stroke="${v}" stroke-width="3"/>`).join("")}
    <!-- cart body -->
    <rect x="22" y="92" width="192" height="54" rx="14" fill="#c28c5a" stroke="${v}" stroke-width="4"/>
    <path d="M36 104 H200 M36 118 H200 M36 132 H200" stroke="#9a6b40" stroke-width="2.6" opacity=".8"/>
    <path d="M36 98 H200" stroke="#f0c58f" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>
    <!-- counter goods -->
    <circle cx="60" cy="86" r="14" fill="#ff9a4a" stroke="${v}" stroke-width="3"/><path d="M52 82 Q60 74 68 82" stroke="#5cb56b" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="94" cy="88" r="11" fill="#7fd8f2" stroke="${v}" stroke-width="3"/><circle cx="94" cy="88" r="5" fill="#c9b8ff"/>
    <rect x="118" y="76" width="34" height="24" rx="6" fill="#fff3da" stroke="${v}" stroke-width="3"/><path d="M126 82 H144 M126 90 H140" stroke="#c98a2e" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="176" cy="86" r="13" fill="#ffd76a" stroke="${v}" stroke-width="3"/><circle cx="176" cy="86" r="5" fill="#ff8f3d"/>
    <!-- wheels -->
    <circle cx="68" cy="148" r="24" fill="#6b4b8a" stroke="${v}" stroke-width="4"/><circle cx="68" cy="148" r="9" fill="#ffd76a" stroke="${v}" stroke-width="3"/>
    <path d="M68 126 V136 M68 160 V170 M46 148 H56 M80 148 H90" stroke="${v}" stroke-width="2.6"/>
    <circle cx="176" cy="148" r="24" fill="#6b4b8a" stroke="${v}" stroke-width="4"/><circle cx="176" cy="148" r="9" fill="#ffd76a" stroke="${v}" stroke-width="3"/>
    <path d="M176 126 V136 M176 160 V170 M154 148 H164 M188 148 H198" stroke="${v}" stroke-width="2.6"/>
    <!-- hanging lantern -->
    <path d="M20 56 V76" stroke="${v}" stroke-width="2.6"/>
    <rect x="8" y="76" width="24" height="30" rx="8" fill="#ffe27a" stroke="${v}" stroke-width="3"/>
    <path d="M8 86 H32 M8 96 H32" stroke="#c98a2e" stroke-width="2.2"/>
    <circle cx="20" cy="92" r="30" fill="#ffd76a" opacity=".2"/>
    <!-- crates & pumpkins under cart -->
    <rect x="234" y="116" width="42" height="34" rx="6" fill="#a8754a" stroke="${v}" stroke-width="3"/>
    <ellipse cx="252" cy="108" rx="18" ry="14" fill="#ff8f3d" stroke="${v}" stroke-width="3"/>
    <ellipse cx="268" cy="120" rx="13" ry="10" fill="#ffb347" stroke="${v}" stroke-width="3"/>
  </g>

  <!-- foreground foliage silhouette -->
  <path d="M0 900 V846 C28 850 46 830 60 806 C64 832 80 856 108 868 C130 850 156 848 176 860 C190 874 200 888 204 900 Z" fill="#081222" opacity=".92"/>
  <path d="M1440 900 V838 C1408 842 1386 818 1372 794 C1364 826 1344 852 1312 862 C1288 850 1262 850 1244 866 C1232 878 1224 890 1220 900 Z" fill="#081222" opacity=".92"/>

  <!-- static firefly glows -->
  <g class="scene-fireflies">${Wo()}</g>
</svg>
`;function Ko(){return`<div class="scene" aria-hidden="true">${Uo}
    <div class="fireflies-layer">
      ${Array.from({length:16},(e,o)=>{const t=we(4242+o*97),s=(8+t()*84).toFixed(1),r=(28+t()*62).toFixed(1),a=(6+t()*7).toFixed(1),n=(-t()*8).toFixed(1),l=Math.round((t()-.5)*90);return`<span class="firefly" style="left:${s}%;top:${r}%;--dur:${a}s;--delay:${n}s;--dx:${l}px"></span>`}).join("")}
    </div>
    <div class="scene-vignette"></div>
  </div>`}const At="grow-everything-save-v1",Ye=8,te=4,Yo=480*60*1e3,Jo=.15,ue=[{key:"planted",title:"ปลูกพืชแรก",desc:"คลิกแปลงว่างแล้วเลือกเมล็ด"},{key:"watered",title:"รดน้ำให้ชุ่ม",desc:"คลิกต้นไม้ที่อยากดื่มน้ำ"},{key:"harvested",title:"เก็บเกี่ยวผลผลิต",desc:"คลิกต้นไม้ที่สุกแล้ว"},{key:"sold",title:"ขายที่ร้านรับซื้อ",desc:"เปลี่ยนผลผลิตเป็นเหรียญ"},{key:"gacha",title:"สุ่มตู้แคปซูลเมล็ด",desc:"ลุ้นเมล็ดและไอเทมธีม"},{key:"collection",title:"เปิดสมุดสะสม",desc:"ดูความคืบหน้า 24 ชนิด"}],Je=e=>({cropId:null,grownMs:0,lastTick:e,waterCount:0,needsWater:!1});function Bt(e=Date.now()){return{version:1,coins:150,seeds:{carrot:2,tomato:2,mushroom:2,strawberry:1,sunflower:1,pumpkin:1,rubber:1},produce:{},items:{},discovered:[],plots:Array.from({length:Ye},()=>Je(e)),outfit:{outfit:"sprout",ownedOutfits:["sprout"],themeItem:null,unlockedThemes:[],skin:0,hair:0,hairstyle:0,shirt:0},gacha:{pity:0,pulls:0},merchantBought:{},guide:{planted:!1,watered:!1,harvested:!1,sold:!1,gacha:!1,collection:!1,hidden:!1},stats:{planted:0,watered:0,harvested:0,sold:0,coinsEarned:0,crafted:0},musicOn:!0,lastSeen:e}}const H=(e,o,t=0,s=Number.MAX_SAFE_INTEGER)=>{const r=Math.floor(Number(e));return Number.isFinite(r)?Math.min(s,Math.max(t,r)):o};function Ae(e,o,t=999999){const s={};if(!e||typeof e!="object")return s;for(const[r,a]of Object.entries(e)){if(!o.has(r))continue;const n=H(a,0,0,t);n>0&&(s[r]=n)}return s}function Xo(e,o=Date.now()){const t=Bt(o);if(!e||typeof e!="object")return t;const s=e;if(s.version!==1)return t;const r=new Set(Object.keys(g)),a=new Set(Object.keys(A));new Set(Ao),t.coins=H(s.coins,t.coins,0,9999999),t.seeds=Ae(s.seeds,r,9999),t.produce=Ae(s.produce,r,9999),t.items=Ae(s.items,a,9999),t.discovered=Array.isArray(s.discovered)?[...new Set(s.discovered.filter(C=>typeof C=="string"&&r.has(C)))]:[],Array.isArray(s.plots)&&(t.plots=Array.from({length:Ye},(C,B)=>{const j=s.plots[B];return!j||typeof j.cropId!="string"||!r.has(j.cropId)?Je(o):{cropId:j.cropId,grownMs:H(j.grownMs,0,0,864e5),lastTick:Number.isFinite(Number(j.lastTick))?Number(j.lastTick):o,waterCount:H(j.waterCount,0,0,2),needsWater:!!j.needsWater}}));const n=s.outfit&&typeof s.outfit=="object"?s.outfit:{},l=new Set(Ke.map(C=>C.id)),f=new Set(Oe.map(C=>C.id)),p=new Set(["sprout",...Array.isArray(n.ownedOutfits)?n.ownedOutfits.filter(C=>typeof C=="string"&&l.has(C)):[]]);t.outfit={outfit:typeof n.outfit=="string"&&p.has(n.outfit)?n.outfit:"sprout",ownedOutfits:[...p],themeItem:typeof n.themeItem=="string"&&f.has(n.themeItem)?n.themeItem:null,unlockedThemes:Array.isArray(n.unlockedThemes)?[...new Set(n.unlockedThemes.filter(C=>typeof C=="string"&&f.has(C)))]:[],skin:H(n.skin,0,0,ie.length-1),hair:H(n.hair,0,0,re.length-1),hairstyle:H(n.hairstyle,0,0,Ce.length-1),shirt:H(n.shirt,0,0,ae.length-1)},t.outfit.themeItem&&!t.outfit.unlockedThemes.includes(t.outfit.themeItem)&&(t.outfit.themeItem=null);const k=s.gacha&&typeof s.gacha=="object"?s.gacha:{};t.gacha={pity:H(k.pity,0,0,ee-1),pulls:H(k.pulls,0,0)};const $={};if(s.merchantBought&&typeof s.merchantBought=="object"){for(const[C,B]of Object.entries(s.merchantBought))if(/^\d+:[0-2]$/.test(C)){const j=H(B,0,0,99);j>0&&($[C]=j)}}t.merchantBought=$;const m=s.guide&&typeof s.guide=="object"?s.guide:{};t.guide={planted:!!m.planted,watered:!!m.watered,harvested:!!m.harvested,sold:!!m.sold,gacha:!!m.gacha,collection:!!m.collection,hidden:!!m.hidden};const w=s.stats&&typeof s.stats=="object"?s.stats:{};return t.stats={planted:H(w.planted,0),watered:H(w.watered,0),harvested:H(w.harvested,0),sold:H(w.sold,0),coinsEarned:H(w.coinsEarned,0),crafted:H(w.crafted,0)},t.musicOn=s.musicOn!==!1,t.lastSeen=Number.isFinite(Number(s.lastSeen))?Number(s.lastSeen):o,t}function zo(e=Date.now()){let o=null;try{const s=localStorage.getItem(At);s&&(o=JSON.parse(s))}catch{o=null}const t=Xo(o,e);return Ot(t,e),t}function T(e){try{localStorage.setItem(At,JSON.stringify(e))}catch{}}function Xe(e){return(g[e]?.growSec??1)*1e3}function je(e){return e.cropId?Math.max(0,Math.min(1,e.grownMs/Xe(e.cropId))):0}function Q(e){return e.cropId?e.grownMs>=Xe(e.cropId):!1}function Ee(e){if(!e.cropId)return 0;if(Q(e))return 3;const o=je(e);return Math.min(2,Math.floor(o*4))}function ne(e){return!!e.cropId&&e.needsWater&&!Q(e)}function Ot(e,o=Date.now()){const t=[];for(let s=0;s<e.plots.length;s++){const r=e.plots[s];if(!r.cropId){r.lastTick=o;continue}const a=g[r.cropId];if(!a){Object.assign(r,Je(o));continue}const n=a.growSec*1e3;if(!r.needsWater&&r.grownMs<n){const l=Math.max(0,Math.min(o-r.lastTick,Yo));r.grownMs+=l,r.waterCount===1&&r.grownMs>=n/2&&(r.grownMs=Math.min(r.grownMs,n/2),r.needsWater||(r.needsWater=!0,t.push(s))),r.grownMs>=n&&(r.grownMs=n)}r.lastTick=o}return e.lastSeen=o,{thirst:t}}function Qt(e,o,t=Date.now()){const s=e.plots[o];return!s||!s.cropId?{ok:!1,reason:"ช่องนี้ยังไม่มีต้นไม้"}:Q(s)?{ok:!1,reason:"ต้นนี้สุกแล้ว เก็บเกี่ยวได้เลย!"}:s.needsWater?(s.waterCount=Math.min(2,s.waterCount+1),s.needsWater=!1,s.lastTick=t,e.guide.watered=!0,e.stats.watered+=1,{ok:!0,waterCount:s.waterCount,cropId:s.cropId}):{ok:!1,reason:"ต้นนี้กำลังโตชุ่มฉ่ำ ไม่ต้องรดน้ำเพิ่ม"}}function es(e,o=Date.now()){let t=0;for(let s=0;s<e.plots.length;s++)ne(e.plots[s])&&Qt(e,s,o).ok&&(t+=1);return t}function ts(e,o,t,s=null,r=Date.now()){const a=e.plots[o];if(!a)return{ok:!1,reason:"ไม่พบแปลงนี้"};if(a.cropId)return{ok:!1,reason:"แปลงนี้มีต้นไม้อยู่แล้ว"};const n=g[t];if(!n||n.category==="mascot")return{ok:!1,reason:"เมล็ดนี้ปลูกตรง ๆ ไม่ได้"};if((e.seeds[t]??0)<1)return{ok:!1,reason:"ไม่มีเมล็ดนี้ในกระเป๋า"};let l=t,f=null;if(s){const p=Ro(t,s);if(!p)return{ok:!1,reason:"ของประกอบชิ้นนี้เข้ากับเมล็ดนี้ไม่ได้"};if((e.items[s]??0)<1)return{ok:!1,reason:"ของประกอบชิ้นนี้หมดแล้ว"};l=p.resultId,f=s}return e.seeds[t]-=1,e.seeds[t]<=0&&delete e.seeds[t],f&&(e.items[f]-=1,e.items[f]<=0&&delete e.items[f]),a.cropId=l,a.grownMs=0,a.lastTick=r,a.waterCount=0,a.needsWater=!0,e.stats.planted+=1,e.guide.planted=!0,{ok:!0,finalId:l,usedItem:f}}function Rt(e){const o=Math.floor(e/te),t=e%te,s=Math.ceil(Ye/te),r=[];return o>0&&r.push(e-te),o<s-1&&r.push(e+te),t>0&&r.push(e-1),t<te-1&&r.push(e+1),r}function ze(e,o){return[e,o].sort().join("|")}function os(e,o){const t=e.plots[o];if(!t?.cropId||!Q(t))return null;for(const s of Rt(o)){const r=e.plots[s];if(!r?.cropId||!Q(r))continue;const a=Ht[ze(t.cropId,r.cropId)];if(a)return a}return null}function Et(e){const o=new Map;return e.plots.forEach((t,s)=>{t.cropId&&Q(t)&&o.set(s,t.cropId)}),o}function Gt(e,o,t,s,r){const a=e.plots[o];if(!a?.cropId)return null;const n=g[a.cropId];if(!n||!r.has(o)||!Q(a))return null;const l=[];for(const $ of Rt(o)){const m=r.get($);if(!m)continue;const w=Ht[ze(n.id,m)];w&&s()<Jo&&!l.includes(w)&&l.push(w)}e.produce[n.id]=(e.produce[n.id]??0)+n.yield;let f=null;n.seedBack>0&&s()<n.seedBack&&(e.seeds[n.id]=(e.seeds[n.id]??0)+1,f=n.id);for(const $ of l)e.seeds[$]=(e.seeds[$]??0)+1;const p=!e.discovered.includes(n.id);let k=null;if(p&&(e.discovered.push(n.id),n.category==="mascot"&&n.recipe?.method==="theme")){const $=n.recipe.b;e.outfit.unlockedThemes.includes($)||(e.outfit.unlockedThemes.push($),k=$)}return a.cropId=null,a.grownMs=0,a.lastTick=t,a.waterCount=0,a.needsWater=!1,e.stats.harvested+=1,e.guide.harvested=!0,r.delete(o),{index:o,cropId:n.id,cropName:n.name,count:n.yield,seedRefund:f,mutations:l,firstDiscovery:p,unlockedTheme:k}}function ss(e,o,t=Date.now(),s=Math.random){const r=Et(e),a=Gt(e,o,t,s,r);return a?{outcomes:[a],discoveries:a.firstDiscovery?[a.cropId]:[]}:{outcomes:[],discoveries:[]}}function rs(e,o=Date.now(),t=Math.random){const s=Et(e),r=[];for(let a=0;a<e.plots.length;a++){if(!s.has(a))continue;const n=Gt(e,a,o,t,s);n&&r.push(n)}return{outcomes:r,discoveries:r.filter(a=>a.firstDiscovery).map(a=>a.cropId)}}function is(e){const o=[];return e.plots.forEach((t,s)=>{Q(t)&&o.push(s)}),o}function Vt(e){const o=[];return e.plots.forEach((t,s)=>{ne(t)&&o.push(s)}),o}function vt(e,o,t){const s=g[o];if(!s)return{ok:!1,reason:"ไม่พบผลผลิตนี้"};const r=e.produce[o]??0,a=Math.min(r,Math.max(0,Math.floor(t)));if(a<=0)return{ok:!1,reason:"ไม่มีผลผลิตนี้ให้ขาย"};const n=a*s.sell;return e.produce[o]=r-a,e.produce[o]<=0&&delete e.produce[o],e.coins+=n,e.stats.sold+=a,e.stats.coinsEarned+=n,e.guide.sold=!0,{ok:!0,total:n,sold:a}}function fe(e){let o=0,t=0;for(const[s,r]of Object.entries(e.produce))o+=r,t+=(g[s]?.sell??0)*r;return{count:o,value:t}}function as(e,o){const t=e.reduce((r,a)=>r+a.weight,0);let s=o()*t;for(const r of e)if(s-=r.weight,s<0)return r;return e[e.length-1]}function ns(e,o){const t=Ue[e].reduce((r,a)=>r+a.weight,0);return[.5,.32,.14,.04][e]*(o.weight/t)}function ls(e,o,t=Math.random){const s=o===1?z:oe;if(e.coins<s)return{ok:!1,reason:`เหรียญไม่พอ ต้องใช้ ${s} เหรียญ (มีอยู่ ${e.coins})`};e.coins-=s;const r=[];for(let a=0;a<o;a++){const n=e.gacha.pity>=ee-1;let l;if(n)l=t()<.22?3:2;else{const p=t();l=p<.5?0:p<.82?1:p<.96?2:3}const f=as(Ue[l],t);f.kind==="seed"?e.seeds[f.id]=(e.seeds[f.id]??0)+f.qty:e.items[f.id]=(e.items[f.id]??0)+f.qty,e.gacha.pity=l>=2?0:e.gacha.pity+1,e.gacha.pulls+=1,r.push({tier:l,kind:f.kind,id:f.id,qty:f.qty,guaranteed:n})}return e.guide.gacha=!0,{ok:!0,results:r,cost:s}}function cs(e){return ee-e.gacha.pity}function ds(e){let o=e|0;return()=>{o=o+1831565813|0;let t=Math.imul(o^o>>>15,1|o);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function _(e=Date.now()){return Math.floor(e/Qe)}function et(e=Date.now()){return Qe-e%Qe}function tt(e){const o=(a,n)=>a[Math.floor(ds(e*n+n*13+7)()*a.length)],t=o(Eo,7919),s=o(Go,104729),r=o(Vo,1299709);return[{slot:0,kind:"seed",id:t.id,qty:t.qty,price:t.price,stock:t.stock,rarity:g[t.id].rarity},{slot:1,kind:"item",id:s.id,qty:1,price:s.price,stock:s.stock,rarity:A[s.id].rarity},{slot:2,kind:"item",id:r.id,qty:1,price:r.price,stock:r.stock,rarity:A[r.id].rarity}]}function Ge(e,o){return`${e}:${o}`}function Ie(e,o,t){const s=e.merchantBought[Ge(o,t.slot)]??0;return Math.max(0,t.stock-s)}function fs(e,o,t,s=Date.now()){if(o!==_(s))return{ok:!1,reason:"พ่อค้าเปลี่ยนของรอบใหม่แล้ว ลองเลือกใหม่อีกครั้ง"};const r=tt(o).find(n=>n.slot===t);if(!r)return{ok:!1,reason:"ไม่พบสินค้านี้"};if(Ie(e,o,r)<=0)return{ok:!1,reason:"ของชิ้นนี้หมดแล้ว รอรอบถัดไปนะ"};if(e.coins<r.price)return{ok:!1,reason:`เหรียญไม่พอ ต้องใช้ ${r.price} เหรียญ`};e.coins-=r.price,r.kind==="seed"?e.seeds[r.id]=(e.seeds[r.id]??0)+r.qty:e.items[r.id]=(e.items[r.id]??0)+r.qty,e.merchantBought[Ge(o,t)]=(e.merchantBought[Ge(o,t)]??0)+1;for(const n of Object.keys(e.merchantBought))n.startsWith(`${o}:`)||delete e.merchantBought[n];return{ok:!0,offer:r}}function ps(e,o,t){if(!o||!t)return{ok:!1,reason:"เลือกเมล็ดให้ครบทั้ง 2 ช่องก่อนนะ"};if(!g[o]||!g[t])return{ok:!1,reason:"ไม่พบเมล็ดนี้"};const s=e.seeds[o]??0,r=e.seeds[t]??0;if(o===t?s<2:s<1||r<1)return{ok:!1,reason:"เมล็ดในกระเป๋าไม่พอสำหรับคู่นี้"};const a=Qo[ze(o,t)];return a?(e.seeds[o]-=1,e.seeds[o]<=0&&delete e.seeds[o],e.seeds[t]-=1,e.seeds[t]<=0&&delete e.seeds[t],e.seeds[a]=(e.seeds[a]??0)+1,e.stats.crafted+=1,{ok:!0,resultId:a}):{ok:!1,reason:"สองอย่างนี้ยังผสมกันไม่ออก ลองคู่อื่นดูนะ (ไม่เสียเมล็ด)"}}function hs(e,o){const t=F[o];return t?e.outfit.ownedOutfits.includes(o)?{ok:!1,reason:"มีชุดนี้อยู่แล้ว"}:e.coins<t.price?{ok:!1,reason:`เหรียญไม่พอ ต้องใช้ ${t.price} เหรียญ`}:(e.coins-=t.price,e.outfit.ownedOutfits.push(o),e.outfit.outfit=o,{ok:!0}):{ok:!1,reason:"ไม่พบชุดนี้"}}function us(e,o){return e.outfit.ownedOutfits.includes(o)?(e.outfit.outfit=o,{ok:!0}):{ok:!1,reason:"ยังไม่ได้ซื้อชุดนี้"}}function Mt(e,o){return o===null?(e.outfit.themeItem=null,{ok:!0}):e.outfit.unlockedThemes.includes(o)?(e.outfit.themeItem=o,{ok:!0}):{ok:!1,reason:"ยังไม่ได้ปลดล็อกไอเทมชิ้นนี้"}}function ks(e,o,t){const s={skin:ie.length,hair:re.length,hairstyle:Ce.length,shirt:ae.length};e.outfit[o]=Math.max(0,Math.min(s[o]-1,Math.floor(t)))}function _t(e){return{done:ue.filter(t=>e.guide[t.key]).length,total:ue.length}}function $s(e){for(const o of Object.values(g))if(o.category==="mascot"&&o.recipe?.method==="theme"&&o.recipe.b===e)return o.id;return null}function ms(e){for(const o of Object.values(g)){if(o.recipe?.method==="charm"&&o.recipe.b===e)return`ใส่กับ ${g[o.recipe.a].name} → ${o.name}`;if(o.recipe?.method==="theme"&&o.recipe.b===e)return`ใส่กับ ${g[o.recipe.a].name} → ${o.name}`}return null}new Set(me.map(e=>e.id));const D=e=>440*Math.pow(2,(e-69)/12),ys=[{bass:41,notes:[53,57,60,64]},{bass:40,notes:[52,55,59,62]},{bass:38,notes:[50,53,57,60]},{bass:36,notes:[48,52,55,59]}],Ct=[[0,1,2,3,2,1,2,3],[0,2,1,3,2,3,1,2],[0,1,3,2,3,1,2,1],[0,2,3,1,2,0,3,2]],bs=[[],[76,74,71],[],[72,74,76,79]];class ws{constructor(){P(this,"ctx",null);P(this,"musicGain",null);P(this,"sfxGain",null);P(this,"timer",null);P(this,"nextBarTime",0);P(this,"barIndex",0);P(this,"noiseBuffer",null);P(this,"musicOn",!0)}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const o=window.AudioContext??window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t;const s=t.createGain();s.gain.value=.9,s.connect(t.destination);const r=t.createGain();r.gain.value=this.musicOn?.62:0,r.connect(s),this.musicGain=r;const a=t.createGain();a.gain.value=.8,a.connect(s),this.sfxGain=a;const n=Math.floor(t.sampleRate*.35),l=t.createBuffer(1,n,t.sampleRate),f=l.getChannelData(0);for(let p=0;p<n;p++)f[p]=Math.random()*2-1;this.noiseBuffer=l,this.nextBarTime=t.currentTime+.15,this.musicOn&&this.startMusic()}catch{}}setMusic(o){this.musicOn=o;const t=this.ctx;if(!t||!this.musicGain)return;const s=t.currentTime;this.musicGain.gain.cancelScheduledValues(s),this.musicGain.gain.setTargetAtTime(o?.62:0,s,.15),o?this.startMusic():this.stopMusic()}startMusic(){!this.ctx||this.timer!==null||(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.nextBarTime=Math.max(this.nextBarTime,this.ctx.currentTime+.12),this.timer=window.setInterval(()=>this.schedule(),240),this.schedule())}stopMusic(){this.timer!==null&&(window.clearInterval(this.timer),this.timer=null)}schedule(){const o=this.ctx;if(!o||!this.musicGain)return;this.nextBarTime<o.currentTime-1&&(this.nextBarTime=o.currentTime+.12);const t=60/74,s=t*4;let r=0;for(;this.nextBarTime<o.currentTime+1&&r++<6;)this.scheduleBar(this.nextBarTime,this.barIndex,t),this.nextBarTime+=s,this.barIndex+=1}tone(o){const t=this.ctx,s=o.destination??this.musicGain;if(!t||!s)return;const r=t.createOscillator(),a=t.createGain();r.type=o.type,r.frequency.setValueAtTime(o.freq,o.start),o.detune&&r.detune.setValueAtTime(o.detune,o.start);const n=o.attack??.02,l=o.release??.25,f=Math.max(2e-4,o.gain);a.gain.setValueAtTime(1e-4,o.start),a.gain.linearRampToValueAtTime(f,o.start+n),a.gain.setValueAtTime(f,Math.max(o.start+n,o.start+o.dur-l)),a.gain.exponentialRampToValueAtTime(1e-4,o.start+o.dur),r.connect(a),a.connect(s),r.start(o.start),r.stop(o.start+o.dur+.05)}scheduleBar(o,t,s){const r=ys[t%4],a=s*4,n=this.musicGain;r.notes.forEach((p,k)=>{this.tone({freq:D(p),type:"sine",start:o,dur:a+1.1,gain:.055,attack:.7,release:1.1,destination:n}),k===0&&this.tone({freq:D(p+12),type:"triangle",start:o+.05,dur:a+.9,gain:.014,attack:.9,release:1,destination:n,detune:4}),k===2&&this.tone({freq:D(p),type:"sine",start:o,dur:a+1,gain:.025,attack:.9,release:1,destination:n,detune:-5})}),[0,2].forEach((p,k)=>{this.tone({freq:D(r.bass+(k===1?7:0)),type:"sine",start:o+p*s,dur:s*1.5,gain:.17,attack:.02,release:.35,destination:n}),this.tone({freq:D(r.bass+12+(k===1?7:0)),type:"triangle",start:o+p*s,dur:s*.7,gain:.025,attack:.01,release:.3,destination:n})});const l=Ct[(t+Math.floor(t/4))%Ct.length];for(let p=0;p<8;p++){const k=p%2===1?.035:0,$=r.notes[l[p]],m=p===0?.06:p%2===0?.048:.034;this.tone({freq:D($+12),type:"triangle",start:o+p*s*.5+k,dur:.65,gain:m,attack:.008,release:.55,destination:n}),p%4===2&&this.tone({freq:D($+24),type:"sine",start:o+p*s*.5+k,dur:.45,gain:.018,attack:.005,release:.4,destination:n})}if(bs[t%4].forEach((p,k)=>{this.tone({freq:D(p),type:"sine",start:o+(1+k*.75)*s,dur:1.4,gain:.042,attack:.01,release:1.1,destination:n}),this.tone({freq:D(p+12),type:"sine",start:o+(1+k*.75)*s,dur:.8,gain:.01,attack:.005,release:.7,destination:n})}),this.noiseBuffer){const p=this.ctx;for(let k=0;k<8;k++){if(k%2===0&&k!==0)continue;const $=p.createBufferSource();$.buffer=this.noiseBuffer;const m=p.createBiquadFilter();m.type="bandpass",m.frequency.value=5200+k%3*600,m.Q.value=.9;const w=p.createGain(),C=o+k*s*.5+.01,B=k===0?.018:.012;w.gain.setValueAtTime(1e-4,C),w.gain.linearRampToValueAtTime(B,C+.01),w.gain.exponentialRampToValueAtTime(1e-4,C+.1),$.connect(m),m.connect(w),w.connect(n),$.start(C),$.stop(C+.14)}}}sfx(o){const t=this.ctx,s=this.sfxGain;if(!t||!s)return;const r=t.currentTime+.01,a=(n,l,f,p=.15,k="sine")=>{this.tone({freq:n,type:k,start:r+l,dur:f,gain:p,attack:.008,release:Math.min(.2,f*.6),destination:s})};switch(o){case"click":a(620,0,.07,.07),a(840,.025,.08,.05);break;case"open":a(520,0,.1,.08,"triangle"),a(780,.05,.12,.07,"triangle");break;case"close":a(660,0,.08,.06),a(440,.04,.1,.05);break;case"plant":a(392,0,.12,.11,"triangle"),a(523,.07,.14,.1,"triangle"),a(659,.14,.18,.09,"triangle");break;case"water":{if(a(880,0,.1,.08),a(660,.05,.12,.09),a(1180,.11,.14,.06),this.noiseBuffer){const n=t.createBufferSource();n.buffer=this.noiseBuffer;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=1700,l.Q.value=1.4;const f=t.createGain();f.gain.setValueAtTime(.09,r),f.gain.exponentialRampToValueAtTime(1e-4,r+.22),n.connect(l),l.connect(f),f.connect(s),n.start(r),n.stop(r+.25)}break}case"harvest":a(784,0,.14,.11,"triangle"),a(988,.07,.14,.11,"triangle"),a(1319,.14,.24,.1,"triangle");break;case"coin":a(1319,0,.16,.1),a(1760,.07,.28,.1),a(2093,.13,.3,.05);break;case"buy":a(988,0,.12,.09,"triangle"),a(1319,.06,.2,.09,"triangle"),a(1568,.13,.24,.07,"triangle");break;case"craft":a(523,0,.14,.09,"triangle"),a(659,.08,.14,.09,"triangle"),a(784,.16,.14,.09,"triangle"),a(1047,.24,.3,.1,"triangle");break;case"gacha":[523,659,784,1047,1319].forEach((n,l)=>a(n,l*.06,.3,.08,"triangle")),a(1568,.34,.5,.07);break;case"legend":[523,659,784,1047,1319,1568,2093].forEach((n,l)=>a(n,l*.075,.5,.09,"triangle"));break;case"discovery":[392,523,659,784,1047,1319].forEach((n,l)=>a(n,l*.085,.55,.1,"triangle")),a(1568,.56,.8,.08);break;case"success":a(659,0,.12,.1,"triangle"),a(880,.07,.12,.1,"triangle"),a(1175,.14,.28,.1,"triangle");break;case"error":a(233,0,.14,.09,"triangle"),a(175,.09,.2,.09,"triangle");break;default:a(620,0,.08,.06)}}}const y=new ws;let c=zo();y.musicOn=c.musicOn;const h={activeModal:null,plant:{plotIndex:0,seedId:null,itemId:null},gacha:{results:null,cost:0,rolling:!1,mode:1},machine:{a:null,b:null,active:"a",result:null},collection:{tab:"all",selectedId:"carrot"},wardrobe:{tab:"outfits"},helpResetArmed:!1,merchantCycle:_(),discoveryQueue:[]};let pe=null,ge=0;const Z=e=>document.querySelector(e);function ke(e){return e.replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]??o)}function ot(e,o=12){const t=he[e];return`<span class="stars" style="color:${t.color}" aria-label="${t.name}">${Array.from({length:t.stars},()=>d("star",o)).join("")}</span>`}function le(e){const o=he[e];return`<span class="rarity-chip" style="--rc:${o.color};--rbg:${o.bg};--redge:${o.edge}">${o.name}</span>`}function st(e){const o=Math.max(0,Math.ceil(e/1e3)),t=Math.floor(o/60),s=o%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function rt(){return O.filter(e=>e.category!=="mascot"&&(c.seeds[e.id]??0)>0).map(e=>({id:e.id,count:c.seeds[e.id]??0}))}function Pt(){return Object.values(c.seeds).reduce((e,o)=>e+o,0)}function Ve(e){const o=e.recipe;if(!o)return"สุ่มได้จากตู้แคปซูลหรือพ่อค้าเร่";const t=g[o.a]?.name??o.a,s=g[o.b]?.name??A[o.b]?.name??o.b;switch(o.method){case"machine":return`สูตรเครื่องผสม: ${t} + ${s}`;case"adjacent":return`ปลูก ${t} ชิดกับ ${s} แล้วเก็บเกี่ยว (ลุ้นกลายพันธุ์ 15%)`;case"charm":return`ปลูกเมล็ด ${t} + ใส่ ${s} (ของวิเศษ) ตอนปลูก`;case"theme":return`ปลูกเมล็ด ${t} + ใส่ ${s} (ไอเทมธีม) ตอนปลูก`;default:return""}}function it(e){return e.cropId?Math.max(0,Math.ceil((Xe(e.cropId)-e.grownMs)/1e3)):0}function gs(){const e=c.discovered.length;return e>=24?"เจ้าสวนตำนาน":e>=18?"ปรมาจารย์นักผสม":e>=11?"นักปลูกตัวยง":e>=5?"ชาวสวนขี้สงสัย":"ชาวสวนมือใหม่"}function M(e,o={}){const t=Z("#toastRoot");if(!t)return;const s=o.kind??"info",r=o.icon??(s==="success"?"check":s==="error"?"info":s==="reward"?"sparkle":"info"),a=document.createElement("div");for(a.className=`toast toast-${s}`,a.innerHTML=`${d(r,19)}<span>${e}</span>`,t.appendChild(a);t.children.length>3;)t.firstElementChild?.remove();window.setTimeout(()=>{a.classList.add("is-out"),window.setTimeout(()=>a.remove(),300)},o.ms??3e3)}function $e(e,o,t,s=""){const r=Z("#floatRoot");if(!r)return;const a=document.createElement("span");a.className=`float-text ${s}`,a.textContent=t,a.style.left=`${Math.round(e)}px`,a.style.top=`${Math.round(o)}px`,r.appendChild(a),window.setTimeout(()=>a.remove(),1250)}function _e(e){const o=Z("#coinPill")?.getBoundingClientRect();if(!o)return;$e(o.left+o.width/2,o.bottom+16,`${e>0?"+":""}${e}`,"float-coin");const t=Z("#coinPill");t&&(t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump"))}function ve(e=34){const o=Z("#floatRoot");if(!o)return;const t=["#ffd24d","#ff7e9a","#5ce6c0","#8f8cff","#7fd8ff","#ffa35c","#fff3c9"];for(let s=0;s<e;s++){const r=document.createElement("span");r.className="confetti-bit",r.style.left=`${5+Math.random()*90}%`,r.style.background=t[s%t.length],r.style.animationDelay=`${(Math.random()*.35).toFixed(2)}s`,r.style.animationDuration=`${(1.25+Math.random()*.9).toFixed(2)}s`,r.style.setProperty("--rot",`${Math.round(Math.random()*720-360)}deg`),s%3===0&&(r.style.borderRadius="50%"),o.appendChild(r),window.setTimeout(()=>r.remove(),2700)}}const vs=Z("#app");vs.innerHTML=`
  <div class="app-shell">
    ${Ko()}
    <header class="topbar" id="topbar"></header>
    <main class="layout">
      <aside class="col-left">
        <section class="panel character-card" id="characterCard" aria-label="ตัวละครของฉัน"></section>
        <section class="panel guide-card" id="guideCard" aria-label="ไกด์มือใหม่"></section>
      </aside>
      <section class="col-center">
        <section class="panel field-panel" id="fieldPanel" aria-label="ทุ่งปลูก"></section>
      </section>
      <aside class="col-right">
        <section class="panel menu-card" id="menuPanel" aria-label="เมนูลัด"></section>
        <section class="panel music-card" id="musicCard" aria-label="เสียงเพลง"></section>
      </aside>
    </main>
    <div id="overlayRoot"></div>
    <div id="modalRoot"></div>
    <div id="toastRoot" class="toast-root" aria-live="polite"></div>
    <div id="floatRoot" class="float-root" aria-hidden="true"></div>
  </div>`;function at(){const e=Z("#topbar");e.innerHTML=`
    <div class="brand">
      <div class="brand-mark">${d("sprout",28)}</div>
      <div class="brand-text">
        <h1>Grow Everything</h1>
        <p>สวนค่ายกลางคืน · ต้นแบบเฟส 1</p>
      </div>
    </div>
    <div class="topbar-stats">
      <div class="pill pill-coin" id="coinPill" title="เหรียญในเกม (ยังไม่ใช้เงินจริง)">
        ${d("coin",23)}<span class="coin-value" id="coinValue">${c.coins}</span><span class="coin-label">เหรียญ</span>
      </div>
      <button class="pill pill-book" data-action="open" data-modal="collection" title="เปิดสมุดสะสม">
        ${d("book",21)}<span class="pill-book-label">สมุดสะสม</span><b>${c.discovered.length}/24</b>
      </button>
      <button class="icon-btn" data-action="toggle-music" aria-label="${c.musicOn?"ปิดเสียง":"เปิดเสียง"}" title="${c.musicOn?"ปิดเสียง":"เปิดเสียง"}">
        ${d(c.musicOn?"soundOn":"soundOff",22)}
      </button>
      <button class="icon-btn" data-action="open" data-modal="help" aria-label="วิธีเล่นและข้อมูลเกม" title="วิธีเล่น">
        ${d("help",22)}
      </button>
    </div>`}function Dt(){const e=Z("#characterCard");if(!e)return;const o=F[c.outfit.outfit]??F.sprout,t=c.outfit.themeItem?A[c.outfit.themeItem]:null;e.innerHTML=`
    <div class="char-head">
      <span class="eyebrow">${d("heart",14)} ชาวสวนของฉัน</span>
      <span class="level-chip">${gs()}</span>
    </div>
    <div class="char-stage">
      ${Re(c.outfit,178,"char-avatar")}
    </div>
    <div class="char-name">น้องต้นกล้า <span>· ${ke(o.name)}${t?` + ${ke(t.name)}`:""}</span></div>
    <div class="char-actions">
      <button class="btn btn-primary btn-sm" data-action="open" data-modal="wardrobe">${d("hanger",18)} แต่งตัว</button>
      <button class="btn btn-glass btn-sm" data-action="open" data-modal="bag">${d("bag",18)} กระเป๋า</button>
    </div>`}function Pe(){const e=Z("#guideCard");if(!e)return;if(c.guide.hidden){e.innerHTML=`
      <div class="guide-mini">
        <span class="eyebrow">${d("star",14)} ไกด์มือใหม่</span>
        <span class="guide-mini-text">ซ่อนไกด์ไว้แล้ว</span>
        <button class="btn btn-glass btn-xs" data-action="guide-show">แสดงไกด์</button>
      </div>`;return}const{done:o,total:t}=_t(c),s=ue.find(r=>!c.guide[r.key]);e.innerHTML=`
    <div class="guide-head">
      <div>
        <span class="eyebrow">${d("star",14)} ไกด์มือใหม่</span>
        <div class="guide-count">ทำสำเร็จ <b>${o}</b> / ${t} ขั้น</div>
      </div>
      <button class="guide-hide" data-action="guide-hide" title="ซ่อนไกด์">ซ่อน</button>
    </div>
    <div class="guide-bar"><span style="width:${o/t*100}%"></span></div>
    <div class="guide-steps">
      ${ue.map((r,a)=>{const n=c.guide[r.key],l=s?.key===r.key;return`<button class="guide-step ${n?"is-done":""} ${l?"is-current":""}" data-action="guide-step" data-step="${r.key}">
          <span class="step-num">${n?d("check",13):a+1}</span>
          <span class="step-text">
            <span class="step-title">${r.title}${l?'<span class="step-go">ทำเลย!</span>':""}</span>
            <span class="step-desc">${r.desc}</span>
          </span>
        </button>`}).join("")}
    </div>`}function Ms(e,o){return`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Zt(e,o)}</svg>`}function Cs(e){const o=c.plots[e];if(!o.cropId){const $=!c.guide.planted&&e===0&&!c.plots.some(m=>m.cropId);return`<button class="plot plot-empty ${$?"is-hint":""}" data-action="plot" data-index="${e}" aria-label="แปลงที่ ${e+1} ว่าง คลิกเพื่อปลูก">
      <span class="plot-num">${e+1}</span>
      <span class="plot-turf"></span>
      <span class="empty-plus">${d("sprout",38)}</span>
      <span class="empty-label">${$?"เริ่มปลูกตรงนี้!":"คลิกเพื่อปลูก"}</span>
    </button>`}const t=g[o.cropId],s=Ee(o),r=Math.round(je(o)*100),a=Q(o),n=ne(o),l=a?os(c,e):null,f=["plot","planted",a?"is-ripe":"",n?"is-thirsty":"",l?"has-mutation":""].filter(Boolean).join(" ");let p="";a?p=`<span class="plot-badge badge-ripe">${d("sparkle",14)} เก็บเกี่ยว!</span>`:n?p=`<span class="plot-badge badge-thirsty">${d("drop",14)} รดน้ำ</span>`:p=`<span class="plot-badge badge-growing">${d("clock",12)} <span data-time="${e}">${it(o)} วิ</span></span>`;let k="";return a?k=l?`<span class="mutation-chip">${d("sparkle",12)} ชิดเพื่อน → ลุ้นกลายพันธุ์!</span>`:`<span class="ripe-label">${t.category==="mascot"?"ตัวละครพืชพร้อมเก็บ!":"สุกแล้ว พร้อมเก็บ!"}</span>`:n?k=`<span class="thirsty-label">${o.waterCount===0?"รดน้ำครั้งแรกก่อนนะ":"รดน้ำครั้งที่ 2 ต่อเลย!"}</span>`:k=`<span class="grow-label">${t.category==="garden"?`คืนเมล็ด ${Math.round(t.seedBack*100)}%`:"กำลังโต..."}</span>`,`<button class="${f}" data-action="plot" data-index="${e}" data-stage="${s}" aria-label="แปลงที่ ${e+1} ${ke(t.name)} ${a?"สุกแล้ว คลิกเพื่อเก็บ":n?"ต้องการน้ำ คลิกเพื่อรดน้ำ":"กำลังโต"}">
    <span class="plot-num">${e+1}</span>
    <span class="plot-turf"></span>
    <span class="plot-plant">${Ms(o.cropId,s)}</span>
    ${p}
    <span class="plot-foot">
      <span class="plot-status">${k}<span class="plot-drops" aria-hidden="true"><i class="${o.waterCount>=1?"on":""}"></i><i class="${o.waterCount>=2?"on":""}"></i></span></span>
      <span class="plot-progress"><span class="plot-progress-fill" data-progress="${e}" style="width:${r}%"></span></span>
    </span>
  </button>`}function Ft(){const e=Z("#fieldPanel");if(!e)return;const o=Vt(c).length,t=is(c).length,s=Pt();e.innerHTML=`
    <div class="field-head">
      <div class="field-title-wrap">
        <span class="eyebrow">${d("sparkle",14)} ทุ่งปลูกกลางคืน</span>
        <div class="field-title-row">
          <h2>แปลงผัก 8 ช่อง</h2>
          <span class="seed-chip">${d("bag",14)} เมล็ดในกระเป๋า <b>${s}</b></span>
        </div>
      </div>
      <div class="field-actions">
        <button class="btn btn-water btn-sm" data-action="water-all" title="รดน้ำทุกต้นที่หิวน้ำ">${d("drop",17)} รดน้ำทั้งหมด${o?`<span class="btn-badge">${o}</span>`:""}</button>
        <button class="btn btn-harvest btn-sm ${t?"has-glow":""}" data-action="harvest-all" title="เก็บเกี่ยวทุกต้นที่สุกแล้ว">${d("basket",17)} เก็บทั้งหมด${t?`<span class="btn-badge">${t}</span>`:""}</button>
      </div>
    </div>
    <div class="field-grid">${Array.from({length:c.plots.length},(r,a)=>Cs(a)).join("")}</div>
    <div class="field-foot">
      <span>${d("info",14)} คลิกแปลงว่างเพื่อปลูก · คลิกต้นที่อยากดื่มน้ำ · คลิกต้นสุกเพื่อเก็บ</span>
      <span class="field-foot-tip">${d("sparkle",13)} ปลูกพืชบางชนิดชิดกันแล้วลุ้นกลายพันธุ์!</span>
    </div>`}function Nt(){const e=Z("#menuPanel");if(!e)return;const o=_(),t=tt(o).reduce((a,n)=>a+Ie(c,o,n),0),s=fe(c),r=et();e.innerHTML=`
    <div class="menu-head">
      <span class="eyebrow">${d("sparkle",14)} เมนูลัด</span>
      <span class="menu-head-note">คลิกเดียวก็ไปต่อ</span>
    </div>
    <div class="quick-list">
      <button class="quick-btn quick-gacha" data-action="open" data-modal="gacha">
        <span class="quick-icon">${V("capsule",46)}</span>
        <span class="quick-text"><span class="quick-name">ตู้แคปซูลสุ่มเมล็ด</span><span class="quick-sub">ลุ้นเมล็ดและไอเทมธีม</span></span>
        <span class="quick-meta">${z} เหรียญ</span>
      </button>
      <button class="quick-btn quick-machine" data-action="open" data-modal="machine">
        <span class="quick-icon">${V("mixer",46)}</span>
        <span class="quick-text"><span class="quick-name">เครื่องผสมเมล็ด</span><span class="quick-sub">เอา 2 อย่างมาผสมพันธุ์ใหม่</span></span>
        <span class="quick-meta">มี ${c.stats.crafted} ครั้ง</span>
      </button>
      <button class="quick-btn quick-merchant" data-action="open" data-modal="merchant">
        <span class="quick-icon">${V("merchant",46)}</span>
        <span class="quick-text"><span class="quick-name">พ่อค้าเร่</span><span class="quick-sub">${t>0?`เหลือของอีก ${t} ชิ้น`:"วันนี้ของหมดแล้ว"} · เปลี่ยนทุก 5 นาที</span></span>
        <span class="quick-meta timer-chip" id="menuMerchantTimer">${st(r)}</span>
      </button>
      <button class="quick-btn quick-sell" data-action="open" data-modal="sell">
        <span class="quick-icon">${V("sell",46)}</span>
        <span class="quick-text"><span class="quick-name">ร้านรับซื้อ</span><span class="quick-sub">ขายผลผลิตเป็นเหรียญ</span></span>
        <span class="quick-meta">${s.count} ชิ้น</span>
      </button>
      <button class="quick-btn quick-book" data-action="open" data-modal="collection">
        <span class="quick-icon">${V("book",46)}</span>
        <span class="quick-text"><span class="quick-name">สมุดสะสม</span><span class="quick-sub">สะสมพืชให้ครบ 24 ชนิด</span></span>
        <span class="quick-meta">${c.discovered.length}/24</span>
      </button>
    </div>`,Wt()}function Wt(){const e=Z("#musicCard");e&&(e.classList.toggle("is-off",!c.musicOn),e.innerHTML=`
    <div class="music-disc ${c.musicOn?"is-spinning":""}" aria-hidden="true"><span></span></div>
    <div class="music-info">
      <span class="music-name">เพลงค่ายกลางคืน</span>
      <span class="music-sub">คาเฟ่ชิล ๆ · 74 BPM</span>
      <span class="eq" aria-hidden="true">${Array.from({length:7},(o,t)=>`<i style="animation-delay:${(-t*.13).toFixed(2)}s"></i>`).join("")}</span>
    </div>
    <button class="music-toggle" data-action="toggle-music" aria-label="${c.musicOn?"ปิดเพลง":"เปิดเพลง"}" title="${c.musicOn?"ปิดเพลง":"เปิดเพลง"}">
      ${d(c.musicOn?"note":"soundOff",20)}
    </button>`)}function S(){at(),Dt(),Pe(),Ft(),Nt()}function N(e,o,t,s,r=""){return`<div class="modal-head">
    <div class="modal-title-group">
      <span class="modal-eyebrow">${d(o,15)} ${e}</span>
      <h2 class="modal-title" id="modalTitle">${t}</h2>
      <p class="modal-desc">${s}</p>
    </div>
    <div class="modal-head-side">
      ${r}
      <button class="modal-close" data-action="close-modal" aria-label="ปิดหน้าต่าง">${d("close",22)}</button>
    </div>
  </div>`}function Ze(){pe!==null&&(window.clearTimeout(pe),pe=null)}function Ut(){const e=o=>!!(o&&g[o]&&g[o].category!=="mascot"&&(c.seeds[o]??0)>0);e(h.machine.a)||(h.machine.a=null),e(h.machine.b)||(h.machine.b=null),h.machine.a===h.machine.b&&h.machine.a!==null&&(c.seeds[h.machine.a]??0)<2&&(h.machine.b=null),h.machine.active!=="a"&&h.machine.active!=="b"&&(h.machine.active="a")}function X(e,o){if(y.unlock(),e==="plant"){const t=o??c.plots.findIndex(s=>!s.cropId);if(t<0||!c.plots[t]||c.plots[t].cropId){M("ไม่มีแปลงว่างให้ปลูกแล้วนะ เก็บเกี่ยวก่อนหรือรอต้นเดิมโตก่อน",{kind:"info"}),y.sfx("error");return}h.plant={plotIndex:t,seedId:null,itemId:null}}if(e==="gacha"&&(Ze(),h.gacha={results:null,cost:0,rolling:!1,mode:1}),e==="machine"&&(Ut(),h.machine.result=null),e==="merchant"&&(h.merchantCycle=_()),e==="help"&&(h.helpResetArmed=!1),e==="collection"){c.guide.collection=!0;const t=O.find(s=>c.discovered.includes(s.id));c.discovered.includes(h.collection.selectedId)||(h.collection.selectedId=t?.id??"carrot"),T(c)}h.activeModal=e,y.sfx("open"),e==="collection"&&S(),L()}function nt(){h.activeModal&&(h.activeModal==="gacha"&&(Ze(),h.gacha.rolling=!1,h.gacha.results=null),h.activeModal=null,h.helpResetArmed=!1,Z("#modalRoot").innerHTML="",y.sfx("close"),S())}function xs(e){switch(e){case"plant":return Ls();case"gacha":return Ts();case"machine":return Ss();case"merchant":return Hs();case"sell":return As();case"collection":return Qs();case"wardrobe":return Rs();case"help":return Gs();case"bag":return Vs()}}function L(){const e=Z("#modalRoot");if(!e)return;if(!h.activeModal){e.innerHTML="";return}let o=e.querySelector(".modal-card");(!o||o.dataset.modal!==h.activeModal)&&(e.innerHTML=`<div class="modal-backdrop">
      <div class="modal-card modal-${h.activeModal}" data-modal="${h.activeModal}" id="modalCard" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabindex="-1">
        <div class="modal-inner" id="modalInner"></div>
      </div>
    </div>`,o=e.querySelector(".modal-card"),requestAnimationFrame(()=>o?.focus({preventScroll:!0})));const t=Z("#modalInner");t&&(t.innerHTML=xs(h.activeModal))}function Ls(){const e=h.plant.plotIndex,o=rt();h.plant.seedId&&(!c.seeds[h.plant.seedId]||g[h.plant.seedId]?.category==="mascot")&&(h.plant.seedId=null,h.plant.itemId=null);const t=h.plant.seedId,s=t?g[t]:null,r=t?Bo(t):[];h.plant.itemId&&!r.some($=>$.itemId===h.plant.itemId&&(c.items[$.itemId]??0)>0)&&(h.plant.itemId=null);const a=h.plant.itemId?r.find($=>$.itemId===h.plant.itemId)??null:null,n=a?g[a.resultId]:s,l=N("แปลงที่ยังว่างอยู่","sprout",`เลือกเมล็ดลงแปลงที่ ${e+1}`,"เลือกเมล็ดที่จะปลูก แล้วจะใส่ของวิเศษหรือไอเทมธีมร่วมด้วยก็ได้",`<span class="head-chip">${d("sprout",15)} แปลงที่ ${e+1}</span>`);if(!o.length)return`${l}
      <div class="modal-body">
        <div class="empty-state">
          <div class="empty-ic">${V("capsule",90)}</div>
          <h3>ไม่มีเมล็ดในกระเป๋าเลย</h3>
          <p>ไปสุ่มตู้แคปซูลหรือแวะร้านพ่อค้าเร่ก่อนนะ เดี๋ยวได้เมล็ดใหม่มาปลูกแน่นอน</p>
          <div class="empty-actions">
            <button class="btn btn-primary btn-md" data-action="open" data-modal="gacha">${d("capsule",18)} ไปตู้แคปซูล</button>
            <button class="btn btn-ghost btn-md" data-action="close-modal">ปิดก่อน</button>
          </div>
        </div>
      </div>`;const f=o.map($=>{const m=g[$.id],w=h.plant.seedId===$.id,C=m.category==="hybrid"?"พืชผสม":m.rarity>=2?"พืชสวนหายาก":"พืชสวน";return`<button class="seed-card ${w?"is-selected":""}" data-action="plant-pick-seed" data-seed="${$.id}" aria-pressed="${w}">
      <span class="seed-art">${I($.id,58)}</span>
      <span class="seed-info">
        <b class="seed-name">${m.name}</b>
        <span class="seed-meta">${C} · โต ${m.growSec} วิ · ขาย ${m.sell}</span>
      </span>
      <span class="seed-count">×${$.count}</span>
    </button>`}).join("");let p=`<div class="plant-placeholder">
    <div class="placeholder-art">${d("sprout",54)}</div>
    <div><b>เลือกเมล็ดทางซ้ายก่อนนะ</b><span>พอเลือกแล้วจะมีตัวอย่างผลลัพธ์กับสูตรของประกอบพิเศษโชว์ตรงนี้</span></div>
  </div>`;if(s&&n){const $=!!a,m=r.length?`
      <div class="combo-section">
        <div class="combo-head">${d("sparkle",15)} ของประกอบพิเศษ <span>เลือกได้ 1 อย่าง (ไม่บังคับ)</span></div>
        <div class="combo-list">
          ${r.map(w=>{const C=A[w.itemId],B=g[w.resultId],j=c.items[w.itemId]??0,E=h.plant.itemId===w.itemId,ye=j<=0;return`<button class="combo-chip ${E?"is-selected":""} ${ye?"is-locked":""}" data-action="plant-pick-item" data-item="${w.itemId}" ${ye?"disabled":""} aria-pressed="${E}">
              <span class="combo-item-art">${U(w.itemId,42)}</span>
              <span class="combo-text"><b>${C.name} <i>มี ${j}</i></b><span>${w.method==="theme"?"ไอเทมธีม":"ของวิเศษ"} → ${B.name}</span></span>
              <span class="combo-arrow">${d("arrowRight",16)}</span>
              <span class="combo-result-art">${I(B.id,42)}</span>
            </button>`}).join("")}
        </div>
        <p class="combo-note">${r.some(w=>w.method==="theme")?`${d("info",14)} ปลูกพืชสมมุติสำเร็จครั้งแรก จะปลดล็อกไอเทมธีมชิ้นนั้นให้ตัวละครใส่นะ`:`${d("info",14)} ของวิเศษจะถูกใช้ 1 ชิ้นตอนปลูก และได้พืชผสมที่ขายได้ราคาสูงกว่า`}</p>
      </div>`:`
      <div class="combo-section combo-section-empty">
        <p class="combo-none">${d("info",14)} เมล็ดนี้ไม่มีของประกอบพิเศษ ปลูกตรง ๆ ได้เลย</p>
      </div>`;p=`<div class="plant-detail">
      <div class="plant-detail-top ${$?"is-special":""}">
        <div class="preview-box cat-${n.category}">
          ${I(n.id,108)}
          ${$?`<span class="preview-spark">${d("sparkle",16)}</span>`:""}
        </div>
        <div class="preview-info">
          <span class="preview-eyebrow">${$?"ของประกอบเข้ากัน! จะได้เป็น":"จะปลูก"}</span>
          <div class="preview-name-row"><h3>${n.name}</h3>${le(n.rarity)}</div>
          <p class="preview-flavor">${n.flavor}</p>
          <div class="preview-stats">
            <span>${d("clock",14)} โต ${n.growSec} วิ</span>
            <span>${d("coin",14)} ขาย ${n.sell}</span>
            <span>${d("basket",14)} เก็บได้ ${n.yield}</span>
          </div>
          ${$&&a?`<div class="preview-recipe-chip">${I(s.id,26)}<span>${s.name} ×1</span><b>+</b>${U(a.itemId,26)}<span>${A[a.itemId].name} ×1</span><b>=</b>${I(n.id,26)}<span>${n.name}</span></div>`:""}
        </div>
      </div>
      ${m}
    </div>`}const k=`<div class="modal-foot plant-foot">
    ${s&&n?`<div class="plant-foot-summary">${I(n.id,42)}<div><b>${a?`จะปลูกเป็น ${n.name}`:`ปลูก ${s.name}`}</b><span>${a?`ใช้ ${s.name} 1 เมล็ด + ${A[a.itemId].name} 1 ชิ้น · รดน้ำ 2 ครั้งแล้วรอเก็บ`:"ใช้ 1 เมล็ด · รดน้ำ 2 ครั้งแล้วรอเก็บเกี่ยว"}</span></div></div>`:`<div class="plant-foot-summary is-muted">${d("info",19)}<span>เลือกเมล็ดที่จะปลูกก่อนนะ</span></div>`}
    <div class="foot-actions">
      <button class="btn btn-ghost btn-md" data-action="close-modal">ยกเลิก</button>
      <button class="btn btn-primary btn-lg" data-action="plant-confirm" ${s?"":"disabled"}>${d("sprout",20)} ปลูกเลย!</button>
    </div>
  </div>`;return`${l}
    <div class="modal-body plant-body">
      <div class="plant-pick-head"><h3>เมล็ดในกระเป๋า</h3><span class="mini-note">${o.length} ชนิด · คลิกเพื่อเลือก</span></div>
      <div class="plant-seed-grid">${f}</div>
      ${p}
    </div>
    ${k}`}function js(e){return e.kind==="seed"?`เมล็ด${g[e.id]?.name??e.id}`:A[e.id]?.name??e.id}function Is(e,o,t){const s=he[e.tier],r=e.kind==="seed",a=r?g[e.id]?.name??e.id:A[e.id]?.name??e.id,n=r?"เมล็ด":A[e.id]?.short??"ไอเทม",l=r?I(e.id,t?136:74):U(e.id,t?136:74);return`<div class="result-card tier-${e.tier} ${t?"is-single":""}" style="--rc:${s.color};--rbg:${s.bg};--redge:${s.edge};animation-delay:${t?0:Math.min(o*70,560)}ms">
    ${e.guaranteed?`<span class="result-guarantee">${d("star",11)} การันตี</span>`:`<span class="result-tier">${s.name}</span>`}
    <div class="result-art">${l}</div>
    <div class="result-name">${r?"เมล็ด":""}${a}</div>
    <div class="result-sub">${n} ×${e.qty}</div>
    <div class="result-stars">${ot(e.tier,t?17:11)}</div>
  </div>`}function Zs(e,o){const t=e.length===1,s=e.filter(r=>r.guaranteed).length;return`<div class="gacha-results ${t?"is-single":""}">
    <div class="gacha-result-head">
      <b>${d("sparkle",18)} ผลการสุ่ม!</b>
      <span>ใช้ ${o} เหรียญ · ได้ ${e.length} รายการ${s?` · การันตี ${s} รายการ`:""} · ของเข้าตะกร้าแล้ว</span>
    </div>
    <div class="result-grid ${t?"single":""}">${e.map((r,a)=>Is(r,a,t)).join("")}</div>
  </div>`}function Ts(){const e=h.gacha.rolling,o=c.coins>=z,t=c.coins>=oe,s=cs(c),r=Array.from({length:ee},(p,k)=>{const $=k<c.gacha.pity,m=k===ee-1;return`<span class="pity-seg ${$?"is-filled":""} ${m?"is-guarantee":""}" title="${m?"ช่องการันตี":`ครั้งที่ ${k+1}`}">${m?d("star",11):$?d("check",11):""}</span>`}).join(""),a=$t.map((p,k)=>{const $=he[k];return`<span class="rate-chip" style="--rc:${$.color};--rbg:${$.bg};--redge:${$.edge}"><b>${Math.round(p*100)}%</b> ${$.name}</span>`}).join(""),n=Ue.map((p,k)=>{const $=he[k];return`<div class="pool-row">
      <div class="pool-tier" style="--rc:${$.color};--rbg:${$.bg};--redge:${$.edge}"><b>${$.name}</b><span>${Math.round($t[k]*100)}%</span></div>
      <div class="pool-items">
        ${p.map(m=>`<span class="pool-item">${m.kind==="seed"?I(m.id,26):U(m.id,26)}<span>${js(m)}${m.qty>1?` ×${m.qty}`:""}</span><em>${(ns(k,m)*100).toFixed(2)}%</em></span>`).join("")}
      </div>
    </div>`}).join("");let l="";return e?l=`<div class="gacha-rolling">
      <div class="rolling-machine">${gt(170,"caproll")}</div>
      <div class="rolling-copy"><b>${h.gacha.mode===10?"กำลังหมุนตู้ 10 ครั้ง...":"กำลังหมุนตู้..."}</b><span>ลุ้นให้ได้ของดี ๆ อยู่นะ!</span></div>
    </div>`:h.gacha.results?l=Zs(h.gacha.results,h.gacha.cost):l=`<div class="gacha-welcome">
      <span class="gacha-welcome-art">${V("capsule",42)}</span>
      <div><b>พร้อมหมุนแล้วหรือยัง?</b><span>ทุกครั้งที่สุ่มจะได้อย่างน้อย 1 อย่าง · สุ่ม 10 ครั้งประหยัด ${z*10-oe} เหรียญ</span></div>
    </div>`,`${N("ตู้แคปซูลสุ่มเมล็ด","capsule","ตู้แคปซูลนำโชค","เอาเหรียญในเกมมาลุ้นเมล็ดพันธุ์และไอเทมธีม ไม่มีเงินจริงเกี่ยวข้อง",`<span class="head-coin">${d("coin",19)} ${c.coins} เหรียญ</span>`)}
    <div class="modal-body gacha-body">
      <div class="gacha-hero ${e?"is-rolling":""}">
        <div class="gacha-stage">
          <span class="gacha-star s1">${d("sparkle",18)}</span>
          <span class="gacha-star s2">${d("sparkle",13)}</span>
          <span class="gacha-star s3">${d("sparkle",15)}</span>
          ${gt(196,"capmain")}
        </div>
        <div class="gacha-info">
          <div class="rate-chips">${a}</div>
          <div class="pity-box">
            <div class="pity-top">
              <span class="pity-title">${d("star",15)} ประกันโชคร้าย</span>
              <b>${c.gacha.pity>0?`อีก ${s} ครั้ง`:`ครบ ${ee} ครั้ง`} การันตี “หายาก” ขึ้นไป</b>
            </div>
            <div class="pity-segs">${r}</div>
            <p>${c.gacha.pity>0?`สุ่มพลาดมาด้วยกัน ${c.gacha.pity} ครั้งแล้ว อีกนิดเดียว!`:`ถ้าสุ่ม ${ee} ครั้งแรกยังไม่ได้หายากขึ้นไป ครั้งสุดท้ายจะการันตีให้ทันที`} · สุ่มไปแล้วทั้งหมด ${c.gacha.pulls} ครั้ง</p>
          </div>
          <div class="gacha-actions">
            <button class="btn btn-coral btn-gacha ${o?"":"is-poor"}" data-action="gacha-pull" data-mode="1" ${e?"disabled":""}>
              <span class="gacha-btn-main">สุ่ม 1 ครั้ง</span>
              <span class="price-tag">${d("coin",16)} ${z}</span>
            </button>
            <button class="btn btn-primary btn-gacha ${t?"":"is-poor"}" data-action="gacha-pull" data-mode="10" ${e?"disabled":""}>
              <span class="gacha-btn-main">${d("sparkle",17)} สุ่ม 10 ครั้ง <em>ประหยัด ${z*10-oe}!</em></span>
              <span class="price-tag">${d("coin",16)} ${oe}</span>
            </button>
          </div>
          ${o?"":`<p class="gacha-poor-note">${d("info",14)} เหรียญยังไม่พอ ลองขายผลผลิตที่ร้านรับซื้อหรือทำตามไกด์ก่อนนะ</p>`}
        </div>
      </div>
      <div class="gacha-result-zone">${l}</div>
      <details class="pool-details">
        <summary>${d("info",16)} ดูเรทและของทั้งหมดในตู้ <span>คลิกเพื่อกางดู</span></summary>
        <div class="pool-body">${n}</div>
      </details>
    </div>`}function Ss(){Ut();const{a:e,b:o,active:t,result:s}=h.machine,r=rt(),a=k=>{const $=k==="a"?e:o,m=$?g[$]:null,w=t===k;return`<button class="machine-slot ${w?"is-active":""} ${m?"has-seed":""}" data-action="machine-slot" data-slot="${k}" aria-pressed="${w}">
      <span class="slot-label">${k==="a"?"ช่องซ้าย":"ช่องขวา"}${w?" · กำลังเลือก":""}</span>
      ${m?`<span class="slot-seed">${I(m.id,60)}</span><span class="slot-name">${m.name}</span>`:`<span class="slot-empty">${d("capsule",32)}<span>คลิกเลือกเมล็ด</span></span>`}
    </button>`},n=s?g[s]:null,l=n?`<div class="machine-result">
    <div class="machine-result-art">${I(n.id,82)}</div>
    <div class="machine-result-text">
      <span class="eyebrow">${d("sparkle",14)} ผสมสำเร็จ!</span>
      <b>ได้เมล็ด${n.name} ×1</b>
      <span>${n.flavor} · <em>${n.category==="hybrid"?`ขายได้ ${n.sell} เหรียญ`:`โต ${n.growSec} วิ`}</em></span>
    </div>
    <span class="machine-result-check">${d("check",22)}</span>
  </div>`:"",f=r.length?`<div class="seed-picker-grid">${r.map(k=>{const $=g[k.id],m=e===k.id,w=o===k.id;return`<button class="pick-seed ${m||w?"is-picked":""}" data-action="machine-pick-seed" data-seed="${k.id}">
          <span class="pick-art">${I(k.id,46)}</span>
          <span class="pick-name">${$.name}</span>
          <span class="pick-count">มี ${k.count}</span>
          <span class="pick-tags">${m?"<i>ซ้าย</i>":""}${w?"<i>ขวา</i>":""}</span>
        </button>`}).join("")}</div>`:`<div class="empty-state empty-state-sm">
        <div class="empty-ic">${V("capsule",74)}</div>
        <h3>ยังไม่มีเมล็ดให้ผสม</h3>
        <p>ไปสุ่มเมล็ดจากตู้แคปซูลหรือซื้อจากพ่อค้าเร่ก่อนนะ</p>
        <button class="btn btn-primary btn-md" data-action="open" data-modal="gacha">${d("capsule",18)} ไปตู้แคปซูล</button>
      </div>`,p=qt.map(k=>{const $=g[k.a],m=g[k.b],w=g[k.result],C=c.discovered.includes(w.id);return`<div class="recipe-hint ${C?"is-found":""}">
      <span class="rh-pair">${I($.id,36)}<span>${$.name}</span><b>+</b>${I(m.id,36)}<span>${m.name}</span></span>
      <span class="rh-arrow">${d("arrowRight",16)}</span>
      <span class="rh-result">${I(w.id,40)}<span><b>${w.name}</b><em>${C?"ค้นพบแล้ว":"ยังไม่ค้นพบ"}</em></span></span>
    </div>`}).join("");return`${N("เครื่องผสมเมล็ด","mixer","เครื่องผสมพันธุ์พืช","เลือกเมล็ด 2 อย่างมาใส่เครื่อง ถ้าคู่ถูกสูตรจะได้เมล็ดพันธุ์ใหม่ · ถ้าผสมไม่ออกจะไม่เสียเมล็ด",`<span class="head-chip">${d("mixer",15)} ผสมแล้ว ${c.stats.crafted} ครั้ง</span>`)}
    <div class="modal-body machine-body">
      <div class="machine-layout">
        <div class="machine-stage">
          <span class="gacha-star s1">${d("sparkle",16)}</span>
          <span class="gacha-star s2">${d("sparkle",12)}</span>
          ${Do(214,"mixmain")}
          <div class="machine-slots">
            ${a("a")}
            <span class="slot-plus">${d("close",15)}</span>
            ${a("b")}
          </div>
        </div>
        <div class="machine-picker">
          <div class="picker-head">
            <h3>${d("capsule",16)} เลือกเมล็ดใส่${t==="a"?"ช่องซ้าย":"ช่องขวา"}</h3>
            <button class="btn btn-ghost btn-xs" data-action="machine-reset">${d("refresh",14)} ล้างช่อง</button>
          </div>
          ${f}
        </div>
      </div>
      ${l}
      <div class="recipe-hints-wrap">
        <div class="recipe-hints-head">${d("book",15)} สูตรในเครื่องผสม <span>ลองให้ครบทั้ง 3 สูตรเลย!</span></div>
        <div class="recipe-hints">${p}</div>
      </div>
      <p class="merchant-note">${d("sparkle",14)} อยากได้พันธุ์อื่น? ลองปลูกเมล็ดบางชนิดชิดกันแล้วลุ้นกลายพันธุ์ตอนเก็บเกี่ยว หรือใส่ของวิเศษ/ไอเทมธีมตอนปลูกดูสิ</p>
    </div>
    <div class="modal-foot machine-foot">
      <div class="machine-foot-hint">${d("info",16)} <span>ไม่เจอสูตร? ลองคู่อื่นได้เลย <b>ไม่เสียเมล็ด</b> ถ้าผสมไม่ออก</span></div>
      <button class="btn btn-violet btn-lg" data-action="machine-combine" ${e&&o?"":"disabled"}>${d("mixer",20)} ผสมเลย!</button>
    </div>`}function qs(e,o,t){const s=Ie(c,o,e),r=e.kind==="seed",a=r?g[e.id]:null,n=r?null:A[e.id],l=a?a.name:n?.name??e.id,f=a?I(e.id,88):U(e.id,88),p=t===0?"เมล็ดรวม":t===1?"ไอเทมธีม":"ของวิเศษ",k=t===0?"bag":t===1?"sparkle":"star",$=a?`${a.category==="garden"?"พืชสวน":"พืชผสม"} · โต ${a.growSec} วิ · ขาย ${a.sell} เหรียญ/ชิ้น`:`${n?.kind==="theme"?"ไอเทมธีม":"ของวิเศษ"} · ใช้ตอนปลูก`,m=a?a.flavor:n?.desc??"",w=r?null:ms(e.id),C=s<=0,B=c.coins<e.price,j=a?`cat-${a.category}`:`cat-item item-${n?.kind}`;return`<article class="offer-card role-${t} ${C?"is-soldout":""}">
    <div class="offer-ribbon role-${t}">${d(k,13)} ${p}</div>
    <div class="offer-art ${j}">
      ${f}
      ${a?`<span class="offer-qty">×${e.qty}</span>`:""}
    </div>
    <div class="offer-info">
      <div class="offer-name-row"><h3>${l}</h3>${le(e.rarity)}</div>
      <span class="offer-kind">${$}</span>
      <p class="offer-desc">${m}</p>
      ${w?`<p class="offer-use">${d("sparkle",13)} ${w}</p>`:""}
    </div>
    <div class="offer-foot">
      <span class="offer-stock ${s>0?"":"is-out"}">${s>0?`เหลือ ${s} ${a?"ชุด":"ชิ้น"}`:"หมดแล้ว!"}</span>
      ${C?`<span class="offer-sold">${d("check",16)} ซื้อครบแล้ว</span>`:`<button class="btn btn-primary btn-md offer-buy ${B?"is-poor":""}" data-action="merchant-buy" data-slot="${e.slot}">
            <span>${d("cart",16)} ซื้อ</span><span class="offer-price">${d("coin",15)} ${e.price}</span>
          </button>`}
    </div>
  </article>`}function Hs(){const e=_();h.merchantCycle=e;const o=tt(e),t=o.reduce((a,n)=>a+Ie(c,e,n),0),s=et(),r=st(s);return`${N("พ่อค้าเร่","cart","รถพ่อค้าเร่ประจำค่าย","ของสดใหม่หมุนเวียนทุก 5 นาที ของมีจำกัดต่อรอบ รีบก่อนของหมด!",`<span class="head-chip">${d("clock",15)} เปลี่ยนใน <b id="merchantCountdown">${r}</b></span>`)}
    <div class="modal-body merchant-body">
      <div class="merchant-banner">
        <div class="merchant-avatar">${V("merchant",62)}</div>
        <div class="merchant-banner-text">
          <b>สวัสดีชาวสวน! วันนี้พ่อค้ามีของดีมาฝาก 3 อย่าง</b>
          <span>เหลือของในรถอีก ${t} ชิ้น · รอบถัดไปใน <b id="merchantCountdownInline">${r}</b></span>
        </div>
        <div class="merchant-coin">${d("coin",19)} <span>${c.coins}</span></div>
      </div>
      <div class="merchant-grid">${o.map((a,n)=>qs(a,e,n)).join("")}</div>
      <p class="merchant-note">${d("info",14)} สินค้าจะเปลี่ยนทุก 5 นาทีตามเวลาจริง ถ้าออกไปแล้วกลับมาใหม่ ของอาจเปลี่ยนรอบแล้วนะ</p>
    </div>`}function As(){const e=O.filter(r=>(c.produce[r.id]??0)>0).map(r=>({c:r,n:c.produce[r.id]})),o=fe(c),t=N("ร้านรับซื้อผลผลิต","coin","ร้านรับซื้อหน้าค่าย","เอาผลผลิตที่เก็บได้มาขายเป็นเหรียญในเกม ราคาต่อชิ้นคิดตามชนิดพืชเลย",`<span class="head-coin">${d("coin",19)} ${c.coins} เหรียญ</span>`);if(!e.length)return`${t}
      <div class="modal-body">
        <div class="empty-state">
          <div class="empty-ic">${V("sell",92)}</div>
          <h3>ยังไม่มีผลผลิตให้ขาย</h3>
          <p>ปลูก รดน้ำ แล้วรอต้นไม้สุก จากนั้นค่อยกลับมาแปลงเป็นเหรียญกันที่นี่</p>
          <div class="empty-actions"><button class="btn btn-primary btn-md" data-action="close-modal">${d("sprout",18)} กลับไปสวน</button></div>
        </div>
      </div>`;const s=e.map(({c:r,n:a})=>`<div class="sell-row">
    <div class="sell-art cat-${r.category}">${I(r.id,56)}</div>
    <div class="sell-info">
      <div class="sell-name-row"><b>${r.name}</b>${le(r.rarity)}</div>
      <span class="sell-sub">มี ${a} ชิ้น · ชิ้นละ ${r.sell} เหรียญ</span>
    </div>
    <div class="sell-price-col"><span class="sell-line-total">${a*r.sell}</span><span class="sell-unit">${d("coin",13)} รวม</span></div>
    <div class="sell-btns">
      <button class="btn btn-mint btn-sm" data-action="sell-one" data-crop="${r.id}">ขาย 1 <em>+${r.sell}</em></button>
      <button class="btn btn-primary btn-sm" data-action="sell-all-one" data-crop="${r.id}">ขายหมด <em>+${a*r.sell}</em></button>
    </div>
  </div>`).join("");return`${t}
    <div class="modal-body sell-body">
      <div class="sell-summary">
        <div class="sell-summary-ic">${V("sell",58)}</div>
        <div class="sell-summary-text"><span>ในตะกร้าตอนนี้</span><b>${o.count} ชิ้น · มูลค่ารวม ${o.value} เหรียญ</b></div>
        <button class="btn btn-primary btn-lg" data-action="sell-all">${d("coin",19)} ขายทั้งหมด +${o.value}</button>
      </div>
      <div class="sell-list">${s}</div>
      <p class="merchant-note">${d("info",14)} พืชผสมกับพืชสมมุติขายได้ราคางาม จะขายทั้งหมดหรือเก็บไว้สะสมก่อนก็ได้</p>
    </div>`}function Bs(e){const o=c.discovered.includes(e.id),t=h.collection.selectedId===e.id,s=e.category==="garden"?"ยังไม่พบ":e.category==="hybrid"?"ลองผสมดู":"ลองใส่ไอเทมธีม";return`<button class="coll-cell ${o?"is-found":"is-locked"} ${t?"is-selected":""}" data-action="collection-select" data-crop="${e.id}" aria-pressed="${t}" title="${o?ke(e.name):"ยังไม่ค้นพบ"}">
    <span class="coll-cell-art">
      ${I(e.id,56,o?"":"silhouette")}
      ${o?"":`<span class="cell-lock">${d("lock",13)}</span>`}
    </span>
    <span class="coll-cell-name">${o?e.name:"???"}</span>
    ${o?`<span class="coll-cell-stars">${ot(e.rarity,10)}</span>`:`<span class="coll-cell-hint">${s}</span>`}
  </button>`}function Os(e){const o=c.discovered.includes(e.id),t=de[e.category];return o?`<div class="coll-feature is-found cat-border-${e.category}">
    <div class="coll-art cat-${e.category}">
      ${I(e.id,104)}
      <span class="found-stamp">${d("check",12)} ค้นพบแล้ว</span>
    </div>
    <div class="coll-info">
      <div class="coll-name-row"><h3>${e.name}</h3><span class="coll-cat-badge">${t.name}</span>${le(e.rarity)}</div>
      <p class="coll-flavor">“${e.flavor}”</p>
      ${e.note?`<p class="coll-note">${d("info",13)} ${e.note}</p>`:""}
      <div class="coll-hint-box">${d("sparkle",15)} <span><b>วิธีได้มา:</b> ${Ve(e)}${e.category==="mascot"&&e.recipe?.method==="theme"?" · ปลดล็อกไอเทมธีมใส่ตัวแล้ว!":""}</span></div>
      <div class="coll-meta-grid">
        <span>${d("clock",14)} โต ${e.growSec} วิ</span>
        <span>${d("coin",14)} ขาย ${e.sell} เหรียญ</span>
        <span>${d("basket",14)} เก็บได้ ${e.yield} ชิ้น</span>
      </div>
    </div>
  </div>`:`<div class="coll-feature is-locked">
      <div class="coll-art cat-${e.category} locked-art">
        ${I(e.id,100,"silhouette")}
        <span class="coll-art-lock">${d("lock",22)}</span>
      </div>
      <div class="coll-info">
        <div class="coll-name-row"><h3>???</h3><span class="coll-cat-badge">${t.name}</span>${le(e.rarity)}</div>
        <p class="coll-flavor">ยังไม่ค้นพบชนิดนี้ — ปลูกแล้วเก็บเกี่ยวให้ได้ครั้งแรกเพื่อบันทึกลงสมุดเล่มนี้!</p>
        <div class="coll-hint-box">${d("sparkle",15)} <span><b>วิธีได้มา:</b> ${Ve(e)}</span></div>
        <div class="coll-meta-grid">
          <span>${d("clock",14)} โต ${e.growSec} วิ</span>
          <span>${d("coin",14)} ขาย ${e.sell} เหรียญ</span>
          <span>${d("basket",14)} เก็บได้ ${e.yield} ชิ้น</span>
        </div>
      </div>
    </div>`}function Qs(){g[h.collection.selectedId]||(h.collection.selectedId="carrot");const e=h.collection.tab,o=g[h.collection.selectedId],t=["garden","hybrid","mascot"],r=[{id:"all",label:"ทั้งหมด",count:c.discovered.length,total:O.length},...t.map(l=>({id:l,label:de[l].plural,count:Me[l].filter(f=>c.discovered.includes(f.id)).length,total:8}))].map(l=>`<button class="coll-tab ${e===l.id?"is-active":""}" data-action="collection-tab" data-tab="${l.id}" role="tab" aria-selected="${e===l.id}">
    <span>${l.label}</span><em>${l.count}/${l.total}</em>
  </button>`).join(""),n=(e==="all"?t:[e]).map(l=>{const f=Me[l],p=f.filter(k=>c.discovered.includes(k.id)).length;return`<div class="coll-section">
      <div class="coll-section-head">
        <div><b>${de[l].plural}</b><span>${de[l].hint}</span></div>
        <em>${p}/${f.length}</em>
      </div>
      <div class="coll-grid">${f.map(k=>Bs(k)).join("")}</div>
    </div>`}).join("");return`${N("สมุดสะสม","book","สมุดสะสมพืช 24 ชนิด","พืชสวน 8 · พืชผสม 8 · พืชสมมุติ 8 — ปลูกและเก็บเกี่ยวครั้งแรกเพื่อปลดล็อกช่องในสมุด",`<span class="head-chip head-chip-gold">${d("star",15)} ค้นพบแล้ว ${c.discovered.length}/24</span>`)}
    <div class="modal-body collection-body">
      ${Os(o)}
      <div class="coll-tabs" role="tablist" aria-label="หมวดพืช">${r}</div>
      <div class="coll-sections">${n}</div>
    </div>`}function Rs(){const e=h.wardrobe.tab,o=c.outfit,t=F[o.outfit]??F.sprout,s=o.themeItem?A[o.themeItem]:null,r=N("ห้องแต่งตัว","hanger","แต่งตัวชาวสวน","เปลี่ยนชุด ทรงผม สีผิว และไอเทมธีมที่ปลดล็อกแล้ว · ของตกแต่งไม่มีผลกับความแข็งแรงของพืช แค่หล่ออย่างเดียว",`<span class="head-chip">${d("heart",15)} น้องต้นกล้า</span>`),a=`<div class="ward-preview">
    <div class="ward-preview-stage">
      <span class="ward-spark s1">${d("sparkle",17)}</span>
      <span class="ward-spark s2">${d("sparkle",13)}</span>
      <span class="ward-spark s3">${d("sparkle",11)}</span>
      ${Re(o,240,"ward","ward-avatar")}
    </div>
    <div class="ward-preview-name">น้องต้นกล้า</div>
    <div class="ward-preview-tags">
      <span>${t.name}</span>
      ${s?`<span>+ ${s.name}</span>`:'<span class="is-muted">ไม่มีไอเทมธีม</span>'}
    </div>
    <p class="ward-tip">${d("sparkle",14)} ปลดล็อกไอเทมธีมได้โดยปลูก “พืชสมมุติ” ที่ใช้ไอเทมนั้นครั้งแรก</p>
  </div>`,n=`<div class="ward-tabs" role="tablist" aria-label="หมวดแต่งตัว">
    ${[["outfits","ชุด"],["look","ลุค"],["themes",`ไอเทมธีม ${c.outfit.unlockedThemes.length}/${Oe.length}`]].map(([f,p])=>`<button class="ward-tab ${e===f?"is-active":""}" data-action="wardrobe-tab" data-tab="${f}" role="tab" aria-selected="${e===f}">${p}</button>`).join("")}
  </div>`;let l="";if(e==="outfits")l=`<div class="outfit-grid">${Ke.map(f=>{const p=o.ownedOutfits.includes(f.id),k=o.outfit===f.id,$=c.coins<f.price;return`<div class="outfit-card ${k?"is-equipped":""} ${p?"":"is-unowned"}">
        <div class="outfit-art">${Re({...o,outfit:f.id},92,`outfit-${f.id}`)}</div>
        <div class="outfit-info">
          <div class="outfit-name-row"><b class="outfit-name">${f.name}</b>${k?'<span class="equipped-tag">ใส่อยู่</span>':p?'<span class="owned-tag">มีแล้ว</span>':""}</div>
          <p class="outfit-desc">${f.desc}</p>
        </div>
        <div class="outfit-foot">
          ${k?`<button class="btn btn-mint btn-sm" disabled>${d("check",15)} ใส่อยู่</button>`:p?`<button class="btn btn-primary btn-sm" data-action="outfit-equip" data-outfit="${f.id}">${d("hanger",15)} สวมใส่</button>`:`<button class="btn btn-primary btn-sm ${$?"is-poor":""}" data-action="outfit-buy" data-outfit="${f.id}">${d("coin",15)} ซื้อ ${f.price} เหรียญ</button>`}
          <span class="outfit-foot-note">${p?k?"ชุดปัจจุบัน":"พร้อมใส่ได้เลย":"ซื้อแล้วใส่ได้ทันที"}</span>
        </div>
      </div>`}).join("")}</div>`;else if(e==="look"){const f=(p,k,$,m)=>`<div class="swatch-row">${k.map((w,C)=>`<button class="swatch ${m} ${$===C?"is-active":""}" style="--c:${w.base};--c2:${w.dark??w.shade??w.base}" data-action="look-set" data-field="${p}" data-value="${C}" title="${w.name}" aria-label="${w.name}" aria-pressed="${$===C}"><span></span></button>`).join("")}</div>`;l=`<div class="look-panel">
      <div class="look-section">
        <div class="look-title">${d("heart",15)} สีผิว <span>${ie[o.skin]?.name??""}</span></div>
        ${f("skin",ie,o.skin,"swatch-skin")}
      </div>
      <div class="look-section">
        <div class="look-title">${d("sparkle",15)} สีผม <span>${re[o.hair]?.name??""}</span></div>
        ${f("hair",re,o.hair,"swatch-hair")}
      </div>
      <div class="look-section">
        <div class="look-title">${d("sparkle",15)} ทรงผม <span>${Ce[o.hairstyle]?.name??""}</span></div>
        <div class="style-row">${Ce.map(p=>`<button class="style-btn ${o.hairstyle===p.id?"is-active":""}" data-action="look-set" data-field="hairstyle" data-value="${p.id}" aria-pressed="${o.hairstyle===p.id}">
          <span class="style-ic">${p.id===0?"บ๊อบ":"หางม้า"}</span><b>${p.name}</b>${o.hairstyle===p.id?d("check",15):""}
        </button>`).join("")}</div>
      </div>
      <div class="look-section">
        <div class="look-title">${d("sparkle",15)} สีเสื้อ <span>${ae[o.shirt]?.name??""}</span></div>
        ${f("shirt",ae,o.shirt,"swatch-shirt")}
        <p class="look-foot-note">${d("info",14)} สีเสื้อจะโชว์เป็นเข็มกลัดบนชุดชาวสวนน้อย</p>
      </div>
    </div>`}else l=`<div class="theme-panel">
      <div class="theme-grid">${Oe.map(f=>{const p=o.unlockedThemes.includes(f.id),k=o.themeItem===f.id,$=$s(f.id),m=$?g[$].name:"";return`<div class="theme-card ${p?"":"is-locked"} ${k?"is-equipped":""}">
          <div class="theme-art">${U(f.id,62)}${p?"":`<span class="theme-lock">${d("lock",16)}</span>`}</div>
          <b class="theme-name">${f.name}</b>
          ${p?`<span class="theme-state">${k?"กำลังใส่อยู่":"ปลดล็อกแล้ว"}</span>
               <button class="btn ${k?"btn-ghost":"btn-primary"} btn-sm" data-action="${k?"theme-unequip":"theme-equip"}" data-item="${f.id}">${k?`${d("close",14)} ถอดออก`:`${d("hanger",14)} สวมใส่`}</button>`:`<span class="theme-hint">ปลูก “${m}” ครั้งแรกเพื่อปลดล็อก</span>
               <button class="btn btn-ghost btn-sm" disabled>${d("lock",14)} ยังไม่ปลดล็อก</button>`}
        </div>`}).join("")}</div>
      <div class="theme-unequip-row">
        ${o.themeItem?`<button class="btn btn-ghost btn-sm" data-action="theme-unequip">${d("close",14)} ถอดไอเทมธีมออก</button><span>ใส่ได้ทีละ 1 ชิ้นนะ</span>`:`<span>${d("info",14)} ยังไม่ได้สวมไอเทมธีม — ปลูกพืชสมมุติเพื่อปลดล็อกได้เลย</span>`}
      </div>
    </div>`;return`${r}
    <div class="modal-body wardrobe-body">
      <div class="ward-layout">
        ${a}
        <div class="ward-control">
          ${n}
          <div class="ward-panel">${l}</div>
        </div>
      </div>
    </div>`}function Es(e){switch(e){case"planted":return"คลิกแปลงว่าง เลือกเมล็ดในกระเป๋า แล้วกด “ปลูกเลย!” ถ้ามีของวิเศษหรือไอเทมธีมจะเลือกใส่ร่วมตอนนี้ก็ได้";case"watered":return"ต้นไม้ต้องรดน้ำ 2 ครั้ง: ครั้งแรกหลังปลูก แล้วพอโตได้ครึ่งทางจะหิวน้ำอีกครั้ง ค่อยรดครั้งที่ 2 จากนั้นรอสุกได้เลย";case"harvested":return"คลิกต้นที่สุกหรือกด “เก็บทั้งหมด” จะได้ผลผลิต เมล็ดคืน (พืชสวน 35% / พืชผสม 25%) และลุ้นเมล็ดกลายพันธุ์ถ้าปลูกชิดกัน";case"sold":return"เปิดร้านรับซื้อ ขายผลผลิตเป็นเหรียญ เอาเหรียญไปสุ่มตู้หรือซื้อของจากพ่อค้าเร่ต่อได้เลย";case"gacha":return"สุ่มครั้งละ 50 เหรียญ หรือ 10 ครั้ง 450 เหรียญ (ประหยัด 50) ถ้าสุ่ม 10 ครั้งแล้วยังไม่ได้ “หายาก” ขึ้นไป ครั้งสุดท้ายจะการันตีให้";case"collection":return"เปิดสมุดสะสม ดูได้ครบ 24 ช่อง แบ่งเป็นพืชสวน 8 / พืชผสม 8 / พืชสมมุติ 8 พร้อมสูตรว่าได้มาอย่างไร"}}function Gs(){const e={planted:"sprout",watered:"drop",harvested:"basket",sold:"coin",gacha:"capsule",collection:"book"},{done:o,total:t}=_t(c),s=ue.map((r,a)=>`<div class="help-step ${c.guide[r.key]?"is-done":""}">
    <span class="help-step-num">${c.guide[r.key]?d("check",14):a+1}</span>
    <div class="help-step-text"><b>${r.title}</b><span>${Es(r.key)}</span></div>
    <span class="help-step-ic">${d(e[r.key],22)}</span>
  </div>`).join("");return`${N("ช่วยเหลือ & ข้อมูลเกม","help","เล่นยังไงให้สนุก","สรุปวิธีเล่น สูตรผสม และข้อมูลต้นแบบเฟส 1 แบบอ่านจบในหน้าเดียว",`<span class="head-chip">${d("star",15)} ไกด์ ${o}/${t}</span>`)}
    <div class="modal-body help-body">
      <h3 class="help-h3">${d("sprout",18)} เริ่มต้นใน 6 ขั้น</h3>
      <div class="help-step-list">${s}</div>

      <h3 class="help-h3">${d("sparkle",18)} ผสมพันธุ์พืชได้ 3 วิธี</h3>
      <div class="help-methods">
        <div class="help-method">
          <span class="hm-ic hm-mixer">${d("mixer",28)}</span>
          <b>1. เครื่องผสมเมล็ด</b>
          <p>เอาเมล็ด 2 อย่างมาใส่เครื่อง ถูกสูตรปุ๊บได้เมล็ดพันธุ์ใหม่ปั๊บ! มี 3 สูตรให้ลอง (เช่น แครอท + เห็ดเรืองแสง)</p>
        </div>
        <div class="help-method">
          <span class="hm-ic hm-adj">${d("sparkle",28)}</span>
          <b>2. ปลูกชิดกันแล้วลุ้น</b>
          <p>ปลูกเมล็ด 2 ชนิดไว้ติดกัน พอสุกทั้งคู่แล้วเก็บเกี่ยว มีโอกาส 15% ต่อคู่ที่จะได้เมล็ดกลายพันธุ์ (มี 2 สูตร)</p>
        </div>
        <div class="help-method">
          <span class="hm-ic hm-theme">${d("star",28)}</span>
          <b>3. ของวิเศษ & ไอเทมธีม</b>
          <p>ตอนปลูกเลือกใส่ของประกอบได้: ของวิเศษได้พืชผสมสุดเท่ ส่วนไอเทมธีมได้ “พืชสมมุติ” ขำ ๆ และปลดล็อกไอเทมนั้นให้ตัวละครใส่นะ</p>
        </div>
      </div>

      <div class="help-card help-proto">
        <b>${d("info",17)} เกี่ยวกับต้นแบบเฟส 1</b>
        <ul>
          <li>ยังไม่มีเงินจริง บัญชีผู้เล่น ตลาดซื้อขาย หรือตู้ชุดกาชา — ทุกอย่างใช้เหรียญในเกมล้วน ๆ</li>
          <li>เกมเซฟอัตโนมัติในเบราว์เซอร์เครื่องนี้ (localStorage) ปิดแล้วเปิดใหม่ต้นไม้ยังโตต่อ โดยคิดเวลา offline ได้สูงสุด 8 ชั่วโมง</li>
          <li>ภาพวาดทั้งหมดเป็น SVG ออริจินัลของเกมนี้ และเพลงคาเฟ่เบา ๆ สังเคราะห์สดด้วย Web Audio ไม่มีไฟล์ภาพหรือเสียงจากที่อื่น</li>
          <li>ธีมหลักตอนนี้คือสวนค่ายกลางคืน ส่วนธีมอวกาศจะค่อย ๆ ตามมาในระยะถัดไป</li>
          <li>ชื่อ “ต้นลูฟี่” เป็นชื่อเล่นช่วงต้นแบบ ถ้าเปิดเกมจริงจะใช้ชื่อออริจินัลว่า “หน่อหมวกฟาง”</li>
        </ul>
      </div>

      <div class="reset-box">
        <div class="reset-text">
          <b>อยากเริ่มใหม่ตั้งแต่ต้น?</b>
          <span>ล้างเซฟในเครื่องนี้ แล้วกลับไปเริ่มด้วยเหรียญ 150 กับเมล็ดชุดแรก</span>
        </div>
        <button class="btn ${h.helpResetArmed?"btn-danger":"btn-ghost"} btn-md reset-btn" data-action="help-reset">
          ${h.helpResetArmed?`${d("trash",16)} กดอีกครั้งเพื่อล้างเซฟจริง ๆ`:`${d("refresh",16)} เริ่มเกมใหม่`}
        </button>
      </div>
    </div>`}function Vs(){const e=O.filter(l=>(c.seeds[l.id]??0)>0),o=O.filter(l=>(c.produce[l.id]??0)>0),t=me.filter(l=>(c.items[l.id]??0)>0),s=(l,f,p,k)=>`<section class="bag-section">
      <div class="bag-title"><b>${d(f,17)} ${l}</b><span>${p}</span></div>
      ${k}
    </section>`,r=e.length?`<div class="bag-grid">${e.map(l=>{const f=c.seeds[l.id]??0;return`<div class="bag-item"><span class="bag-art cat-${l.category}">${I(l.id,44)}</span><div class="bag-text"><b>${l.name}</b><span>${l.category==="garden"?"พืชสวน":"พืชผสม"} · โต ${l.growSec} วิ</span></div><span class="bag-qty">×${f}</span></div>`}).join("")}</div>`:`<p class="bag-empty">${d("info",14)} ไม่มีเมล็ดในกระเป๋าเลย</p>`,a=o.length?`<div class="bag-grid">${o.map(l=>{const f=c.produce[l.id]??0;return`<div class="bag-item"><span class="bag-art cat-${l.category}">${I(l.id,44)}</span><div class="bag-text"><b>${l.name}</b><span>ขายได้ ${l.sell} เหรียญ/ชิ้น</span></div><span class="bag-qty">×${f}</span></div>`}).join("")}</div>`:`<p class="bag-empty">${d("info",14)} ยังไม่มีผลผลิต — เก็บเกี่ยวก่อนแล้วค่อยมาดูใหม่นะ</p>`,n=t.length?`<div class="bag-grid">${t.map(l=>{const f=c.items[l.id]??0,p=l.kind==="theme"&&c.outfit.unlockedThemes.includes(l.id);return`<div class="bag-item"><span class="bag-art cat-item">${U(l.id,44)}</span><div class="bag-text"><b>${l.name}</b><span>${l.short}${p?" · ใส่ตัวได้แล้ว":" · ใช้ตอนปลูก"}</span></div><span class="bag-qty">×${f}</span></div>`}).join("")}</div>`:`<p class="bag-empty">${d("info",14)} ยังไม่มีของวิเศษหรือไอเทมธีม — ลองสุ่มตู้หรือแวะร้านพ่อค้าเร่ดูสิ</p>`;return`${N("กระเป๋าเดินทาง","bag","กระเป๋าของน้องต้นกล้า","ดูเมล็ด ผลผลิต และไอเทมประกอบที่มีอยู่ทั้งหมด · เมล็ดกับของจะถูกใช้ตอนปลูก",`<span class="head-chip">${d("bag",15)} เมล็ด ${Pt()} · ผลผลิต ${fe(c).count}</span>`)}
    <div class="modal-body bag-body">
      ${s("เมล็ดพันธุ์","bag",`${e.reduce((l,f)=>l+(c.seeds[f.id]??0),0)} เมล็ด`,r)}
      ${s("ผลผลิตในตะกร้า","basket",`${fe(c).count} ชิ้น · มูลค่า ${fe(c).value} เหรียญ`,a)}
      ${s("ของวิเศษ & ไอเทมธีม","sparkle",`${t.reduce((l,f)=>l+(c.items[f.id]??0),0)} ชิ้น`,n)}
      <p class="merchant-note">${d("info",14)} เมล็ดพืชสมมุติไม่ได้อยู่ในกระเป๋า เพราะได้จากการปลูกเมล็ดฐานพร้อมใส่ไอเทมธีมตอนปลูกแทน</p>
      <div class="bag-actions">
        <button class="btn btn-primary btn-md" data-action="open" data-modal="gacha">${d("capsule",18)} ไปตู้แคปซูล</button>
        <button class="btn btn-ghost btn-md" data-action="close-modal">ปิดกระเป๋า</button>
      </div>
    </div>`}function xe(){const e=Z("#overlayRoot");if(!e)return;const o=h.discoveryQueue[0];if(!o){e.innerHTML="";return}const t=g[o.cropId];if(!t){h.discoveryQueue.shift(),xe();return}const s=o.unlockedTheme?A[o.unlockedTheme]:null,r=h.discoveryQueue.length-1;e.innerHTML=`<div class="discovery-backdrop">
    <div class="discovery-card cat-${t.category}" role="dialog" aria-modal="true" aria-label="ค้นพบ ${ke(t.name)}">
      <div class="discovery-rays" aria-hidden="true"></div>
      <div class="discovery-inner">
        <div class="disc-eyebrow">${d("sparkle",17)} ค้นพบพืชใหม่! ${d("sparkle",17)}</div>
        <div class="disc-art-wrap">
          <div class="disc-art cat-${t.category}">${I(t.id,170)}</div>
        </div>
        <h2>${t.name}</h2>
        <div class="disc-rarity">${le(t.rarity)}${ot(t.rarity,17)}<span class="disc-cat">${de[t.category].name}</span></div>
        <p class="disc-flavor">“${t.flavor}”</p>
        <div class="disc-recipe">${d("sparkle",15)} <span>${Ve(t)}</span></div>
        ${s?`<div class="disc-unlock">
          <span class="disc-unlock-art">${U(s.id,56)}</span>
          <div><b>ปลดล็อกไอเทมธีม!</b><span>${s.name} — ใส่ได้แล้วในห้องแต่งตัว</span></div>
          <span class="disc-unlock-check">${d("check",18)}</span>
        </div>`:""}
        ${t.note?`<p class="disc-note">${d("info",14)} ${t.note}</p>`:""}
        <div class="disc-progress">${d("book",15)} สมุดสะสม <b>${c.discovered.length}/24</b> ชนิดแล้ว</div>
        <button class="btn btn-primary btn-lg disc-btn" data-action="discovery-next">${r>0?`ดูอันต่อไป (อีก ${r} ชนิด)`:"เจ๋งเลย!"} ${d("arrowRight",18)}</button>
      </div>
    </div>
  </div>`,requestAnimationFrame(()=>e.querySelector(".disc-btn")?.focus({preventScroll:!0}))}function xt(){if(Vt(c).length===0){y.sfx("click"),c.plots.some(o=>o.cropId)?M("ตอนนี้ต้นไม้กำลังโตชุ่มฉ่ำ ไม่มีต้นไหนหิวน้ำเลย",{kind:"info",icon:"drop"}):M("ยังไม่มีต้นไม้ในแปลง เริ่มจากคลิกแปลงว่างแล้วปลูกก่อนนะ",{kind:"info",icon:"sprout"});return}const e=es(c,Date.now());e<=0||(T(c),y.sfx("water"),M(`รดน้ำให้ ${e} ต้นแล้ว! ชุ่มฉ่ำกันถ้วนหน้า`,{kind:"success",icon:"drop",ms:2200}),S())}function Kt(e,o){const t=e.outcomes;if(!t.length)return;T(c),S();const s=new Map,r=new Map;let a=0;for(const p of t){s.set(p.cropName,(s.get(p.cropName)??0)+p.count),p.seedRefund&&(a+=1);for(const k of p.mutations)r.set(k,(r.get(k)??0)+1)}const n=[...s.entries()].map(([p,k])=>`${p}×${k}`).join(", "),l=t.length>1?`เก็บเกี่ยว ${t.length} ชนิด: `:"";if(y.sfx("harvest"),o){const p=o.left+o.width/2,k=o.top+o.height*.36;$e(p,k,`+${t[0].count} ${t[0].cropName}`,"float-harvest"),t[0].seedRefund&&$e(p+34,k+28,"+1 เมล็ด","float-seed")}M(`${l}${n}${a?` · คืนเมล็ด +${a}`:""}`,{kind:"success",icon:"basket",ms:3300}),r.size&&M(`กลายพันธุ์สำเร็จ! ได้เมล็ด ${[...r.entries()].map(([p,k])=>`${g[p]?.name??p}×${k}`).join(", ")}`,{kind:"reward",icon:"sparkle",ms:4200});const f=h.discoveryQueue.length>0;for(const p of t)p.firstDiscovery&&h.discoveryQueue.push({cropId:p.cropId,unlockedTheme:p.unlockedTheme});h.discoveryQueue.length&&(xe(),f||window.setTimeout(()=>{h.discoveryQueue.length&&y.sfx("discovery")},300))}function Lt(){const e=rs(c,Date.now());if(!e.outcomes.length){y.sfx("click"),c.plots.some(o=>o.cropId)?M("ยังไม่มีต้นไหนสุกเลย อีกนิดนึงนะ รดน้ำให้ครบ 2 ครั้งแล้วรอต่อได้เลย",{kind:"info",icon:"clock"}):M("ยังไม่มีต้นไม้ให้เก็บ เริ่มจากปลูกก่อนเลย!",{kind:"info",icon:"sprout"});return}Kt(e)}function Yt(){h.discoveryQueue.length&&(h.discoveryQueue.shift(),h.discoveryQueue.length?(y.sfx("discovery"),xe()):(xe(),y.sfx("success"),S()))}function _s(e){if(h.gacha.rolling)return;const o=e===1?z:oe;if(c.coins<o){y.sfx("error"),M(`เหรียญไม่พอ ต้องใช้ ${o} เหรียญ (มีอยู่ ${c.coins}) — ลองขายผลผลิตหรือทำตามไกด์ก่อนนะ`,{kind:"error",ms:3e3});return}const t=ls(c,e,Math.random);if(!t.ok){y.sfx("error"),M(t.reason,{kind:"error"});return}T(c),h.gacha.rolling=!0,h.gacha.results=null,h.gacha.mode=e,h.gacha.cost=t.cost,Ze(),S(),L();const s=t.results;pe=window.setTimeout(()=>{if(pe=null,h.activeModal!=="gacha"||!h.gacha.rolling)return;h.gacha.rolling=!1,h.gacha.results=s,at(),L();let r=0;for(const n of s)n.tier>r&&(r=n.tier);const a=s.some(n=>n.guaranteed);r===3?(y.sfx("legend"),ve(48),M("สุดยอด! ได้ของระดับตำนาน!",{kind:"reward",icon:"star",ms:3400})):r>=2?(y.sfx("gacha"),ve(28)):(y.sfx("gacha"),a&&ve(20))},e===10?1150:850)}function Be(e,o){let t=0,s=0;if(e===null){for(const n of O){const l=c.produce[n.id]??0;if(l<=0)continue;const f=vt(c,n.id,l);f.ok&&(t+=f.sold,s+=f.total)}if(t<=0){y.sfx("error"),M("ยังไม่มีผลผลิตให้ขายเลย ปลูกแล้วรอเก็บเกี่ยวก่อนนะ",{kind:"error"});return}}else{const n=c.produce[e]??0,l=vt(c,e,o?n:1);if(!l.ok){y.sfx("error"),M(l.reason,{kind:"error"});return}t=l.sold,s=l.total}T(c),y.sfx("coin"),S(),h.activeModal&&L(),_e(s);const r=e?g[e]?.name??"":"",a=e?`ขาย${r} ${t} ชิ้น`:`ขายผลผลิต ${t} ชิ้น`;M(`${a} ได้ +${s} เหรียญ!`,{kind:"success",icon:"coin",ms:2300})}function Ps(e){["plant","gacha","machine","merchant","sell","collection","wardrobe","help","bag"].includes(e)&&X(e)}function Ds(e,o){switch(e){case"open":Ps(o.dataset.modal??"");return;case"close-modal":nt();return;case"toggle-music":{c.musicOn=!c.musicOn,y.setMusic(c.musicOn),T(c),y.sfx("click"),at(),Wt(),M(c.musicOn?"เปิดเพลงค่ายกลางคืนแล้ว ♪":"ปิดเสียงแล้ว",{kind:"info",icon:c.musicOn?"soundOn":"soundOff",ms:1600});return}case"guide-hide":c.guide.hidden=!0,T(c),y.sfx("click"),Pe(),M("ซ่อนไกด์ไว้แล้ว กด “แสดงไกด์” ในการ์ดซ้ายมือได้ตลอดนะ",{kind:"info",ms:2200});return;case"guide-show":c.guide.hidden=!1,T(c),y.sfx("click"),Pe();return;case"guide-step":{const t=o.dataset.step;if(t==="planted"){const s=c.plots.findIndex(r=>!r.cropId);if(s<0){y.sfx("error"),M("แปลงเต็มทั้ง 8 ช่องแล้ว! เก็บเกี่ยวหรือรอต้นเดิมก่อนนะ",{kind:"info",icon:"sprout"});return}if(!rt().length){y.sfx("click"),M("ไม่มีเมล็ดในกระเป๋าแล้ว ไปสุ่มตู้แคปซูลหรือแวะร้านพ่อค้าเร่ก่อนนะ",{kind:"info",icon:"capsule"}),X("gacha");return}X("plant",s)}else t==="watered"?xt():t==="harvested"?Lt():t==="sold"?X("sell"):t==="gacha"?X("gacha"):t==="collection"&&X("collection");return}case"plot":{const t=Number(o.dataset.index),s=c.plots[t];if(!s)return;const r=Date.now(),a=o.getBoundingClientRect();if(!s.cropId){X("plant",t);return}if(Q(s)){const l=ss(c,t,r);l.outcomes.length&&Kt(l,a);return}if(ne(s)){const l=Qt(c,t,r);if(!l.ok){y.sfx("error"),M(l.reason,{kind:"error"});return}T(c),y.sfx("water");const f=g[l.cropId]?.name??"ต้นไม้";M(`${f} ได้ดื่มน้ำแล้ว! (${l.waterCount}/2)`,{kind:"success",icon:"drop",ms:1800}),$e(a.left+a.width/2,a.top+54,"+ น้ำ","float-water"),S();return}y.sfx("click");const n=g[s.cropId];M(`${n?.name??"ต้นไม้"} กำลังโต (${Math.round(je(s)*100)}%) — เหลืออีก ${it(s)} วิ`,{kind:"info",icon:"clock",ms:1700});return}case"water-all":xt();return;case"harvest-all":Lt();return;case"discovery-next":Yt();return;case"plant-pick-seed":h.plant.seedId=o.dataset.seed??null,h.plant.itemId=null,y.sfx("click"),L();return;case"plant-pick-item":{const t=o.dataset.item??null;h.plant.itemId=h.plant.itemId===t?null:t,y.sfx("click"),L();return}case"plant-confirm":{const{plotIndex:t,seedId:s,itemId:r}=h.plant;if(!s){y.sfx("error"),M("เลือกเมล็ดที่จะปลูกก่อนนะ",{kind:"error"});return}const a=ts(c,t,s,r,Date.now());if(!a.ok){y.sfx("error"),M(a.reason,{kind:"error"}),L();return}const n=g[a.finalId];T(c),h.activeModal=null,h.helpResetArmed=!1,Z("#modalRoot").innerHTML="",y.sfx("plant"),S();const l=document.querySelector(`.plot[data-index="${t}"]`);if(l){const f=l.getBoundingClientRect();$e(f.left+f.width/2,f.top+56,`${n.name} ลงดินแล้ว!`,"float-plant")}M(`ปลูกลงแปลงที่ ${t+1} แล้ว! ${a.usedItem?`ใช้ ${A[a.usedItem]?.name} → จะได้ ${n.name}`:"อย่าลืมคลิกต้นไม้เพื่อรดน้ำครั้งแรกด้วยนะ"}`,{kind:"success",icon:"sprout",ms:2600});return}case"gacha-pull":{const t=o.dataset.mode==="10"?10:1;_s(t);return}case"machine-slot":{const t=o.dataset.slot==="b"?"b":"a";h.machine.active=t,y.sfx("click"),L();return}case"machine-pick-seed":{const t=o.dataset.seed??"",s=g[t];if(!s||s.category==="mascot")return;if((c.seeds[t]??0)<1){y.sfx("error"),M("เมล็ดนี้หมดแล้ว รอเก็บเกี่ยวหรือไปสุ่มเพิ่มนะ",{kind:"error"}),L();return}const r=h.machine;r.result=null,r.active==="a"?(r.a=t,r.b||(r.active="b")):(r.b=t,r.a||(r.active="a")),y.sfx("click"),L();return}case"machine-reset":h.machine.a=null,h.machine.b=null,h.machine.active="a",h.machine.result=null,y.sfx("click"),L();return;case"machine-combine":{const t=h.machine,s=ps(c,t.a,t.b);if(!s.ok){y.sfx("error"),M(s.reason,{kind:"error",ms:2400});return}const r=g[s.resultId];t.a=null,t.b=null,t.active="a",t.result=s.resultId,T(c),y.sfx("craft"),ve(16),S(),L(),M(`ผสมสำเร็จ! ได้เมล็ด${r.name} ×1 ใส่กระเป๋าแล้ว`,{kind:"reward",icon:"sparkle",ms:3e3});return}case"merchant-buy":{const t=Number(o.dataset.slot),s=Date.now(),r=_(s);if(r!==h.merchantCycle){h.merchantCycle=r,y.sfx("error"),M("พ่อค้าเปลี่ยนของรอบใหม่แล้ว! ลองเลือกของรอบใหม่อีกครั้งนะ",{kind:"info",icon:"refresh"}),S(),L();return}const a=fs(c,r,t,s);if(!a.ok){y.sfx("error"),M(a.reason,{kind:"error"}),a.reason.includes("รอบใหม่")&&(S(),L());return}const n=a.offer,l=n.kind==="seed"?`เมล็ด${g[n.id]?.name??n.id}`:A[n.id]?.name??n.id;T(c),S(),L(),y.sfx("buy"),_e(-n.price),M(`ซื้อ${l} ×${n.qty} สำเร็จ! ของอยู่ในกระเป๋าแล้ว`,{kind:"success",icon:"cart",ms:2400});return}case"sell-one":Be(o.dataset.crop??null,!1);return;case"sell-all-one":Be(o.dataset.crop??null,!0);return;case"sell-all":Be(null,!0);return;case"collection-tab":{const t=o.dataset.tab;if(t!=="all"&&t!=="garden"&&t!=="hybrid"&&t!=="mascot")return;h.collection.tab=t;const s=t==="all"?O:Me[t],r=g[h.collection.selectedId];if(!r||t!=="all"&&r.category!==t){const a=s.find(n=>c.discovered.includes(n.id));h.collection.selectedId=(a??s[0]).id}y.sfx("click"),L();return}case"collection-select":{const t=o.dataset.crop??"";if(!g[t])return;h.collection.selectedId=t,y.sfx("click"),L();return}case"wardrobe-tab":{const t=o.dataset.tab;if(t!=="outfits"&&t!=="look"&&t!=="themes")return;h.wardrobe.tab=t,y.sfx("click"),L();return}case"outfit-equip":{const t=o.dataset.outfit??"",s=us(c,t);if(!s.ok){y.sfx("error"),M(s.reason,{kind:"error"});return}T(c),y.sfx("success"),M(`เปลี่ยนเป็น ${F[t]?.name??"ชุดใหม่"} แล้ว!`,{kind:"success",icon:"hanger",ms:1800}),S(),L();return}case"outfit-buy":{const t=o.dataset.outfit??"",s=F[t],r=hs(c,t);if(!r.ok){y.sfx("error"),M(r.reason,{kind:"error"});return}T(c),S(),L(),y.sfx("buy"),_e(-(s?.price??0)),M(`ซื้อและสวม ${s?.name??"ชุดใหม่"} เรียบร้อย! หล่อเลย`,{kind:"success",icon:"hanger",ms:2400});return}case"look-set":{const t=o.dataset.field,s=Number(o.dataset.value);if(t!=="skin"&&t!=="hair"&&t!=="hairstyle"&&t!=="shirt"||!Number.isFinite(s))return;ks(c,t,s),T(c),y.sfx("click"),Dt(),L();return}case"theme-equip":{const t=o.dataset.item??"",s=Mt(c,t);if(!s.ok){y.sfx("error"),M(s.reason,{kind:"error"});return}T(c),y.sfx("success"),M(`สวม ${A[t]?.name??"ไอเทมธีม"} แล้ว! เท่ไม่ไหว`,{kind:"success",icon:"hanger",ms:2e3}),S(),L();return}case"theme-unequip":{Mt(c,null),T(c),y.sfx("click"),S(),L();return}case"help-reset":{if(!h.helpResetArmed){h.helpResetArmed=!0,y.sfx("click"),L();return}Ze(),c=Bt(Date.now()),h.activeModal=null,h.plant={plotIndex:0,seedId:null,itemId:null},h.gacha={results:null,cost:0,rolling:!1,mode:1},h.machine={a:null,b:null,active:"a",result:null},h.collection={tab:"all",selectedId:"carrot"},h.wardrobe={tab:"outfits"},h.helpResetArmed=!1,h.discoveryQueue=[],h.merchantCycle=_(),ge=0,Le=h.merchantCycle,T(c),y.musicOn=c.musicOn,y.setMusic(c.musicOn),Z("#modalRoot").innerHTML="",Z("#overlayRoot").innerHTML="",y.sfx("open"),S(),M("เริ่มเกมใหม่เรียบร้อย! ขอให้สนุกกับสวนรอบใหม่นะ",{kind:"success",icon:"sprout",ms:3200});return}default:return}}document.addEventListener("click",e=>{const o=e.target;if(!o)return;const t=o.closest(".modal-backdrop");if(t&&o===t){y.unlock(),nt();return}const s=o.closest("[data-action]");s&&(s instanceof HTMLButtonElement&&s.disabled||(y.unlock(),Ds(s.dataset.action??"",s)))});document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(h.discoveryQueue.length){e.preventDefault(),Yt();return}h.activeModal&&(e.preventDefault(),nt())}});window.addEventListener("beforeunload",()=>{T(c)});document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&T(c)});let Le=_();function Fs(){const e=Date.now(),o=c.plots.map(n=>({sig:n.cropId?`${n.cropId}|${Ee(n)}|${Q(n)?1:0}|${ne(n)?1:0}`:"empty",ripe:Q(n)})),{thirst:t}=Ot(c,e);let s=!1;const r=[];if(c.plots.forEach((n,l)=>{if(!n.cropId)return;`${n.cropId}|${Ee(n)}|${Q(n)?1:0}|${ne(n)?1:0}`!==o[l].sig&&(s=!0),!o[l].ripe&&Q(n)&&r.push(l)}),s?Ft():c.plots.forEach((n,l)=>{if(!n.cropId)return;const f=document.querySelector(`[data-progress="${l}"]`);f&&(f.style.width=`${Math.round(je(n)*100)}%`);const p=document.querySelector(`[data-time="${l}"]`);p&&(p.textContent=`${it(n)} วิ`)}),t.length)if(t.length===1){const n=c.plots[t[0]].cropId?g[c.plots[t[0]].cropId]:null;M(`ต้น${n?.name??"ไม้"}หิวน้ำแล้ว! คลิกที่ต้นไม้เพื่อรดน้ำได้เลย`,{kind:"info",icon:"drop",ms:2400})}else M(`มี ${t.length} ต้นหิวน้ำแล้ว! กด “รดน้ำทั้งหมด” ได้เลย`,{kind:"info",icon:"drop",ms:2500});if(r.length)if(y.sfx("harvest"),r.length===1){const n=c.plots[r[0]].cropId?g[c.plots[r[0]].cropId]:null;M(`ต้น${n?.name??"ไม้"}สุกแล้ว! คลิกที่ต้นไม้หรือกด “เก็บทั้งหมด” ได้เลย`,{kind:"reward",icon:"basket",ms:2800})}else M(`${r.length} ต้นสุกแล้ว! พร้อมเก็บเกี่ยวกันเลย`,{kind:"reward",icon:"basket",ms:2800});const a=_(e);if(a!==Le)Le=a,h.merchantCycle=a,Nt(),h.activeModal==="merchant"&&L(),M("พ่อค้าเร่เปลี่ยนของรอบใหม่แล้ว! แวะไปดูได้เลย",{kind:"info",icon:"cart",ms:3e3});else{const n=st(et(e)),l=Z("#menuMerchantTimer");if(l&&(l.textContent=n),h.activeModal==="merchant"){const f=Z("#merchantCountdown"),p=Z("#merchantCountdownInline");f&&(f.textContent=n),p&&(p.textContent=n)}}ge+=1,ge>=20&&(ge=0,T(c))}S();Le=_();window.setInterval(Fs,250);!c.guide.planted&&c.stats.planted===0&&window.setTimeout(()=>{!h.activeModal&&!h.discoveryQueue.length&&M("ยินดีต้อนรับสู่ Grow Everything! เริ่มจากคลิกแปลงที่ 1 แล้วเลือกเมล็ดลงดินได้เลย",{kind:"info",icon:"sprout",ms:4200})},450);
