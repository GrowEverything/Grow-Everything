var Fo=Object.defineProperty;var Zo=(e,o,t)=>o in e?Fo(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var ee=(e,o,t)=>Zo(e,typeof o!="symbol"?o+"":o,t);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const a="#1b1435",So="#ffcf7a",Pe="#a9e8ff",Nt=(e,o,t,r,i,s)=>`<linearGradient id="${e}" x1="${o}" y1="${t}" x2="${r}" y2="${i}">${s.map(l=>`<stop offset="${l[0]}" stop-color="${l[1]}"${l[2]!==void 0?` stop-opacity="${l[2]}"`:""}/>`).join("")}</linearGradient>`,qe=(e,o,t,r,i,s,l)=>`<radialGradient id="${e}" cx="${o}" cy="${t}" r="${r}">${i.map(n=>`<stop offset="${n[0]}" stop-color="${n[1]}"${n[2]!==void 0?` stop-opacity="${n[2]}"`:""}/>`).join("")}</radialGradient>`,Z=(e,o,t,r,i=.22)=>`<circle cx="${e}" cy="${o}" r="${t}" fill="${r}" opacity="${(i*.26).toFixed(3)}"/><circle cx="${e}" cy="${o}" r="${(t*.68).toFixed(1)}" fill="${r}" opacity="${(i*.44).toFixed(3)}"/><circle cx="${e}" cy="${o}" r="${(t*.42).toFixed(1)}" fill="${r}" opacity="${(i*.8).toFixed(3)}"/>`,p=(e,o,t,r="#fff7cf",i=1)=>`<path d="M${e} ${o-t} Q${e+t*.17} ${o-t*.17} ${e+t} ${o} Q${e+t*.17} ${o+t*.17} ${e} ${o+t} Q${e-t*.17} ${o+t*.17} ${e-t} ${o} Q${e-t*.17} ${o-t*.17} ${e} ${o-t}Z" fill="${r}" opacity="${i}"/>`,F=(e=60,o=111,t=31,r="#4c3a6b")=>`<ellipse cx="${e}" cy="${o+3}" rx="${(t+8).toFixed(1)}" ry="${(t*.22).toFixed(1)}" fill="#080a24" opacity=".42"/><ellipse cx="${e}" cy="${o}" rx="${t}" ry="${(t*.245).toFixed(1)}" fill="#2a1f46" stroke="${a}" stroke-width="2.8"/><path d="M${(e-t*.68).toFixed(1)} ${(o-1.6).toFixed(1)} Q${e} ${(o-t*.34).toFixed(1)} ${(e+t*.68).toFixed(1)} ${(o-1.6).toFixed(1)}" stroke="${r}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="${(e-t*.42).toFixed(1)}" cy="${(o+1).toFixed(1)}" r="1.3" fill="${r}" opacity=".8"/><circle cx="${(e+t*.3).toFixed(1)}" cy="${(o+2.2).toFixed(1)}" r="1.1" fill="${r}" opacity=".7"/><circle cx="${(e+t*.52).toFixed(1)}" cy="${(o-.4).toFixed(1)}" r="1" fill="${So}" opacity=".55"/>`,w=(e,o,t,r,i,s,l={})=>{const n=l.sw??3,h=l.vein??"#f2ffd8",$=`M0 ${(-t*.1).toFixed(1)} Q${(-r*.08).toFixed(1)} ${(-t*.5).toFixed(1)} 0 ${(-t*.9).toFixed(1)}`;return`<g transform="translate(${e} ${o}) rotate(${i})"><path d="M0 0 C${(-r).toFixed(1)} ${(-t*.3).toFixed(1)} ${(-r*.82).toFixed(1)} ${(-t*.76).toFixed(1)} 0 ${(-t).toFixed(1)} C${(r*.84).toFixed(1)} ${(-t*.76).toFixed(1)} ${(r*1.04).toFixed(1)} ${(-t*.32).toFixed(1)} 0 0Z" fill="${s}" stroke="${l.stroke??a}" stroke-width="${n}" stroke-linejoin="round"/><path d="${$}" stroke="${h}" stroke-opacity=".62" stroke-width="${Math.max(1.5,t*.045).toFixed(1)}" fill="none" stroke-linecap="round"/>`+(l.veins===!1?"":`<path d="M${(-r*.5).toFixed(1)} ${(-t*.42).toFixed(1)} Q${(-r*.24).toFixed(1)} ${(-t*.5).toFixed(1)} ${(-r*.07).toFixed(1)} ${(-t*.62).toFixed(1)} M${(r*.48).toFixed(1)} ${(-t*.4).toFixed(1)} Q${(r*.24).toFixed(1)} ${(-t*.5).toFixed(1)} ${(r*.07).toFixed(1)} ${(-t*.64).toFixed(1)}" stroke="${h}" stroke-opacity=".34" stroke-width="1.5" fill="none" stroke-linecap="round"/>`)+(l.hi==="none"?"":`<path d="M${(-r*.56).toFixed(1)} ${(-t*.34).toFixed(1)} Q${(-r*.42).toFixed(1)} ${(-t*.68).toFixed(1)} ${(-r*.1).toFixed(1)} ${(-t*.85).toFixed(1)}" stroke="${l.hi??"#ffffff"}" stroke-opacity=".4" stroke-width="2.1" fill="none" stroke-linecap="round"/>`)+"</g>"},ft=(e,o,t=1,r="#d9fbff")=>`<g transform="translate(${e} ${o}) scale(${t})"><path d="M0 -5 C2.6 -1.6 4 0.6 3.4 2.6 C2.8 4.6 0.8 5.4 -0.6 5.2 C-2.8 4.8 -4 2.6 -3.4 0.4 C-2.8 -1.4 -1.2 -3 0 -5Z" fill="${r}" fill-opacity=".78" stroke="${a}" stroke-width="1.6"/><ellipse cx="-1.3" cy="0.4" rx="0.9" ry="1.6" fill="#ffffff" opacity=".95" transform="rotate(24 -1.3 0.4)"/><circle cx="1.2" cy="2.6" r="0.7" fill="#ffffff" opacity=".7"/></g>`,G=(e,o,t={})=>{const r=t.rx??8.4,i=t.ry??10,s=t.hi??"#c5fff2",l=t.mid??"#2ad0bb",n=t.lo??"#0b6f92",h=t.lash??2.7,$=t.look??0;return`<g><ellipse cx="${e}" cy="${o}" rx="${r.toFixed(1)}" ry="${(i+.7).toFixed(1)}" fill="#1d1738" stroke="${a}" stroke-width="1.7"/><ellipse cx="${(e+$).toFixed(1)}" cy="${(o+i*.08).toFixed(1)}" rx="${(r*.8).toFixed(1)}" ry="${(i*.82).toFixed(1)}" fill="${l}"/><ellipse cx="${(e+$).toFixed(1)}" cy="${(o-i*.2).toFixed(1)}" rx="${(r*.7).toFixed(1)}" ry="${(i*.5).toFixed(1)}" fill="${n}" opacity=".78"/><ellipse cx="${(e+$).toFixed(1)}" cy="${(o+i*.42).toFixed(1)}" rx="${(r*.56).toFixed(1)}" ry="${(i*.36).toFixed(1)}" fill="${s}" opacity=".92"/><ellipse cx="${(e+$).toFixed(1)}" cy="${(o+i*.1).toFixed(1)}" rx="${(r*.33).toFixed(1)}" ry="${(i*.42).toFixed(1)}" fill="#0e0a22"/><circle cx="${(e-r*.32+$).toFixed(1)}" cy="${(o-i*.4).toFixed(1)}" r="${(r*.3).toFixed(1)}" fill="#ffffff"/><circle cx="${(e+r*.33+$).toFixed(1)}" cy="${(o+i*.34).toFixed(1)}" r="${(r*.15).toFixed(1)}" fill="#ffffff" opacity=".92"/><circle cx="${(e+r*.08+$).toFixed(1)}" cy="${(o-i*.52).toFixed(1)}" r="${(r*.1).toFixed(1)}" fill="${s}"/><path d="M${(e-r*1.1).toFixed(1)} ${(o-i*.18).toFixed(1)} Q${(e-r*.72).toFixed(1)} ${(o-i*1.24).toFixed(1)} ${(e-r*.04).toFixed(1)} ${(o-i*1.1).toFixed(1)} Q${(e+r*.72).toFixed(1)} ${(o-i*1.16).toFixed(1)} ${(e+r*1.08).toFixed(1)} ${(o-i*.22).toFixed(1)}" stroke="${a}" stroke-width="${h}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${(e-r*1.06).toFixed(1)} ${(o-i*.2).toFixed(1)} L${(e-r*1.42).toFixed(1)} ${(o-i*.58).toFixed(1)}" stroke="${a}" stroke-width="${(h*.86).toFixed(1)}" stroke-linecap="round"/><path d="M${(e-r*.55).toFixed(1)} ${(o+i*.96).toFixed(1)} Q${e} ${(o+i*1.14).toFixed(1)} ${(e+r*.55).toFixed(1)} ${(o+i*.92).toFixed(1)}" stroke="${a}" stroke-width="${(h*.62).toFixed(1)}" fill="none" stroke-linecap="round" opacity=".85"/>`+(t.lid===!1?"":`<path d="M${(e-r*.86).toFixed(1)} ${(o-i*1.42).toFixed(1)} Q${(e-r*.1).toFixed(1)} ${(o-i*1.78).toFixed(1)} ${(e+r*.74).toFixed(1)} ${(o-i*1.38).toFixed(1)}" stroke="${a}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/>`)+"</g>"},Ee=(e,o,t=1,r={})=>{const i=r.rx??8.2,s=r.ry??9.6,l=r.hi??"#fff2a8",n=r.mid??"#ff9d2e",h=r.lo??"#9a3a12";return`<g><ellipse cx="${e}" cy="${o}" rx="${i.toFixed(1)}" ry="${(s+.6).toFixed(1)}" fill="#1d1738" stroke="${a}" stroke-width="1.7"/><ellipse cx="${e}" cy="${o+s*.1}" rx="${(i*.8).toFixed(1)}" ry="${(s*.8).toFixed(1)}" fill="${n}"/><ellipse cx="${e}" cy="${o-s*.2}" rx="${(i*.7).toFixed(1)}" ry="${(s*.46).toFixed(1)}" fill="${h}" opacity=".75"/><ellipse cx="${e}" cy="${o+s*.42}" rx="${(i*.55).toFixed(1)}" ry="${(s*.34).toFixed(1)}" fill="${l}" opacity=".95"/><ellipse cx="${e}" cy="${o+s*.08}" rx="${(i*.36).toFixed(1)}" ry="${(s*.44).toFixed(1)}" fill="#0e0a22"/><circle cx="${(e-i*.34).toFixed(1)}" cy="${(o-s*.38).toFixed(1)}" r="${(i*.28).toFixed(1)}" fill="#ffffff"/><circle cx="${(e+i*.32).toFixed(1)}" cy="${(o+s*.32).toFixed(1)}" r="${(i*.14).toFixed(1)}" fill="#ffffff"/><path d="M${(e-i*1.16).toFixed(1)} ${(o-s*.5).toFixed(1)} L${(e-i*.2).toFixed(1)} ${(o-s*1.06).toFixed(1)} Q${(e+i*.72).toFixed(1)} ${(o-s*1.2).toFixed(1)} ${(e+i*1.1).toFixed(1)} ${(o-s*.36).toFixed(1)}" stroke="${a}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="scale(${t} 1) translate(${t===1?0:-e*2} 0)"/></g>`},Q=(e,o,t=7,r=4,i=.55)=>`<ellipse cx="${e}" cy="${o}" rx="${t}" ry="${r}" fill="url(#ge2-blush)"/><path d="M${e-t*.45} ${o+r*.4} l${t*.22} ${-r*.5} M${e-t*.05} ${o+r*.45} l${t*.22} ${-r*.55} M${e+t*.35} ${o+r*.38} l${t*.2} ${-r*.45}" stroke="#ff5f7e" stroke-width="1.3" stroke-linecap="round" opacity="${i+.12}"/>`;qe("ge2-blush",.5,.5,.5,[[0,"#ff7d95",.78],[1,"#ff7d95",0]]);const ge=(e,o,t,r)=>`<path d="M${e-t} ${o-r*.12} Q${e} ${o+r*.1} ${e+t} ${o-r*.12} Q${e+t*.86} ${o+r} ${e} ${o+r} Q${e-t*.86} ${o+r} ${e-t} ${o-r*.12}Z" fill="#4d1736" stroke="${a}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${e-t*.52} ${o+r*.52} Q${e} ${o+r*.22} ${e+t*.52} ${o+r*.52} Q${e+t*.3} ${o+r*.94} ${e} ${o+r*.94} Q${e-t*.3} ${o+r*.94} ${e-t*.52} ${o+r*.52}Z" fill="#ff8fa3"/><path d="M${e-t*.42} ${o+r*.02} L${e-t*.26} ${o+r*.22} L${e-t*.12} ${o+r*.02}Z" fill="#fff8ee" stroke="${a}" stroke-width="1.4" stroke-linejoin="round"/>`,To=(e,o,t,r=2.6)=>`<path d="M${e-t} ${o-t*.16} Q${e} ${o+t*.86} ${e+t} ${o-t*.16}" stroke="${a}" stroke-width="${r}" fill="none" stroke-linecap="round"/>`,Fe=(e,o,t,r=2.4)=>`<path d="M${e-t} ${o} Q${e-t*.5} ${o+t*.72} ${e} ${o} Q${e+t*.5} ${o+t*.72} ${e+t} ${o}" stroke="${a}" stroke-width="${r}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,Yt=(e,o,t,r,i=5)=>{const s=[];for(let l=0;l<i*2;l++){const n=l%2===0?t:r,h=Math.PI/i*l-Math.PI/2;s.push(`${(e+Math.cos(h)*n).toFixed(1)},${(o+Math.sin(h)*n).toFixed(1)}`)}return s.join(" ")},c=e=>`url(#ge2-${e})`,De={hi:"#d8fff2",mid:"#2ad0bb",lo:"#0b6f92"},dt={hi:"#dcffd8",mid:"#4fd47a",lo:"#147a58"},U={hi:"#fff3b0",mid:"#ffb02e",lo:"#9a4a10"},Ne={hi:"#f0e4ff",mid:"#a98bff",lo:"#4f36b8"},pt={hi:"#e4fbff",mid:"#6fd8ff",lo:"#2a6fd0"},Wt={hi:"#fffbe0",mid:"#ffd84d",lo:"#c27a14"},Me=e=>`${F(60,112,19)}
  ${Z(60,94,24,"#ffe6a0",.14)}
  <path d="M60 112 C60 104 60 98 60 92" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M60 112 C60 104 60 98 60 92" stroke="${e.stem??"#3f9a58"}" stroke-width="3.6" stroke-linecap="round" fill="none"/>
  ${w(60,97,27,11,-56,c(e.a))}
  ${w(60,96,25,10.5,52,c(e.b))}
  ${w(60,94,13,5.5,-4,c(e.bud),{sw:2.4})}
  ${p(86,76,3.4,"#fff3c4",.85)}${p(33,86,2.6,"#fff3c4",.7)}`,ve=e=>`${F(60,112,24)}
  <path d="M60 112 C58 100 62 88 61 76" stroke="${a}" stroke-width="7.6" stroke-linecap="round" fill="none"/>
  <path d="M60 112 C58 100 62 88 61 76" stroke="${e.stem??"#3f9a58"}" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M58 101 C56 96 55 91 55 86" stroke="${e.hi??"#a8f0a8"}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>
  ${w(59,100,30,12.5,-62,c(e.a))}
  ${w(61,99,28,12,58,c(e.b))}
  ${w(61,88,24,10,-42,c(e.b))}
  ${w(61,86,22,9.5,40,c(e.a))}
  ${w(61,78,15,6.5,2,c(e.bud),{sw:2.4})}
  ${p(90,66,3.6,"#fff3c4",.9)}${p(28,84,2.8,"#fff3c4",.7)}`,Ce=(e,o={})=>{const t=o.rx??10.5,r=o.ry??13,i=o.cx??62,s=o.cy??54,l=s+r;return`${F(60,112,28)}
  ${Z(i,s,30,"#ffe6a0",.16)}
  <path d="M60 112 C57 100 63 86 62 72" stroke="${a}" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M60 112 C57 100 63 86 62 72" stroke="${e.stem??"#3f9a58"}" stroke-width="4.4" stroke-linecap="round" fill="none"/>
  <path d="M58 102 C56 96 56 90 57 84" stroke="${e.hi??"#a8f0a8"}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>
  ${w(58,101,32,13.5,-64,c(e.a))}
  ${w(62,100,30,12.5,60,c(e.b))}
  ${w(61,86,25,10.5,-48,c(e.b))}
  ${w(62,84,23,10,46,c(e.a))}
  <path d="M${i} ${s} C${i+t*1.02} ${s-r*.5} ${i+t} ${s+r*.42} ${i} ${l} C${i-t} ${s+r*.42} ${i-t*1.02} ${s-r*.5} ${i} ${s} Z" fill="${c(e.bud)}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M${i-t*.52} ${s-r*.28} C${i-t*.82} ${s} ${i-t*.74} ${s+r*.36} ${i-t*.34} ${s+r*.68}" stroke="#ffffff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".6"/>
  <circle cx="${i+t*.42}" cy="${s+r*.28}" r="${(t*.14).toFixed(1)}" fill="#ffffff" opacity=".5"/>
  ${w(i,l-2,17,7,-54,c(e.b),{sw:2.8})}
  ${w(i,l-2,17,7,52,c(e.a),{sw:2.8})}
  ${w(i,l,14,6,4,c(e.b),{sw:2.6})}
  <g opacity=".9">
    <path d="M${i-5.2} ${s+.5} Q${i-2.6} ${s+3.4} ${i} ${s+.5} Q${i+2.6} ${s+3.4} ${i+5.2} ${s+.5}" stroke="${a}" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${i-1.6} ${s+5.6} Q${i} ${s+7.2} ${i+1.6} ${s+5.6}" stroke="${a}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <ellipse cx="${i-8.4}" cy="${s+5.2}" rx="3" ry="1.8" fill="#ff7d95" opacity=".55"/>
    <ellipse cx="${i+8.4}" cy="${s+5.2}" rx="3" ry="1.8" fill="#ff7d95" opacity=".55"/>
  </g>
  ${o.extra??""}
  ${p(92,62,3.8,"#fff3c4",.9)}${p(26,58,2.8,"#fff3c4",.75)}`},Ao=(e,o,t=60,r=46,i=1)=>`${[-66,-32,2,34,68].map((s,l)=>w(t,r+2,(l%2?21:24)*i,8.6*i,s,c(l%2?o:e),{sw:2.7})).join("")}
  <path d="M${t} ${r+2} C${t-1} ${r-7} ${t+4} ${r-11} ${t+7} ${r-16}" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M${t} ${r+2} C${t-1} ${r-7} ${t+4} ${r-11} ${t+7} ${r-16}" stroke="#4aa85c" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,E=(e,o,t,r="#ffe27a",i=1)=>{const s=[];for(let l=0;l<8;l++){const n=l%2===0?t:t*.36,h=Math.PI/4*l-Math.PI/2;s.push(`${(e+Math.cos(h)*n).toFixed(1)},${(o+Math.sin(h)*n).toFixed(1)}`)}return`<polygon points="${s.join(" ")}" fill="${r}" opacity="${i}"/>`},Ye=e=>`${F(60,112,30)}
  ${e.glow?Z(60,66,58,e.glow,.28):""}
  ${e.back??""}
  ${e.leaves===!1?"":`${w(56,50,36,12,-36,c(e.leafA))}
  ${w(62,48,41,12.5,-6,c(e.leafB))}
  ${w(67,50,34,11.5,32,c(e.leafA))}`}
  <g transform="rotate(2 60 90)">
    <path d="M36 62 C34 46 46 40 60 40 C74 40 86 46 84 62 C82 80 72 100 63 114 C61 117 58 117 56 113 C46 98 38 80 36 62 Z" fill="${c(e.body)}" stroke="${a}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M75 48 C83 56 84 68 81 80 C78 94 70 104 64 112 C72 100 77 82 76 64 Z" fill="#7a3510" opacity=".3"/>
    <path d="M45 55 C43 68 47 84 55 99" stroke="#fff6dc" stroke-width="4" fill="none" stroke-linecap="round" opacity=".62"/>
    <path d="M79 68 C77 82 71 96 64 106" stroke="${Pe}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>
    <path d="M44 72 Q50 75 54 74 M77 78 Q71 80 67 79 M49 88 Q55 90 58 89 M71 94 Q65 96 62 95" stroke="#b85417" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M38 80 C28 79 23 71 25 64 C32 66 38 72 40 78 Z" fill="${c(e.body)}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M83 80 C93 79 98 71 96 64 C89 66 83 72 81 78 Z" fill="${c(e.body)}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/>
    ${G(51,67,{rx:7.6,ry:9.4,...e.eye,lash:2.9})}
    ${G(71,67,{rx:7.6,ry:9.4,...e.eye,lash:2.9})}
    ${Q(42.5,80,5.6,3.2)}${Q(79.5,80,5.6,3.2)}
    ${e.mouth??Fe(61,79,5.6)}
  </g>
  ${e.leaves===!1?"":w(61,49,17,7,8,c(e.leafB),{sw:2.6})}
  ${ft(80,96,.7)}
  ${e.sparkles===!1?"":`${p(22,44,4.2,"#fff3c4")}${p(98,34,3.4,"#ffffff",.9)}`}
  ${e.front??""}`,ht=e=>`${F(60,112,35)}
  ${e.glow?Z(60,72,58,e.glow,.24):""}
  ${e.back??""}
  <path d="M58 112 C54 98 56 82 58 66" stroke="${a}" stroke-width="7.6" fill="none" stroke-linecap="round"/>
  <path d="M58 112 C54 98 56 82 58 66" stroke="#3f9a58" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${e.hideLeaves?"":`${w(48,92,30,13,-66,c(e.leafA))}
  ${w(86,94,28,12.5,62,c(e.leafB))}
  ${w(38,102,22,9.5,-74,c(e.leafB))}
  ${w(92,103,21,9,72,c(e.leafA))}`}
  <circle cx="93" cy="87" r="13.5" fill="${c(e.body)}" stroke="${a}" stroke-width="3.4"/>
  <ellipse cx="88" cy="81" rx="3.4" ry="2.2" fill="#fff" opacity=".6" transform="rotate(-30 88 81)"/>
  ${[0,72,144,216,288].map(o=>`<ellipse cx="93" cy="74.5" rx="3.4" ry="6.4" fill="${c(e.leafA)}" stroke="${a}" stroke-width="2" transform="rotate(${o} 93 76)"/>`).join("")}
  <path d="M60 43 C82 41 99 56 97 77 C95 97 79 109 60 109 C41 109 25 97 23 77 C21 56 38 41 60 43 Z" fill="${c(e.body)}" stroke="${a}" stroke-width="3.8" stroke-linejoin="round"/>
  <path d="M85 53 C98 63 101 84 89 98 C93 84 93 66 84 55 Z" fill="#7c1028" opacity=".5"/>
  <path d="M100 79 C98 92 90 101 80 106" stroke="${Pe}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".4"/>
  <path d="M44 51 C38 62 36 76 38 88" stroke="#ff9aa0" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".35"/>
  <ellipse cx="42" cy="64" rx="9" ry="14" fill="#ffffff" opacity=".34" transform="rotate(26 42 64)"/>
  <ellipse cx="37.5" cy="58" rx="3" ry="5" fill="#ffffff" opacity=".7" transform="rotate(26 37.5 58)"/>
  ${e.calyx??Ao(e.leafA,e.leafB,60,46)}
  ${e.sharp?`${Ee(48,72,1,{rx:8,ry:9.8,...e.eye})}${Ee(72,72,-1,{rx:8,ry:9.8,...e.eye})}`:`${G(48,72,{rx:8.4,ry:10.2,...e.eye,lash:3})}${G(72,72,{rx:8.4,ry:10.2,...e.eye,lash:3})}`}
  ${Q(38,84,6.4,3.6)}${Q(82,84,6.4,3.6)}
  ${e.mouth??ge(60,84,7,5.4)}
  ${ft(85,74,.8)}
  ${p(15,44,4.2,"#fff3c4")}${p(105,48,3.2,"#ffffff",.9)}
  ${e.front??""}`,$t=e=>`${F(60,112,30)}
  ${e.glow?Z(60,70,54,e.glow,.28):""}
  ${e.back??""}
  ${w(36,58,28,11.5,-66,c(e.leafA))}
  ${w(84,58,28,11.5,64,c(e.leafB))}
  <path d="M32 63 C30 47 44 41 60 45 C76 41 90 47 88 63 C86 85 70 105 63 114 C61 117 58 117 56 114 C48 103 34 85 32 63 Z" fill="${c(e.body)}" stroke="${a}" stroke-width="3.8" stroke-linejoin="round"/>
  <path d="M80 52 C88 64 84 84 68 104 C76 90 80 72 77 58 Z" fill="#7c0f30" opacity=".42"/>
  <path d="M86 66 C84 84 72 102 62 112" stroke="${Pe}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".4"/>
  <path d="M42 60 C39 72 44 88 52 99" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>
  <ellipse cx="42" cy="57" rx="5.4" ry="3.2" fill="#fff" opacity=".72" transform="rotate(-26 42 57)"/>
  ${[[36,74,-24],[84,74,22],[38,89,-14],[82,89,14],[47,102,-10],[73,102,10],[60,108,0]].map(([o,t,r])=>`<ellipse cx="${o}" cy="${t}" rx="1.5" ry="2.5" fill="#ffe08a" stroke="#9a6a14" stroke-width=".7" transform="rotate(${r} ${o} ${t})"/>`).join("")}
  ${e.crown??`${w(60,51,24,9.5,-64,c(e.leafA),{sw:2.8})}${w(60,51,24,9.5,62,c(e.leafB),{sw:2.8})}${w(60,50,21,8.5,-30,c(e.leafB),{sw:2.8})}${w(60,50,21,8.5,28,c(e.leafA),{sw:2.8})}${w(60,50,19,8,0,c(e.leafA),{sw:2.8})}`}
  ${e.happy?`<path d="M40 76 Q44.5 70 49 76" stroke="${a}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M71 76 Q75.5 70 80 76" stroke="${a}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M41 75 L38 72 M79 75 L82 72" stroke="${a}" stroke-width="2.4" stroke-linecap="round"/>`:`${G(49,75,{rx:8,ry:9.8,...e.eye,lash:3})}${G(71,75,{rx:8,ry:9.8,...e.eye,lash:3})}`}
  ${Q(40,86,6.2,3.6)}${Q(80,86,6.2,3.6)}
  ${e.mouth??ge(60,86,6.4,5)}
  ${ft(86,64,.7)}
  ${p(15,46,4.2,"#fff3c4")}${p(105,50,3.2,"#ffffff",.9)}
  ${e.front??""}`,We=e=>`${F(60,112,42)}
  ${e.glow?Z(60,82,60,e.glow,.26):""}
  ${e.back??""}
  ${e.noVine?"":`<path d="M88 62 C96 52 108 58 104 68 C101 74 94 72 96 65" stroke="${a}" stroke-width="5.4" fill="none" stroke-linecap="round"/>
  <path d="M88 62 C96 52 108 58 104 68 C101 74 94 72 96 65" stroke="${e.stemColor??"#58b06a"}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`}
  ${w(24,102,32,13.5,-74,c(e.leafA))}
  ${w(96,102,32,13.5,72,c(e.leafB))}
  <ellipse cx="34" cy="84" rx="22" ry="27" fill="${c(e.side)}" stroke="${a}" stroke-width="3.8"/>
  <ellipse cx="86" cy="84" rx="22" ry="27" fill="${c(e.side)}" stroke="${a}" stroke-width="3.8"/>
  <ellipse cx="34" cy="84" rx="21.4" ry="26.4" fill="${c(e.body)}" opacity=".4"/>
  <ellipse cx="86" cy="84" rx="21.4" ry="26.4" fill="${c(e.body)}" opacity=".4"/>
  <ellipse cx="34" cy="88" rx="12" ry="17" fill="#4a1c08" opacity=".18"/>
  <ellipse cx="86" cy="88" rx="12" ry="17" fill="#4a1c08" opacity=".22"/>
  <ellipse cx="60" cy="84" rx="28.5" ry="28" fill="${c(e.body)}" stroke="${a}" stroke-width="3.8"/>
  <path d="M46 63 C40 75 40 95 47 107" stroke="#8f3a10" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>
  <path d="M74 63 C80 75 80 95 73 107" stroke="#8f3a10" stroke-width="2.4" fill="none" opacity=".42" stroke-linecap="round"/>
  <path d="M60 58 C56 74 56 96 60 110" stroke="#fff1c4" stroke-width="2" fill="none" opacity=".26" stroke-linecap="round"/>
  <ellipse cx="32" cy="70" rx="5" ry="9.5" fill="#fff" opacity=".38" transform="rotate(18 32 70)"/>
  <ellipse cx="51" cy="64" rx="4.6" ry="8" fill="#fff" opacity=".4" transform="rotate(16 51 64)"/>
  ${e.sparkles===!1?"":'<path d="M72 54 L76 58 M82 64 L85 69" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".4"/>'}
  <path d="M53 57 C51 49 56 43 62 41 L69 43 C64 49 64 53 67 58 C62 62 58 62 53 57 Z" fill="${c(e.stem??"g-leaf")}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/>
  ${e.stemTop??""}
  ${e.face??`${e.sharp?`${Ee(50,83,1,{rx:7,ry:8.6,...e.eye??{hi:"#d8fff2",mid:"#2ad0bb",lo:"#0b6f92"}})}${Ee(70,83,-1,{rx:7,ry:8.6,...e.eye??{hi:"#d8fff2",mid:"#2ad0bb",lo:"#0b6f92"}})}`:`${G(50,83,{rx:7.4,ry:9.2,...e.eye??{hi:"#d8fff2",mid:"#2ad0bb",lo:"#0b6f92"},lash:2.8})}${G(70,83,{rx:7.4,ry:9.2,...e.eye??{hi:"#d8fff2",mid:"#2ad0bb",lo:"#0b6f92"},lash:2.8})}`}
    ${Q(41,93,5.6,3.2)}${Q(79,93,5.6,3.2)}
    ${ge(60,92,6.6,5.2)}`}
  ${e.front??""}
  ${e.sparkles===!1?"":`${p(14,50,4.2,"#fff3c4")}${p(106,54,3.2,"#ffffff",.9)}`}`,Ho=(e,o)=>`${F(60,112,32)}
  <path d="M60 112 C56 102 62 92 60 80" stroke="${a}" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M60 112 C56 102 62 92 60 80" stroke="#4f9a54" stroke-width="4.4" stroke-linecap="round" fill="none"/>
  <path d="M88 94 C100 88 104 74 96 68" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M88 94 C100 88 104 74 96 68" stroke="#58b06a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  ${w(44,100,32,14,-66,c(e))}
  ${w(76,100,30,13,62,c(o))}
  ${w(58,88,22,9.5,-42,c(o))}
  <circle cx="60" cy="74" r="13" fill="${c("g-leaf-lime")}" stroke="${a}" stroke-width="3.2"/>
  ${[0,60,120,180,240,300].map(t=>`<ellipse cx="60" cy="58" rx="5.6" ry="12" fill="${c("g-leaf-gold")}" stroke="${a}" stroke-width="2.6" transform="rotate(${t} 60 68)"/>`).join("")}
  <circle cx="60" cy="68" r="7.5" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="2.6"/>
  <circle cx="58" cy="66" r="2" fill="#fff" opacity=".8"/>
  ${p(88,52,3.6,"#fff3c4")}`,Ke=(e,o)=>({0:`${F(60,112,19)}<path d="M60 112 C60 104 60 98 60 92" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M60 112 C60 104 60 98 60 92" stroke="#4f9a54" stroke-width="3.6" stroke-linecap="round" fill="none"/>${w(60,97,28,12,-58,c(e))}${w(60,96,26,11.5,54,c(o))}${w(60,94,13,5.5,-4,c("g-bud-green"),{sw:2.4})}${p(86,76,3.4,"#fff3c4",.85)}`,1:`${F(60,112,26)}<path d="M60 112 C57 100 63 88 61 76" stroke="${a}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M60 112 C57 100 63 88 61 76" stroke="#4f9a54" stroke-width="4.4" stroke-linecap="round" fill="none"/>${w(57,100,34,15,-66,c(e))}${w(63,99,32,14.5,62,c(o))}${w(61,88,26,11,-46,c(o))}${w(62,86,24,10.5,44,c(e))}${w(61,78,16,7,2,c("g-bud-gold"),{sw:2.4})}`,2:Ho(e,o)}),kt=e=>`${Z(60,60,60,e.glow,.36)}
  ${F(60,112,31)}
  ${e.back??""}
  <path d="M47 112 C43 100 44 86 50 76 L72 76 C78 86 79 100 75 112 C66 115 56 115 47 112 Z" fill="${c(e.stem)}" stroke="${a}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M68 80 C73 90 74 102 71 112 L75 112 C79 100 78 86 72 76 Z" fill="#5a4a8a" opacity=".24"/>
  <path d="M50 78 C57 88 67 88 74 78 L72 74 L50 74 Z" fill="${e.capDark??"#2f7a8c"}" opacity=".55"/>
  <path d="M20 73 C18 45 37 24 60 24 C83 24 102 45 100 73 C90 82 76 85 60 85 C44 85 30 82 20 73 Z" fill="${c(e.cap)}" stroke="${a}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M82 36 C94 46 99 60 98 72 C94 76 89 79 82 81 C88 68 88 50 80 38 Z" fill="#0c2f6e" opacity=".3"/>
  <ellipse cx="42" cy="45" rx="13" ry="7" fill="#fff" opacity=".4" transform="rotate(-30 42 45)"/>
  <ellipse cx="33" cy="62" rx="5.2" ry="3.2" fill="#fff" opacity=".32" transform="rotate(-48 33 62)"/>
  ${e.spots.map(([o,t,r,i])=>`<circle cx="${o}" cy="${t}" r="${r+1.6}" fill="${i??"#ffffff"}" opacity=".32"/><circle cx="${o}" cy="${t}" r="${r}" fill="${i??"#f6fffb"}" opacity=".9"/><circle cx="${(o-r*.3).toFixed(1)}" cy="${(t-r*.32).toFixed(1)}" r="${(r*.34).toFixed(1)}" fill="#ffffff" opacity=".9"/>`).join("")}
  <path d="M23 71 C35 80 85 80 97 71" stroke="#ffffff" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>
  ${e.noFace?"":e.face??`${G(52,95,{rx:5.6,ry:7.2,...e.eye??U,lash:2.4})}${G(68,95,{rx:5.6,ry:7.2,...e.eye??U,lash:2.4})}
    ${Q(45.5,102,4.2,2.6)}${Q(74.5,102,4.2,2.6)}
    ${To(60,102.5,4.2,2.4)}`}
  ${e.front??""}
  ${p(17,38,4.2,"#e6fffb")}${p(104,32,3.4,"#ffffff",.9)}`,Kt=(e,o,t,r,i)=>({0:`${Z(60,96,26,t,.4)}${F(60,112,18)}<path d="M54 112 C53 104 53 98 56 93 L65 93 C68 98 68 104 67 112 Z" fill="${c(o)}" stroke="${a}" stroke-width="3.2" stroke-linejoin="round"/><path d="M42 94 C42 80 50 72 60 72 C70 72 78 80 78 94 C70 99 50 99 42 94 Z" fill="${c(e)}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/><ellipse cx="52" cy="81" rx="5" ry="3" fill="#fff" opacity=".45" transform="rotate(-26 52 81)"/><circle cx="66" cy="86" r="3.2" fill="#ffffff" opacity=".85"/><circle cx="28" cy="88" r="2" fill="${t}" opacity=".9"/><circle cx="92" cy="80" r="1.6" fill="${t}" opacity=".9"/><circle cx="28" cy="88" r="5" fill="${t}" opacity=".2"/>`,1:`${Z(60,84,38,t,.42)}${F(60,112,23)}<path d="M50 112 C48 102 48 94 52 86 L68 86 C72 94 72 102 70 112 Z" fill="${c(o)}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/><path d="M52 88 C58 94 64 94 70 88 L68 84 L52 84 Z" fill="${e}" opacity=".45"/><path d="M26 86 C26 66 40 54 60 54 C80 54 94 66 94 86 C84 93 72 95 60 95 C48 95 36 93 26 86 Z" fill="${c(e)}" stroke="${a}" stroke-width="3.6" stroke-linejoin="round"/><ellipse cx="45" cy="68" rx="9" ry="5" fill="#fff" opacity=".42" transform="rotate(-28 45 68)"/><circle cx="76" cy="74" r="4.6" fill="#ffffff" opacity=".85"/><circle cx="38" cy="84" r="3" fill="#ffffff" opacity=".8"/><circle cx="24" cy="66" r="2.2" fill="${t}" opacity=".9"/><circle cx="98" cy="60" r="1.8" fill="${t}" opacity=".9"/><circle cx="24" cy="66" r="6" fill="${t}" opacity=".2"/><circle cx="98" cy="60" r="5" fill="${t}" opacity=".2"/>${w(46,104,16,7,-56,c(r),{sw:2.6})}`,2:`${Z(60,70,50,t,.4)}${F(60,112,28)}<path d="M48 112 C45 100 46 88 52 78 L70 78 C76 88 77 100 74 112 C66 115 56 115 48 112 Z" fill="${c(o)}" stroke="${a}" stroke-width="3.6" stroke-linejoin="round"/><path d="M51 80 C57 88 65 88 71 80 L69 76 L52 76 Z" fill="${e}" opacity=".45"/><path d="M22 78 C21 52 38 33 60 33 C82 33 99 52 98 78 C88 86 75 89 60 89 C45 89 32 86 22 78 Z" fill="${c(e)}" stroke="${a}" stroke-width="3.8" stroke-linejoin="round"/><ellipse cx="42" cy="52" rx="11" ry="6" fill="#fff" opacity=".42" transform="rotate(-30 42 52)"/>${i.slice(0,3).map(([s,l,n,h])=>`<circle cx="${s}" cy="${l}" r="${n}" fill="${h??"#f6fffb"}" opacity=".88"/>`).join("")}<circle cx="22" cy="50" r="2.2" fill="${t}" opacity=".9"/><circle cx="100" cy="44" r="1.8" fill="${t}" opacity=".9"/><circle cx="22" cy="50" r="6" fill="${t}" opacity=".2"/><circle cx="100" cy="44" r="5" fill="${t}" opacity=".2"/>`}),Ut=(e,o={})=>{const t=o.faceY??72,r=o.face??Ne;return`${Z(60,64,60,e.glow,.38)}
  ${F(60,112,36)}
  ${o.back??""}
  <polygon points="27,46 45,62 42,102 26,94 15,72" fill="${c(e.b)}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="27,46 45,62 42,102 34,76" fill="#ffffff" opacity=".28"/>
  <path d="M27 46 L33 76 L34 100" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.8" fill="none"/>
  <polygon points="93,38 106,64 100,96 84,104 79,74" fill="${c(e.c)}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="93,38 106,64 100,96 92,74" fill="#ffffff" opacity=".26"/>
  <path d="M93 38 L95 78 L88 100" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.8" fill="none"/>
  <polygon points="60,10 79,36 83,76 71,108 60,114 49,108 37,76 41,36" fill="${c(e.a)}" stroke="${a}" stroke-width="3.8" stroke-linejoin="round"/>
  <polygon points="60,10 41,36 37,76 49,108 60,114" fill="${c(e.aLt)}" opacity=".74"/>
  <polygon points="60,10 79,36 83,76 71,108 60,114" fill="#120a3a" opacity=".2"/>
  <path d="M60 10 L60 114 M41 36 L60 52 L79 36 M37 76 L60 86 L83 76" stroke="#ffffff" stroke-opacity=".42" stroke-width="2" fill="none"/>
  <polygon points="66,22 72,34 68,52 62,38" fill="#ffffff" opacity=".5"/>
  <path d="M45 58 L48 82" stroke="#ffffff" stroke-width="3.2" opacity=".5" stroke-linecap="round"/>
  <polygon points="42,98 54,92 57,110 44,112" fill="${c(e.b)}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="66,94 79,99 76,112 64,112" fill="${c(e.c)}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/>
  ${o.plain?"":o.closed?`<path d="M46 ${t} Q50 ${t+3.4} 54 ${t} M66 ${t} Q70 ${t+3.4} 74 ${t}" stroke="${a}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
       ${Q(44,t+9,4.8,2.8)}${Q(76,t+9,4.8,2.8)}
       ${Fe(60,t+10,4.6)}`:`${G(51.5,t,{rx:6.4,ry:8,...r,lash:2.6})}${G(68.5,t,{rx:6.4,ry:8,...r,lash:2.6})}
       ${Q(44.5,t+9.5,4.6,2.8)}${Q(75.5,t+9.5,4.6,2.8)}
       ${Fe(60,t+10,4.4)}`}
  ${p(21,34,5,e.light)}${p(101,28,4,"#ffffff")}${p(88,56,2.8,e.light)}
  ${o.front??""}`},ut=e=>({0:`${Z(60,96,24,e.glow,.4)}${F(60,112,18)}<polygon points="54,112 57,96 60,92 63,96 66,112" fill="${c(e.a)}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/><polygon points="60,92 63,96 66,112 60,112" fill="${c(e.b)}" opacity=".8"/><path d="M59 96 L59 108" stroke="#fff" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>${p(78,82,3.4,e.light)}${p(42,88,2.6,"#ffffff")}`,1:`${Z(60,90,34,e.glow,.4)}${F(60,112,23)}<polygon points="42,112 46,94 52,88 56,96 56,112" fill="${c(e.b)}" stroke="${a}" stroke-width="3.2" stroke-linejoin="round"/><polygon points="60,112 63,84 69,76 75,86 77,112" fill="${c(e.a)}" stroke="${a}" stroke-width="3.2" stroke-linejoin="round"/><polygon points="69,76 75,86 77,112 68,112" fill="${c(e.aLt)}" opacity=".7"/><path d="M68 84 L69 104" stroke="#fff" stroke-width="1.8" opacity=".6" stroke-linecap="round"/>${p(84,70,3.4,e.light)}${p(34,80,2.8,"#ffffff")}`,2:`${Z(60,76,46,e.glow,.4)}${F(60,112,29)}<polygon points="30,112 35,84 44,74 49,88 50,112" fill="${c(e.b)}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/><polygon points="82,112 86,88 92,80 98,94 99,112" fill="${c(e.c)}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/><polygon points="58,112 60,66 66,52 74,68 78,112" fill="${c(e.a)}" stroke="${a}" stroke-width="3.6" stroke-linejoin="round"/><polygon points="66,52 74,68 78,112 67,112" fill="${c(e.aLt)}" opacity=".72"/><path d="M65 62 L68 104" stroke="#fff" stroke-width="2" opacity=".55" stroke-linecap="round"/>${p(24,56,3.8,e.light)}${p(98,48,3.2,"#ffffff")}${p(84,70,2.6,e.light)}`}),Jt=e=>{const o=e.eye??U,t=l=>Array.from({length:l},(n,h)=>(360/l*h).toFixed(2)),r=(l,n)=>`<path d="M60 30 C51.6 21 52 11 60 5 C68 11 68.4 21 60 30 Z" fill="${c(l)}" stroke="${a}" stroke-width="${n}" stroke-linejoin="round"/><path d="M60 27 L60 10" stroke="#fffbe0" stroke-opacity=".6" stroke-width="1.8" stroke-linecap="round"/>`,i=14+(e.extraPetals??0);return`${F(60,112,26)}
  ${Z(60,48,56,e.glow??"#ffd24d",.3)}
  ${e.back??""}
  <path d="M60 112 C57 100 62 88 60 72" stroke="${a}" stroke-width="8.4" fill="none" stroke-linecap="round"/>
  <path d="M60 112 C57 100 62 88 60 72" stroke="#3f9a58" stroke-width="4.6" fill="none" stroke-linecap="round"/>
  <path d="M58 102 C56 94 57 86 59 78" stroke="#a8f0a8" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".65"/>
  ${w(57,102,32,14,-64,c(e.leafA),{sw:3.2})}
  ${w(63,100,30,13,62,c(e.leafB),{sw:3.2})}
  ${w(60,86,22,9,-50,c(e.leafB),{sw:2.8})}
  <g>${t(i).map(l=>`<g transform="rotate(${l} 60 48)">${`<g transform="rotate(12.3 60 48)"><path d="M60 31 C51 21.5 51.6 11 60 4.5 C68.4 11 69 21.5 60 31 Z" fill="${c(e.petalBack)}" stroke="${a}" stroke-width="2.8" stroke-linejoin="round"/></g>`}</g>`).join("")}</g>
  <g>${t(14).map(l=>`<g transform="rotate(${l} 60 48)">${r(e.petal,2.6)}</g>`).join("")}</g>
  <circle cx="60" cy="48" r="21.5" fill="${c(e.disc)}" stroke="${a}" stroke-width="3.8"/>
  <circle cx="60" cy="48" r="16.4" fill="none" stroke="#3d1f0c" stroke-width="1.8" opacity=".35" stroke-dasharray="1.5 4.6" stroke-linecap="round"/>
  <path d="M45 40 C47 33 52 29 58 28" stroke="#ffe3a8" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/>
  ${e.face??`${G(51.5,47.5,{rx:6.2,ry:7.8,...o,lash:2.6})}${G(68.5,47.5,{rx:6.2,ry:7.8,...o,lash:2.6})}
  ${Q(45.5,55.5,4.4,2.6)}${Q(74.5,55.5,4.4,2.6)}
  ${ge(60,55,4.8,3.8)}`}
  ${e.front??""}
  ${p(14,34,4.2,"#fff3c4")}${p(106,30,3.4,"#ffffff",.9)}${p(102,76,2.8,"#fff3c4",.8)}`},Xt=(e,o)=>({0:qo(e,o),1:`${F(60,112,24)}<path d="M60 112 C57 102 61 92 60 80" stroke="${a}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M60 112 C57 102 61 92 60 80" stroke="#3f9a58" stroke-width="4.4" stroke-linecap="round" fill="none"/>${w(59,101,30,12.5,-62,c(e))}${w(61,100,28,12,58,c(o))}${w(61,90,23,10,-42,c(o))}${w(61,88,21,9.5,40,c(e))}<ellipse cx="60" cy="74" rx="9" ry="11" fill="${c("g-bud-green")}" stroke="${a}" stroke-width="3.2"/><path d="M52 74 Q60 66 68 74 M51 78 Q60 90 69 78" stroke="${a}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M54 72 Q60 66 66 72" stroke="${c("g-bud-gold")}" stroke-width="5" fill="none" stroke-linecap="round"/>${p(86,62,3.4,"#fff3c4")}`,2:`${F(60,112,26)}<path d="M60 112 C57 102 62 90 60 72" stroke="${a}" stroke-width="8.4" stroke-linecap="round" fill="none"/><path d="M60 112 C57 102 62 90 60 72" stroke="#3f9a58" stroke-width="4.6" stroke-linecap="round" fill="none"/>${w(58,101,31,13.5,-64,c(e),{sw:3.2})}${w(62,100,29,13,62,c(o),{sw:3.2})}${w(60,86,22,9.5,-50,c(o),{sw:2.8})}<g>${[0,72,144,216,288].map(t=>`<g transform="rotate(${t} 60 56)"><ellipse cx="60" cy="41" rx="7" ry="14" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="2.8"/></g>`).join("")}</g><circle cx="60" cy="56" r="15" fill="${c("g-leaf-lime")}" stroke="${a}" stroke-width="3.4"/><path d="M52 56 Q56 62 60 56 Q64 62 68 56" stroke="${a}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M47 51 Q60 38 73 51" stroke="${a}" stroke-width="3.6" fill="none" stroke-linecap="round"/><ellipse cx="52" cy="48" rx="3.6" ry="5.4" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="2.4"/><ellipse cx="68" cy="48" rx="3.6" ry="5.4" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="2.4"/><path d="M60 40 V30" stroke="${a}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="28" r="5" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="2.6"/>${p(90,58,3.6,"#fff3c4")}${p(28,74,2.8,"#fff3c4")}`}),qo=(e,o)=>`${F(60,112,19)}<path d="M60 112 C60 104 60 98 60 92" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M60 112 C60 104 60 98 60 92" stroke="#3f9a58" stroke-width="3.6" stroke-linecap="round" fill="none"/>${w(60,97,27,11,-56,c(e))}${w(60,96,25,10.5,52,c(o))}${w(60,94,13,5.5,-4,c("g-bud-green"),{sw:2.4})}${p(86,76,3.4,"#fff3c4",.85)}`,zt=e=>`${F(60,112,31)}
  ${Z(60,66,52,e.glow??"#5ce6c4",.28)}
  ${e.back??""}
  ${e.coil===!1?"":`<ellipse cx="60" cy="108" rx="21" ry="6.4" fill="none" stroke="${a}" stroke-width="8"/>
  <ellipse cx="60" cy="108" rx="21" ry="6.4" fill="none" stroke="#2bb99e" stroke-width="4"/>
  <ellipse cx="60" cy="101" rx="15" ry="5" fill="none" stroke="${a}" stroke-width="7.4"/>
  <ellipse cx="60" cy="101" rx="15" ry="5" fill="none" stroke="#63e6c4" stroke-width="3.6"/>`}
  ${w(31,82,23,10,-104,c(e.leafA),{sw:3.2})}
  ${w(89,82,23,10,102,c(e.leafB),{sw:3.2})}
  <path d="M60 40 C80 40 91 56 90 74 C89 92 78 102 60 102 C42 102 31 92 30 74 C29 56 40 40 60 40 Z" fill="${c(e.body)}" stroke="${a}" stroke-width="3.8" stroke-linejoin="round"/>
  <path d="M80 48 C88 58 90 74 86 86 C84 94 78 100 70 103 C82 96 86 84 85 70 C84 60 82 52 80 48 Z" fill="#0c5a54" opacity=".4"/>
  <path d="M86 70 C85 86 76 98 64 102" stroke="${Pe}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".45"/>
  <ellipse cx="44" cy="55" rx="8" ry="12" fill="#fff" opacity=".42" transform="rotate(28 44 55)"/>
  <circle cx="38.5" cy="51" r="3" fill="#fff" opacity=".85"/>
  <path d="M42 93 C50 100 72 100 82 91" stroke="#e6fff6" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".5"/>
  ${e.leaves===!1?"":`${w(57,43,32,12.5,-38,c(e.leafA))}
  ${w(63,43,34,12.5,36,c(e.leafB))}
  <path d="M61 44 C60 36 66 30 72 34 C76 37 73 43 68 41" stroke="${a}" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M61 44 C60 36 66 30 72 34 C76 37 73 43 68 41" stroke="#63e6c4" stroke-width="3" fill="none" stroke-linecap="round"/>`}
  ${G(49,71,{rx:8,ry:9.8,...e.eye,lash:3})}
  ${G(71,71,{rx:8,ry:9.8,...e.eye,lash:3})}
  ${Q(40,82,6,3.4)}${Q(80,82,6,3.4)}
  ${e.mouth??ge(60,82,7.4,5.8)}
  ${p(15,56,3.8,"#d5fff2")}${p(105,50,3.2,"#ffffff")}
  ${e.front??""}`,eo=(e,o,t)=>({0:`${F(60,112,19)}<path d="M60 112 C60 104 60 98 60 92" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M60 112 C60 104 60 98 60 92" stroke="#2bb99e" stroke-width="3.6" stroke-linecap="round" fill="none"/>${w(60,97,28,12,-58,c(o))}${w(60,96,26,11.5,54,c(t))}${p(86,76,3.4,"#d5fff2",.85)}`,1:`${F(60,112,23)}<ellipse cx="60" cy="106" rx="12" ry="4" fill="none" stroke="${a}" stroke-width="6.4"/><ellipse cx="60" cy="106" rx="12" ry="4" fill="none" stroke="#2bb99e" stroke-width="3.2"/><ellipse cx="60" cy="96" rx="14" ry="13" fill="${c(e)}" stroke="${a}" stroke-width="3.4"/><ellipse cx="55" cy="92" rx="4" ry="2.6" fill="#fff" opacity=".5" transform="rotate(28 55 92)"/>${w(55,86,22,9.5,-40,c(o),{sw:3})}${w(65,86,22,9.5,38,c(t),{sw:3})}<path d="M47 97 Q51 101 55 97 Q59 101 63 97" stroke="${a}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${p(86,74,3.4,"#d5fff2")}`,2:`${F(60,112,27)}<ellipse cx="60" cy="108" rx="19" ry="6" fill="none" stroke="${a}" stroke-width="7.6"/><ellipse cx="60" cy="108" rx="19" ry="6" fill="none" stroke="#2bb99e" stroke-width="3.8"/><ellipse cx="60" cy="100" rx="14" ry="5" fill="none" stroke="${a}" stroke-width="7"/><ellipse cx="60" cy="100" rx="14" ry="5" fill="none" stroke="#63e6c4" stroke-width="3.4"/><path d="M60 56 C76 56 84 68 83 82 C82 94 74 100 60 100 C46 100 38 94 37 82 C36 68 44 56 60 56 Z" fill="${c(e)}" stroke="${a}" stroke-width="3.6"/>${w(52,60,25,10.5,-46,c(o),{sw:3})}${w(68,60,25,10.5,44,c(t),{sw:3})}<ellipse cx="50" cy="70" rx="5.4" ry="8" fill="#fff" opacity=".45" transform="rotate(28 50 70)"/><path d="M47 82 Q52 86 57 82 M63 82 Q68 86 73 82" stroke="${a}" stroke-width="2.8" fill="none" stroke-linecap="round"/><ellipse cx="45" cy="88" rx="4.4" ry="2.4" fill="#ff7d95" opacity=".5"/><ellipse cx="75" cy="88" rx="4.4" ry="2.4" fill="#ff7d95" opacity=".5"/><path d="M57 90 Q60 92.4 63 90" stroke="${a}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${p(90,68,3.6,"#d5fff2")}`}),to={a:"g-crystal-violet",aLt:"g-crystal-violet-lt",b:"g-crystal-cyan",c:"g-crystal-pink",glow:"#9d7bff",light:"#e6dcff"},oo={a:"g-crystal-gold",aLt:"g-crystal-gold-lt",b:"g-crystal-cyan",c:"g-crystal-cream",glow:"#ffe6a0",light:"#fffbe8"},Qo={a:"g-crystal-sky",aLt:"g-crystal-sky-lt",b:"g-crystal-violet",c:"g-crystal-pink",glow:"#8fb8ff",light:"#e6f6ff"},D={carrot:{a:"g-leaf-lime",b:"g-leaf",bud:"g-bud-orange"},tomato:{a:"g-leaf-lime",b:"g-leaf",bud:"g-bud-green"},tomatoSun:{a:"g-leaf-gold",b:"g-leaf",bud:"g-bud-gold"},straw:{a:"g-leaf-lime",b:"g-leaf",bud:"g-bud-pink"},strawSun:{a:"g-leaf-gold",b:"g-leaf",bud:"g-bud-gold"},glow:{a:"g-leaf-mint",b:"g-leaf-teal",bud:"g-bud-cyan",stem:"#2fb8a0",hi:"#d8fff6"},space:{a:"g-leaf-violet",b:"g-leaf-cosmic",bud:"g-bud-violet"},witch:{a:"g-leaf-violet",b:"g-leaf-cosmic",bud:"g-bud-violet"}},se=(e,o)=>o===0?Me(e):o===1?ve(e):Ce(e),yt=(e,o)=>o.map(([t,r,i])=>`<circle cx="${t}" cy="${r}" r="${i*2.2}" fill="${e}" opacity=".2"/><circle cx="${t}" cy="${r}" r="${i}" fill="${e}" opacity=".95"/><circle cx="${t-i*.3}" cy="${r-i*.3}" r="${i*.38}" fill="#fff" opacity=".85"/>`).join(""),Bo=Ye({body:"g-carrot",leafA:"g-leaf-lime",leafB:"g-leaf",eye:De}),Ro=ht({body:"g-tomato",leafA:"g-leaf-lime",leafB:"g-leaf",eye:De}),ro=[[74,39,5.6],[88,57,4],[60,34,3],[31,67,3.4],[50,60,2.2]],Eo=kt({cap:"g-mush-teal",stem:"g-mush-stem",glow:"#3ee8d4",spots:ro,eye:U,front:'<circle cx="16" cy="54" r="2.4" fill="#b8fff2" opacity=".9"/><circle cx="104" cy="48" r="2" fill="#b8fff2" opacity=".9"/><circle cx="16" cy="54" r="7" fill="#6ff5e4" opacity=".22"/><circle cx="104" cy="48" r="6" fill="#6ff5e4" opacity=".22"/>'}),Go=Kt("g-mush-teal","g-mush-stem","#3ee8d4","g-leaf-teal",ro),Oo=$t({body:"g-straw",leafA:"g-leaf-lime",leafB:"g-leaf",eye:U}),Vo=Jt({petal:"g-petal",petalBack:"g-petal-back",disc:"g-disc",leafA:"g-leaf",leafB:"g-leaf-deep"}),_o=Xt("g-leaf","g-leaf-deep"),Po=We({body:"g-pump",side:"g-pump-side",leafA:"g-leaf",leafB:"g-leaf-deep",eye:De}),Do=Ke("g-leaf","g-leaf-deep"),No=zt({body:"g-rubber",leafA:"g-leaf-teal",leafB:"g-leaf",eye:U}),Yo=eo("g-rubber","g-leaf-teal","g-leaf"),Wo=Ut(to),Ko=ut(to),Uo=(e=46)=>`<g>${[-82,-56,-30,-4,22,48,76].map(o=>w(60,e+2,o===-4||o===22?31:26,8.6,o,c("g-leaf-gold"),{sw:2.8,vein:"#fffbe8"})).join("")}
  <circle cx="60" cy="${e+2}" r="8" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="2.8"/>
  <circle cx="57.6" cy="${e-.6}" r="2.2" fill="#fff" opacity=".8"/></g>`,Jo=Ye({body:"g-carrot-glow",leafA:"g-leaf-mint",leafB:"g-leaf-teal",eye:De,glow:"#5cf2cf",back:`${Z(60,52,40,"#8ffff0",.22)}`,front:`${yt("#8ffff0",[[50,94,2.4],[68,90,2],[58,105,1.8],[74,74,1.6]])}${p(26,40,4,"#b8fff2")}${p(98,56,3.2,"#d8fff6")}`}),Xo=ht({body:"g-tomato-sun",leafA:"g-leaf-gold",leafB:"g-leaf-gold",eye:dt,glow:"#ffb627",calyx:Uo(46),front:`${yt("#fff3b0",[[40,96,2],[80,98,1.8]])}${p(14,56,3.8,"#fff3c4")}${p(106,62,3.2,"#fff3c4")}`}),zo=We({body:"g-pump-ruby",side:"g-pump-ruby-side",leafA:"g-leaf-ruby",leafB:"g-leaf-deep",stem:"g-crystal-pink",stemColor:"#ff9bc0",eye:Wt,glow:"#ff4f86",back:`${Z(60,60,36,"#ff9bc0",.2)}`,stemTop:`<polygon points="62,36 67,41 62,48 57,41" fill="#ffe0ee" stroke="${a}" stroke-width="2" stroke-linejoin="round"/>`,front:`<polygon points="27,80 32,73 38,80 32,88" fill="${c("g-crystal-pink")}" stroke="${a}" stroke-width="2.4" stroke-linejoin="round"/><polygon points="81,92 86,85 92,92 86,100" fill="${c("g-crystal-pink")}" stroke="${a}" stroke-width="2.4" stroke-linejoin="round"/><path d="M72 60 C81 66 87 76 87 86" stroke="#ffd6e4" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/><path d="M32 74 L32 85" stroke="#fff" stroke-width="1.6" opacity=".7" stroke-linecap="round"/><path d="M24 64 L32 68 L36 76" stroke="#ffd6e4" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".5"/>${p(16,46,4,"#ffd0de")}${p(104,44,3.4,"#fff")}`}),er=$t({body:"g-straw-sun",leafA:"g-leaf-gold",leafB:"g-leaf",eye:dt,glow:"#ffd23f",back:`${Z(60,52,38,"#fff3b0",.26)}`,crown:`<g>${[-76,-48,-20,8,36,64].map(e=>w(60,52,27,8.6,e,c("g-leaf-gold"),{sw:2.8})).join("")}${w(60,51,19,8,-6,c("g-leaf-lime"),{sw:2.6})}</g>`,front:`${yt("#fff6c9",[[34,66,1.8],[86,66,1.8]])}${p(14,42,3.8,"#fff3c4")}${p(106,46,3.2,"#fff3c4")}`}),tr=kt({cap:"g-mush-crystal",stem:"g-mush-stem-crystal",glow:"#b58cff",capDark:"#4a2f9c",spots:[[75,43,5.4,"#f0e4ff"],[88,60,3.8,"#b8ecff"],[62,34,2.8,"#ffd6f8"],[30,68,3.2,"#c8f0ff"]],eye:Ne,back:`<polygon points="24,72 18,48 30,64" fill="${c("g-crystal-cyan")}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/><polygon points="96,70 104,50 104,74" fill="${c("g-crystal-pink")}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/>`,front:`<path d="M60 26 L73 46 L62 82 M36 41 L60 53 L88 45" stroke="#fff" stroke-opacity=".34" stroke-width="2" fill="none" stroke-linejoin="round"/><polygon points="82,34 90,42 84,55 75,46" fill="#fff" opacity=".34"/><polygon points="22,108 28,90 36,94 38,108" fill="${c("g-crystal-cyan")}" stroke="${a}" stroke-width="2.8" stroke-linejoin="round"/><polygon points="80,108 86,92 94,88 96,106" fill="${c("g-crystal-pink")}" stroke="${a}" stroke-width="2.8" stroke-linejoin="round"/>${p(17,32,4.2,"#f0e0ff")}${p(104,28,3.4,"#fff")}`}),or=Kt("g-mush-crystal","g-mush-stem-crystal","#b58cff","g-leaf-violet",[[75,43,5.4,"#f0e4ff"],[88,60,3.8,"#b8ecff"]]),rr=We({body:"g-pump-cosmic",side:"g-pump-cosmic-side",leafA:"g-leaf-cosmic",leafB:"g-leaf-night",stem:"g-crystal-violet",stemColor:"#8f9cff",eye:Wt,glow:"#7c7bff",back:`<g transform="rotate(-14 60 88)"><path d="M15 88 C26 76 94 76 105 88" stroke="${a}" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M15 88 C26 76 94 76 105 88" stroke="#ffd76a" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>`,stemTop:`${p(64,36,5,"#ffe27a")}`,front:`<g transform="rotate(-14 60 88)"><path d="M15 88 C30 102 90 102 105 88" stroke="${a}" stroke-width="7.4" fill="none" stroke-linecap="round"/><path d="M15 88 C30 102 90 102 105 88" stroke="#ffd76a" stroke-width="3.8" fill="none" stroke-linecap="round"/><path d="M22 89 C36 99 84 99 98 89" stroke="#fff6d0" stroke-width="1.3" fill="none" opacity=".7" stroke-linecap="round"/></g>${E(40,76,3.6)}${E(74,70,3)}${E(82,96,3.2)}${E(50,99,2.4)}${p(45,66,3.4,"#c8d0ff")}<path d="M68 68 C61 70 59 78 63 84 C65 86 68 87 72 86 C65 85 64 76 71 71 Z" fill="#ffe27a" opacity=".95"/>`}),ir=Ke("g-leaf-cosmic","g-leaf-night"),sr=Ut(oo,{face:pt,closed:!0,back:`<path d="M28 12 C15 18 12 34 22 43 C17 33 20 22 32 17 Z" fill="#ffe9a6" stroke="${a}" stroke-width="2.8" stroke-linejoin="round"/>${E(42,18,3)}${E(98,22,3.4)}${E(18,56,2.4)}`,front:`${Z(60,40,24,"#fffbe8",.3)}${p(104,44,3.6,"#fffbe8")}${p(14,34,2.8,"#fff")}`}),ar=ut(oo),lr=Ye({body:"g-carrot-space",leafA:"g-leaf-violet",leafB:"g-leaf-cosmic",eye:U,glow:"#8f8cff",back:`<g transform="rotate(-12 60 96)"><path d="M18 96 C28 82 92 82 102 96" stroke="${a}" stroke-width="6.4" fill="none" stroke-linecap="round"/><path d="M18 96 C28 82 92 82 102 96" stroke="#ffd76a" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>${E(34,30,3)}${E(90,26,2.6)}`,front:`<g transform="rotate(-12 60 96)"><path d="M18 96 C28 108 92 108 102 96" stroke="${a}" stroke-width="7.4" fill="none" stroke-linecap="round"/><path d="M18 96 C28 108 92 108 102 96" stroke="#ffd76a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M24 97 C36 105 84 105 96 97" stroke="#fff6d0" stroke-width="1.2" fill="none" opacity=".7" stroke-linecap="round"/></g>${E(99,92,4.4,"#67e8f9")}${E(64,88,2.6,"#fff3b0")}${E(54,104,2.2,"#fff")}${p(24,40,3.8,"#b8c8ff")}`}),nr={carrot:e=>e===3?Bo:se(D.carrot,e),tomato:e=>e===3?Ro:se(D.tomato,e),mushroom:e=>e===3?Eo:Go[e],strawberry:e=>e===3?Oo:se(D.straw,e),sunflower:e=>e===3?Vo:_o[e],pumpkin:e=>e===3?Po:Do[e],rubber:e=>e===3?No:Yo[e],crystal:e=>e===3?Wo:Ko[e],glowcarrot:e=>e===3?Jo:se(D.glow,e),suntomato:e=>e===3?Xo:se(D.tomatoSun,e),rubypumpkin:e=>e===3?zo:Ke("g-leaf-ruby","g-leaf-deep")[e],sunstrawberry:e=>e===3?er:se(D.strawSun,e),crystalmushroom:e=>e===3?tr:or[e],cosmicpumpkin:e=>e===3?rr:ir[e],mooncrystal:e=>e===3?sr:ar[e],spacecarrot:e=>e===3?lr:se(D.space,e)},cr=zt({body:"g-rubber-gold",leafA:"g-leaf",leafB:"g-leaf-lime",eye:U,glow:"#ffcf6a",leaves:!1,mouth:ge(60,82,9,6.8),back:`${Z(60,34,34,"#ffe08a",.36)}`,front:`<g>
    <ellipse cx="60" cy="42" rx="42" ry="10.5" fill="${c("g-hat")}" stroke="${a}" stroke-width="3.6"/>
    <path d="M22 45 Q60 56 98 43" stroke="#c98a2e" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round"/>
    <path d="M34 42 C34 18 46 7 60 7 C74 7 86 18 86 42 Q60 50 34 42 Z" fill="${c("g-hat")}" stroke="${a}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M36 37 Q60 45 84 37 L84 44 Q60 52 36 44 Z" fill="${c("g-ribbon-red")}" stroke="${a}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M44 34 C45 22 51 14 57 11 M52 35 C53 25 57 18 62 15 M64 36 C65 27 69 21 74 18" stroke="#b87a1e" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M42 22 C48 14 56 11 64 11" stroke="#fff8d0" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>
    ${E(61,44,4.4,"#fff3b0")}
  </g>${p(13,32,4,"#fff3c4")}${p(106,52,3.4,"#fff")}`}),fr=We({body:"g-pump",side:"g-pump-side",leafA:"g-leaf-night",leafB:"g-leaf-cosmic",eye:pt,glow:"#8fd8ff",stem:"g-suit",stemColor:"#8fa8e8",noVine:!0,sparkles:!1,stemTop:`<path d="M66 44 C68 36 72 32 76 28" stroke="${a}" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="77.5" cy="26" r="7" fill="#ff6b6b" opacity=".25"/><circle cx="77.5" cy="26" r="4.6" fill="${c("g-ribbon-red")}" stroke="${a}" stroke-width="2.6"/>`,back:`<g><rect x="14" y="66" width="18" height="34" rx="8" fill="${c("g-suit")}" stroke="${a}" stroke-width="3.4"/><rect x="88" y="66" width="18" height="34" rx="8" fill="${c("g-suit")}" stroke="${a}" stroke-width="3.4"/><path d="M19 76 H27 M19 86 H27 M93 76 H101 M93 86 H101" stroke="#7f93c8" stroke-width="2.4" stroke-linecap="round"/></g>`,front:`<g>
    <ellipse cx="60" cy="76" rx="45" ry="38" fill="#bfe9ff" fill-opacity=".14" stroke="${a}" stroke-width="6"/>
    <ellipse cx="60" cy="76" rx="43" ry="36" fill="none" stroke="#d7f2ff" stroke-width="2.4" opacity=".85"/>
    <path d="M26 64 C31 48 43 39 57 35" stroke="#fff" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M92 84 C90 92 86 98 80 102" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>
    ${E(88,56,3.6,"#fff")}${E(32,88,2.6,"#fff")}
    <rect x="36" y="105" width="48" height="11" rx="5.5" fill="${c("g-suit")}" stroke="${a}" stroke-width="3"/>
    <circle cx="46" cy="110.5" r="2.2" fill="#ff6b6b"/><circle cx="54" cy="110.5" r="2.2" fill="#ffd76a"/><circle cx="62" cy="110.5" r="2.2" fill="#5ce6c0"/>
  </g>${p(11,46,4,"#d7f2ff")}${p(108,44,3.4,"#ffe9a6")}`}),dr=ht({body:"g-tomato",leafA:"g-leaf-lime",leafB:"g-leaf",eye:U,sharp:!0,glow:"#ff6b6b",mouth:`<path d="M52 84 Q60 92 68 84 Q65 92 60 92 Q55 92 52 84 Z" fill="#5c1228" stroke="${a}" stroke-width="2.6" stroke-linejoin="round"/><path d="M55.6 86 L58 88.4 L60.2 85.6 Z" fill="#fff8ec"/>`,back:`<g>
    <path d="M34 90 C16 92 10 102 18 108 C22 102 30 98 42 98 Z" fill="${c("g-leaf")}" stroke="${a}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M86 102 L106 34" stroke="${a}" stroke-width="9.6" stroke-linecap="round"/>
    <path d="M86 102 L106 34" stroke="${c("g-steel")}" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M87.4 100 L103 48" stroke="#fff" stroke-width="1.6" opacity=".75" stroke-linecap="round"/>
    <path d="M94 82 L99 84 M99 66 L104 68" stroke="#5a72a8" stroke-width="2.2" stroke-linecap="round"/>
  </g>`,front:`<g>
    <path d="M30 59 C44 53 76 53 90 59 L90 66 C76 61 44 61 30 66 Z" fill="${c("g-ribbon-red")}" stroke="${a}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M88 61 C98 57 104 64 110 59 C106 68 99 72 90 68 Z" fill="${c("g-ribbon-red")}" stroke="${a}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M89 65 C97 70 98 80 90 88 C93 79 91 73 85 69 Z" fill="${c("g-ribbon-red")}" stroke="${a}" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="89" cy="64" r="4.4" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="2.4"/>
    <path d="M82 106 L94 92" stroke="${a}" stroke-width="10" stroke-linecap="round"/>
    <path d="M82 106 L94 92" stroke="#9a6238" stroke-width="5" stroke-linecap="round"/>
    <path d="M87 88 L100 99" stroke="${a}" stroke-width="7.6" stroke-linecap="round"/>
    <path d="M87 88 L100 99" stroke="#ffd76a" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M80 110 C76 114 80 118 85 115" stroke="#e14b4b" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  </g>${p(14,42,4.2,"#ffe9a6")}${p(110,30,3.4,"#fff")}`}),pr=kt({cap:"g-mush-teal",stem:"g-mush-stem",glow:"#49f2df",eye:dt,spots:[[76,48,5.2,"#eafff9"],[89,64,3.6,"#eafff9"],[28,68,3.2,"#eafff9"],[47,54,2.4,"#eafff9"]],back:`${Z(60,14,26,"#fff6e0",.28)}`,front:`<g>
    <path d="M36 27 C25 27 23 13 37 12 C39 3 54 1 60 10 C68 2 82 6 81 15 C93 17 91 29 80 29 L80 34 Q60 39 36 34 Z" fill="${c("g-suit")}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M46 16 C48 12 52 11 55 13 M66 14 C71 11 76 14 77 19" stroke="#b8c8e8" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <rect x="37" y="28" width="44" height="11" rx="4.5" fill="${c("g-suit")}" stroke="${a}" stroke-width="3"/>
    <path d="M45 33.5 H73" stroke="#b8c8e8" stroke-width="2.2" stroke-dasharray="2 5" stroke-linecap="round"/>
    <path d="M92 94 L108 79" stroke="${a}" stroke-width="7.4" stroke-linecap="round"/>
    <path d="M92 94 L108 79" stroke="#9a6238" stroke-width="3.8" stroke-linecap="round"/>
    <g transform="rotate(-18 98 86)">
      <ellipse cx="98" cy="86" rx="16" ry="10.5" fill="${c("g-pan")}" stroke="${a}" stroke-width="3.4"/>
      <ellipse cx="98" cy="85" rx="11.5" ry="7" fill="#2a2f4e"/>
      <path d="M91 85 C92 80 101 79 105 83 C104 89 95 91 91 85 Z" fill="#fffaf0" stroke="${a}" stroke-width="2"/>
      <circle cx="99" cy="85" r="3.6" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="1.8"/>
      <circle cx="97.6" cy="83.6" r="1" fill="#fff" opacity=".8"/>
    </g>
    <path d="M108 64 C112 58 107 54 111 48 M115 68 C119 63 115 58 118 53" stroke="#d7f2ff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>
  </g>${p(15,40,4.2,"#e6fffb")}${p(28,18,3.2,"#fff")}`}),At=`<g fill="${c("g-wing")}" stroke="${a}" stroke-width="3.2" stroke-linejoin="round">
    <path d="M38 80 C20 74 8 58 14 44 C20 36 30 40 27 51 C25 58 32 64 42 70 Z"/>
    <path d="M36 87 C22 91 10 85 8 74 C14 69 20 70 25 74 C26 80 31 82 40 82 Z"/>
    <path d="M40 93 C28 99 17 97 13 89 C19 85 27 85 40 86 Z"/>
  </g>
  <path d="M22 54 C24 58 28 62 34 66 M20 76 C24 78 28 80 32 80" stroke="#a8c9f5" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>`,hr=$t({body:"g-straw-angel",leafA:"g-leaf-lime",leafB:"g-leaf",eye:Ne,happy:!0,glow:"#ffe08a",back:`${At}<g transform="translate(120 0) scale(-1 1)">${At}</g>`,front:`<g>
    <ellipse cx="60" cy="19" rx="21" ry="5.6" fill="none" stroke="${a}" stroke-width="8"/>
    <ellipse cx="60" cy="19" rx="21" ry="5.6" fill="none" stroke="#ffe27a" stroke-width="4"/>
    <ellipse cx="60" cy="19" rx="21" ry="5.6" fill="none" stroke="#fff7cf" stroke-width="1.4"/>
    <path d="M45 17 C50 14.6 56 14 62 14.6" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/>
  </g>${Z(60,19,28,"#fff3b0",.32)}${E(20,30,3.4,"#fff3b0")}${E(102,32,3.8,"#fff")}${p(104,62,3.2,"#fff3c4")}${p(14,66,3.6,"#ffe9a6")}`}),$r=Ye({body:"g-carrot",leafA:"g-leaf-violet",leafB:"g-leaf-cosmic",eye:Ne,glow:"#b48cff",leaves:!1,mouth:`${Fe(61,79,5.2)}<path d="M65 82 L67 86 L69 81.6 Z" fill="#fff8ec" stroke="${a}" stroke-width="1.4" stroke-linejoin="round"/>`,back:`<g><path d="M99 108 L105 52" stroke="${a}" stroke-width="6.6" stroke-linecap="round"/><path d="M99 108 L105 52" stroke="#9a6a44" stroke-width="3.2" stroke-linecap="round"/><path d="M105 66 C96 62 96 74 102 74" stroke="${a}" stroke-width="5.6" fill="none" stroke-linecap="round"/><path d="M105 66 C96 62 96 74 102 74" stroke="#ffd76a" stroke-width="2.6" fill="none" stroke-linecap="round"/>${Z(104,42,22,"#ffe27a",.4)}</g>`,front:`<g>
    <g transform="rotate(-12 104 42)">${p(104,42,10.5,"#ffe27a")}${p(104,42,5.4,"#fffbe8")}</g>
    <ellipse cx="60" cy="45" rx="37" ry="10.5" fill="${c("g-hat-witch")}" stroke="${a}" stroke-width="3.6"/>
    <path d="M40 43 C47 27 59 11 77 5 C73 17 75 31 84 43 Q60 51 40 43 Z" fill="${c("g-hat-witch")}" stroke="${a}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M41 38 Q60 46 83 38 L83 45 Q60 53 40 45 Z" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="2.8" stroke-linejoin="round"/>
    ${p(60,46,5,"#fffbe8")}
    <path d="M54 34 C58 24 64 16 71 11" stroke="#d8c8ff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M48 41 L52 39.4 L52.6 36 L55.6 35" stroke="#fff3c4" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
    <circle cx="69" cy="26" r="2.6" fill="#ffe27a" opacity=".9"/>
  </g>${p(22,52,3.8,"#e9d5ff")}${p(88,68,3,"#fff")}`}),kr=`${Z(60,64,60,"#8fb8ff",.4)}
  ${F(60,112,33)}
  <path d="M78 102 C96 104 108 92 102 80 C98 72 88 74 90 82" stroke="${a}" stroke-width="10.5" fill="none" stroke-linecap="round"/>
  <path d="M78 102 C96 104 108 92 102 80 C98 72 88 74 90 82" stroke="${c("g-crystal-sky")}" stroke-width="5.6" fill="none" stroke-linecap="round"/>
  <path d="M84 100 C94 99 100 92 99 85" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/>
  <polygon points="28,60 29,15 57,38" fill="${c("g-crystal-violet")}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="34,50 35,27 49,40" fill="${c("g-crystal-pink")}" opacity=".92"/>
  <polygon points="92,60 91,15 63,38" fill="${c("g-crystal-violet")}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="86,50 85,27 71,40" fill="${c("g-crystal-pink")}" opacity=".92"/>
  <path d="M60 26 C78 30 90 44 93 66 C96 88 84 108 60 110 C36 108 24 88 27 66 C30 44 42 30 60 26 Z" fill="${c("g-crystal-sky")}" stroke="${a}" stroke-width="3.8" stroke-linejoin="round"/>
  <path d="M60 26 C42 30 30 44 27 66 C24 88 36 108 60 110 C46 98 40 78 44 58 C48 42 54 32 60 26 Z" fill="${c("g-crystal-sky-lt")}" opacity=".74"/>
  <path d="M60 26 C78 30 90 44 93 66 C96 88 84 108 60 110 C76 100 82 82 78 62 C74 44 68 34 60 26 Z" fill="#1a1160" opacity=".22"/>
  <path d="M60 26 L60 110 M30 52 L60 66 L90 52 M28 84 L60 94 L92 84" stroke="#ffffff" stroke-opacity=".42" stroke-width="2" fill="none"/>
  <polygon points="66,34 76,46 72,64 64,48" fill="#fff" opacity=".5"/>
  <path d="M49,64 L46.4,69.4 L50,69.2 Z" fill="#fff" opacity=".55"/>
  <path d="M34 78 L20 74 M34 84 L20 86 M86 78 L100 74 M86 84 L100 86" stroke="${a}" stroke-width="2.8" stroke-linecap="round"/>
  <polygon points="60,96 62.4,98.6 65,99 63.2,101.2 63.6,104 60,102.6 56.4,104 56.8,101.2 55,99 57.6,98.6" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="1.6" stroke-linejoin="round"/>
  ${G(49,74,{rx:7,ry:8.8,...U,lash:2.8})}
  ${G(71,74,{rx:7,ry:8.8,...U,lash:2.8})}
  ${Q(41,83,5.2,3)}${Q(79,83,5.2,3)}
  ${Fe(60,82,5.2)}
  ${p(20,34,4.6,"#e6f6ff")}${p(102,28,3.8,"#fff")}${p(100,62,2.8,"#ffe9a6")}`,ur=Jt({petal:"g-petal",petalBack:"g-petal-back",disc:"g-disc",leafA:"g-leaf",leafB:"g-leaf-deep",glow:"#ffcf5a",eye:pt,back:`<g>
    <path d="M38 76 C14 80 5 100 16 114 C20 102 30 94 48 92 Z" fill="${c("g-ribbon-red")}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M34 86 C22 92 18 102 20 108" stroke="#ff9b9b" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>
    ${Z(60,48,40,"#fff0b0",.24)}
  </g>`,face:`<g>
    <path d="M39 43 Q60 36 81 43 L79 52 Q60 46 41 52 Z" fill="${c("g-ribbon-red")}" stroke="${a}" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse cx="51.5" cy="50.4" rx="6.4" ry="4.8" fill="#fff8ec" stroke="${a}" stroke-width="2.2"/>
    <ellipse cx="68.5" cy="50.4" rx="6.4" ry="4.8" fill="#fff8ec" stroke="${a}" stroke-width="2.2"/>
    <circle cx="52.6" cy="50.4" r="2.6" fill="${a}"/><circle cx="67.4" cy="50.4" r="2.6" fill="${a}"/>
    <circle cx="51.6" cy="49.2" r=".9" fill="#fff"/><circle cx="66.4" cy="49.2" r=".9" fill="#fff"/>
    <path d="M44 43.6 L54 42.4 M66 42.4 L76 43.6" stroke="${a}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M53 58.6 Q60 64.4 67 58" stroke="${a}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M58 61.8 L60 65.8 L62 61.8 Z" fill="#fff8ec" stroke="${a}" stroke-width="1.4" stroke-linejoin="round"/>
    <ellipse cx="45" cy="58" rx="3.4" ry="2" fill="#ff7d95" opacity=".5"/><ellipse cx="75" cy="58" rx="3.4" ry="2" fill="#ff7d95" opacity=".5"/>
  </g>`,front:`<g>
    <path d="M35 70 C20 68 11 74 6 83 C14 81 21 83 25 87 C29 80 36 78 43 78 Z" fill="${c("g-ribbon-red")}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M14 78 C20 76 26 76 32 77" stroke="#ff9b9b" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/>
    <circle cx="38" cy="74" r="3.6" fill="${c("g-bud-gold")}" stroke="${a}" stroke-width="2.2"/>
    ${w(88,94,24,10,96,c("g-leaf"),{sw:3})}
  </g>${p(13,30,4.2,"#fff3c4")}${p(106,26,3.4,"#fff")}${E(100,64,3,"#ffe9a6")}${E(22,54,2.6,"#ffe9a6")}`}),yr={luffy:e=>e===3?cr:eo("g-rubber-gold","g-leaf-lime","g-leaf")[e],spacepumpkin:e=>e===3?fr:Ke("g-leaf-night","g-leaf-cosmic")[e],swordtomato:e=>e===3?dr:e===0?Me(D.tomato):e===1?ve(D.tomato):Ce(D.tomato),chefmushroom:e=>e===3?pr:e===0?Me({a:"g-leaf-teal",b:"g-leaf",bud:"g-bud-cyan",stem:"#2f9a98"}):e===1?ve({a:"g-leaf-teal",b:"g-leaf",bud:"g-bud-cyan",stem:"#2f9a98"}):Ce({a:"g-leaf-teal",b:"g-leaf",bud:"g-bud-cyan",stem:"#2f9a98"}),angelstrawberry:e=>e===3?hr:e===0?Me({a:"g-leaf-lime",b:"g-leaf",bud:"g-bud-gold"}):e===1?ve({a:"g-leaf-lime",b:"g-leaf",bud:"g-bud-gold"}):Ce({a:"g-leaf-lime",b:"g-leaf",bud:"g-bud-gold"}),witchcarrot:e=>e===3?$r:e===0?Me(D.witch):e===1?ve(D.witch):Ce(D.witch),catcrystal:e=>e===3?kr:ut(Qo)[e],heroflower:e=>e===3?ur:Xt("g-leaf","g-leaf-deep")[e]},mr={...nr,...yr},gr='<g class="crop-art growing"><ellipse cx="60" cy="115" rx="24" ry="6" fill="#150f2e" opacity=".6"/><path d="M60 113 C60 104 60 98 60 90" stroke="#1b1435" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M60 113 C60 104 60 98 60 90" stroke="#3f9a58" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M60 98 C48 96 39 88 38 76 C50 76 58 84 60 96 Z" fill="#6fd46e" stroke="#1b1435" stroke-width="3" stroke-linejoin="round"/><path d="M60 98 C72 96 81 88 82 76 C70 76 62 84 60 96 Z" fill="#4fbc66" stroke="#1b1435" stroke-width="3" stroke-linejoin="round"/></g>';function io(e,o=3){const t=mr[e],r=t?t(o):gr;return`<g class="crop-art v2 ${o===3?"ripe":"growing"}">${r}</g>`}function A(e,o=72,t=""){return`<svg class="crop-icon v2 ${t}" width="${o}" height="${o}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${io(e,3)}</svg>`}const L=e=>`url(#ge2-${e})`,Ht=(e,o,t,r="#ffe27a",i=2.6,s=.46,l=5,n=0)=>`<polygon points="${Yt(e,o,t,t*s,l)}" fill="${r}" stroke="${a}" stroke-width="${i}" stroke-linejoin="round"${n?` transform="rotate(${n} ${e} ${o})"`:""}/>`,wr={meteor:()=>`
    <circle cx="44" cy="64" r="46" fill="${L("i-glow")}" opacity=".5"/>
    <path d="M50 68 C56 46 74 22 97 3 C90 20 88 32 82 46 C77 58 68 66 56 72 Z" fill="${L("i-tail")}" stroke="${a}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M58 62 C64 48 76 34 88 24 C84 36 82 44 78 52 C74 58 68 62 60 66 Z" fill="#fff3b0" opacity=".85"/>
    <polygon points="17,62 29,43 51,40 63,55 57,77 38,87 21,80" fill="${L("i-rock")}" stroke="${a}" stroke-width="4.2" stroke-linejoin="round"/>
    <polygon points="29,43 51,40 63,55 49,58 34,54" fill="#ffffff" opacity=".32"/>
    <polygon points="17,62 34,70 57,77 38,87 21,80" fill="#1c145a" opacity=".35"/>
    <ellipse cx="34" cy="67" rx="5.4" ry="4.2" fill="#4a3abc" stroke="${a}" stroke-width="2" transform="rotate(-18 34 67)"/>
    <ellipse cx="49" cy="68" rx="3.4" ry="2.8" fill="#4a3abc" stroke="${a}" stroke-width="1.8"/>
    <ellipse cx="37" cy="79" rx="2.4" ry="2" fill="#4a3abc"/>
    <path d="M32 45.4 L50 42.6 L61 55.4" stroke="#ffe9a6" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".85"/>
    <circle cx="57" cy="54" r="1.8" fill="#fff" opacity=".9"/>
    ${p(13,38,6,"#ffe9a6")}${p(86,72,5,"#bfe9ff")}${p(68,28,3.6,"#ffffff")}${p(26,20,3,"#ffe9a6",.85)}
  `,stardust:()=>`
    <circle cx="50" cy="56" r="42" fill="${L("i-glow")}" opacity=".55"/>
    <g transform="rotate(-7 50 54)">
      <rect x="41" y="8" width="18" height="15" rx="4.5" fill="${L("i-wood")}" stroke="${a}" stroke-width="3.8"/>
      <path d="M46 12 V19 M51 11 V19 M56 12 V19" stroke="#6f4428" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
      <rect x="37" y="22" width="26" height="9" rx="3.5" fill="${L("i-cyan")}" stroke="${a}" stroke-width="3.8"/>
      <path d="M37 31 C24 39 15 51 15 63 C15 81 31 93 50 93 C69 93 85 81 85 63 C85 51 76 39 63 31 Z" fill="#eafaff" stroke="${a}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M20 68 C24 56 34 54 42 61 C48 51 60 53 64 62 C72 57 80 62 81 70 C80 83 67 91 50 91 C33 91 22 82 20 68 Z" fill="${L("i-gold")}" stroke="${a}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M27 72 C31 66 38 68 43 71 C49 65 57 68 61 72 C66 68 72 70 75 74" stroke="#fff7d0" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".85"/>
      <path d="M27 46 C23 53 22 62 25 70" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
      <circle cx="29" cy="39" r="2.8" fill="#ffffff" opacity=".9"/>
      <path d="M69 40 C74 46 77 54 77 62" stroke="#ffffff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".55"/>
      ${p(38,78,7.5,"#fffbe8")}${p(60,74,4.6,"#fff3b0")}${p(52,62,3,"#ffffff")}
      <circle cx="45" cy="70" r="1.6" fill="#fff"/><circle cx="68" cy="82" r="1.8" fill="#fff"/><circle cx="34" cy="85" r="1.4" fill="#fff3b0"/>
    </g>
    ${p(86,26,7.5,"#ffe27a")}${p(14,36,5.4,"#fff3c4")}${p(76,10,4,"#ffffff")}${p(88,54,3.2,"#ffe9a6",.9)}${p(10,64,3.2,"#fff",.9)}
  `,moonlight:()=>`
    <circle cx="50" cy="54" r="46" fill="${L("i-cyan-glow")}" opacity=".6"/>
    <circle cx="78" cy="24" r="17" fill="${L("i-cyan-glow")}" opacity=".95"/>
    <path d="M62 10 C34 12 12 32 12 56 C12 78 30 94 52 94 C64 94 76 89 86 80 C72 82 58 78 48 68 C34 54 34 28 52 14 C55 12 58 10 62 10 Z" fill="${L("i-moon")}" stroke="${a}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M22 58 C22 42 34 28 50 20" stroke="#fffbe8" stroke-width="3.8" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M25 70 C28 79 34 85 42 89" stroke="#fffbe8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M44 34 C40 44 42 54 50 62" stroke="#d89a34" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"/>
    <path d="M84 76 C70 84 52 86 38 78" stroke="#4a9ad8" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".45" stroke-dasharray="1 6"/>
    ${p(78,24,12,"#9fe8ff")}${p(78,24,6.4,"#ffffff")}${p(88,52,5.4,"#ffe9a6")}${p(64,84,4.4,"#d7f8ff")}${p(12,28,3.4,"#ffe9a6",.9)}${p(90,76,3,"#ffffff",.9)}
  `,strawhat:()=>`
    <circle cx="50" cy="56" r="44" fill="${L("i-glow")}" opacity=".35"/>
    <ellipse cx="50" cy="64" rx="44" ry="16" fill="${L("i-straw")}" stroke="${a}" stroke-width="4.4"/>
    <path d="M8 66 Q50 84 92 66" stroke="#b87a1e" stroke-width="2.8" fill="none" opacity=".6" stroke-linecap="round"/>
    <path d="M18 58 Q50 44 82 58" stroke="#fff8d4" stroke-width="2.8" fill="none" opacity=".65" stroke-linecap="round"/>
    <path d="M26 62 C26 30 36 15 50 15 C64 15 74 30 74 62 Q50 70 26 62 Z" fill="${L("i-straw")}" stroke="${a}" stroke-width="4.4" stroke-linejoin="round"/>
    <path d="M27 54 Q50 63 73 54 L74 63 Q50 72 26 63 Z" fill="${L("i-red")}" stroke="${a}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M30 57.6 Q50 65 70 57.6" stroke="#ffb4b4" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M35 44 C37 32 42 24 47 20 M45 48 C46 36 49 27 53 22 M57 48 C58 38 62 30 67 26" stroke="#b87a1e" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".62"/>
    <path d="M32 38 C36 26 42 20 48 18" stroke="#fff8d4" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".75"/>
    ${p(84,26,7,"#fff3c4")}${p(16,38,5,"#ffffff")}${p(88,48,3.4,"#ffe9a6",.9)}
  `,spacehelmet:()=>`
    <circle cx="50" cy="44" r="42" fill="${L("i-cyan-glow")}" opacity=".55"/>
    <circle cx="50" cy="44" r="34" fill="#bfeaff" opacity=".38"/>
    <circle cx="50" cy="44" r="34" fill="${L("i-sky")}" opacity=".4" stroke="${a}" stroke-width="4.6"/>
    <circle cx="50" cy="44" r="30" fill="none" stroke="#e6fbff" stroke-width="2.4" opacity=".9"/>
    <path d="M25 41 C28 29 38 21 51 19" stroke="#ffffff" stroke-width="5.6" fill="none" stroke-linecap="round" opacity=".88"/>
    <path d="M23 50 C23 54 24 58 26 62" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".65"/>
    <path d="M72 60 C71 66 67 71 62 75" stroke="#ffffff" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".6"/>
    ${p(60,40,4.4,"#ffffff",.9)}${p(66,54,2.8,"#d7f8ff",.85)}
    <path d="M67 26 L77 13" stroke="${a}" stroke-width="4.4" stroke-linecap="round"/>
    <circle cx="79" cy="10.6" r="5.6" fill="${L("i-red")}" stroke="${a}" stroke-width="3"/>
    <circle cx="77.4" cy="8.8" r="1.6" fill="#fff" opacity=".8"/>
    <rect x="17" y="73" width="66" height="17" rx="8.5" fill="${L("i-steel")}" stroke="${a}" stroke-width="4.2"/>
    <path d="M26 78 C36 75.6 50 75.2 62 76" stroke="#ffffff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".8"/>
    <circle cx="29" cy="81.6" r="3.6" fill="#ff5f6d" stroke="${a}" stroke-width="2"/><circle cx="39" cy="81.6" r="3.6" fill="#ffd257" stroke="${a}" stroke-width="2"/><circle cx="49" cy="81.6" r="3.6" fill="#5ce6c0" stroke="${a}" stroke-width="2"/>
    <path d="M58 81.6 H72" stroke="#7f93c8" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2 5.4"/>
    ${p(13,20,6,"#bfeaff")}${p(88,38,4.2,"#ffffff")}
  `,bamboosword:()=>`
    <circle cx="52" cy="48" r="42" fill="${L("i-cyan-glow")}" opacity=".35"/>
    <path d="M38 64 L86 12" stroke="${a}" stroke-width="17" stroke-linecap="round"/>
    <path d="M38 64 L86 12" stroke="${L("i-bamboo")}" stroke-width="10" stroke-linecap="round"/>
    <path d="M36 60 L80 13" stroke="#eaffd8" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
    <path d="M46 59 L54 66 M59 44 L67 51 M72 29 L80 36" stroke="#1f7446" stroke-width="3" stroke-linecap="round"/>
    <path d="M84 15 L92 5 L89 15 L86 18 Z" fill="${L("i-bamboo")}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M30 58 L44 72" stroke="${a}" stroke-width="10" stroke-linecap="round"/>
    <path d="M30 58 L44 72" stroke="${L("i-gold")}" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M36 66 L20 85" stroke="${a}" stroke-width="14" stroke-linecap="round"/>
    <path d="M36 66 L20 85" stroke="${L("i-wood")}" stroke-width="7.6" stroke-linecap="round"/>
    <path d="M32 64 L38 70 M27 72 L33 78 M22 80 L28 86" stroke="#ffe08a" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>
    <circle cx="20" cy="85" r="5" fill="${L("i-gold")}" stroke="${a}" stroke-width="2.8"/>
    <path d="M18 89 C10 92 8 97 14 98 C18 97 20 94 21 90 Z" fill="${L("i-red")}" stroke="${a}" stroke-width="2.6" stroke-linejoin="round"/>
    ${p(86,56,6.4,"#ffe9a6")}${p(16,34,5,"#ffffff")}${p(72,64,3.4,"#bfeaff",.9)}
  `,chefhat:()=>`
    <circle cx="50" cy="46" r="42" fill="${L("i-glow")}" opacity=".4"/>
    <path d="M24 62 C10 60 8 44 22 38 C20 20 44 11 54 26 C64 6 92 10 88 32 C102 38 98 60 80 62 Z" fill="${L("i-white")}" stroke="${a}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M38 38 C40 30 46 26 52 28 M64 28 C70 22 78 26 78 34" stroke="#c2b09c" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M30 32 C36 22 46 18 56 20" stroke="#ffffff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".95"/>
    <rect x="22" y="59" width="58" height="25" rx="8" fill="${L("i-white")}" stroke="${a}" stroke-width="4.2"/>
    <path d="M34 66 V77 M46 66 V77 M58 66 V77 M70 66 V77" stroke="#c2b09c" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M28 64 C42 61 62 61 76 64" stroke="#ffffff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".85"/>
    ${p(86,18,6.4,"#ffe9a6")}${p(11,74,4.8,"#ffffff")}${p(90,66,3.2,"#ffe9a6",.9)}
  `,angelswings:()=>{const e=`<g>
      <path d="M48 54 C32 31 12 29 8 42 C16 42 18 48 14 54 C24 54 26 60 24 67 C34 63 42 67 48 80 Z" fill="${L("i-wing")}" stroke="${a}" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M40 48 C32 48 26 52 20 58 M40 60 C34 60 30 62 26 66 M41 70 C38 70 34 72 31 75" stroke="#9dbfe8" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M14 44 C20 42 26 42 32 44" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>
    </g>`;return`
    <circle cx="50" cy="58" r="40" fill="${L("i-glow")}" opacity=".6"/>
    <ellipse cx="50" cy="14" rx="22" ry="6.6" fill="none" stroke="${a}" stroke-width="8.4"/>
    <ellipse cx="50" cy="14" rx="22" ry="6.6" fill="none" stroke="#ffd257" stroke-width="4.4"/>
    <path d="M35 13 C40 9.6 48 8.6 56 9.6" stroke="#fff8d4" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${e}<g transform="translate(100 0) scale(-1 1)">${e}</g>
    ${p(50,62,12,"#ffe27a")}${p(50,62,6,"#fffbe8")}
    ${p(12,82,4.6,"#ffe9a6")}${p(88,82,4.6,"#bfeaff")}${p(84,26,4,"#ffffff",.95)}
    `},witchhat:()=>`
    <circle cx="50" cy="52" r="44" fill="${L("i-cyan-glow")}" opacity=".32"/>
    <ellipse cx="50" cy="72" rx="44" ry="13.5" fill="${L("i-violet")}" stroke="${a}" stroke-width="4.4"/>
    <path d="M16 68 C24 70 30 71 34 72" stroke="#e2d4ff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".65"/>
    <path d="M21 70 C33 51 46 27 71 7 C64 26 68 50 83 70 Q52 81 21 70 Z" fill="${L("i-violet")}" stroke="${a}" stroke-width="4.4" stroke-linejoin="round"/>
    <path d="M22 62 Q52 73 82 63 L83 71 Q52 82 21 71 Z" fill="${L("i-gold")}" stroke="${a}" stroke-width="3.2" stroke-linejoin="round"/>
    ${Ht(52,70,7.4,"#fff0a8",2.8)}
    <path d="M41 52 C45 42 52 32 60 22" stroke="#e2d4ff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".72"/>
    <path d="M48 46 C50 40 54 35 58 31" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M20 74 Q50 86 82 74" stroke="#1c1050" stroke-width="2.6" fill="none" opacity=".4" stroke-linecap="round"/>
    <circle cx="70" cy="10" r="3.6" fill="${L("i-gold")}" stroke="${a}" stroke-width="2.4"/>
    ${p(86,30,7.4,"#ffe9a6")}${p(12,38,5.2,"#e9d5ff")}${p(76,46,3.4,"#ffffff")}${p(24,22,3.2,"#e9d5ff",.85)}
  `,catmask:()=>`
    <circle cx="50" cy="48" r="42" fill="${L("i-cyan-glow")}" opacity=".42"/>
    <path d="M12 66 C16 28 84 28 88 66" stroke="${a}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M12 66 C16 28 84 28 88 66" stroke="#b8a6ff" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M22 52 C28 38 38 32 50 30" stroke="#e6deff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
    <polygon points="8,62 15,9 48,42" fill="${L("i-cyan")}" stroke="${a}" stroke-width="4.2" stroke-linejoin="round"/>
    <polygon points="19,50 23,25 39,40" fill="#f4b8ff" stroke="${a}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M17 48 L19 24 M19 24 L38 39" stroke="#ffffff" stroke-width="2.2" fill="none" opacity=".65" stroke-linecap="round"/>
    <polygon points="92,62 85,9 52,42" fill="${L("i-cyan")}" stroke="${a}" stroke-width="4.2" stroke-linejoin="round"/>
    <polygon points="81,50 77,25 61,40" fill="#f4b8ff" stroke="${a}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M83 48 L81 24 M81 24 L62 39" stroke="#ffffff" stroke-width="2.2" fill="none" opacity=".65" stroke-linecap="round"/>
    <polygon points="50,34 60,47 50,62 40,47" fill="${L("i-gold")}" stroke="${a}" stroke-width="3.4" stroke-linejoin="round"/>
    <polygon points="50,40 54.4,47 50,55 45.6,47" fill="#fff7d6"/>
    <circle cx="48" cy="44" r="1.4" fill="#fff"/>
    <path d="M26 78 L11 74 M26 86 L13 88 M74 78 L89 74 M74 86 L87 88" stroke="${a}" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
    ${p(85,72,5.6,"#ffe9a6")}${p(12,86,4.2,"#bfeaff")}${p(79,18,3.6,"#ffffff")}
  `,redscarf:()=>`
    <circle cx="50" cy="52" r="44" fill="${L("i-glow")}" opacity=".35"/>
    <path d="M8 36 C22 22 42 24 56 36 C68 47 80 44 92 29 L92 52 C84 66 68 70 52 58 C40 48 26 48 14 60 Z" fill="${L("i-red")}" stroke="${a}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M38 52 C42 68 36 82 24 92 L48 93 C58 82 58 66 52 52 Z" fill="${L("i-red")}" stroke="${a}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M38 58 C42 70 38 82 30 88 L42 88 C48 80 48 68 46 58 Z" fill="#8c142c" opacity=".4"/>
    <path d="M17 38 C28 29 42 32 52 41" stroke="#ffb4b4" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".82"/>
    <path d="M62 53 C70 56 77 53 84 46" stroke="#ffb4b4" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M43 64 C44 73 41 81 35 86" stroke="#ffb4b4" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M56 60 C64 66 76 64 86 54" stroke="#8c142c" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".55"/>
    <circle cx="47" cy="48" r="9.4" fill="${L("i-red")}" stroke="${a}" stroke-width="4"/>
    <path d="M42.6 45 C44 42.6 47 41.8 50 42.4" stroke="#ffc8c8" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>
    ${Ht(47,48,4.6,"#ffe27a",2.2)}
    ${p(86,74,6,"#ffe9a6")}${p(12,80,4.6,"#ffd0de")}${p(78,15,4.2,"#ffffff")}
  `};function ie(e,o=72,t=""){const r=wr[e];return r?`<svg class="item-icon v2 ${t}" width="${o}" height="${o}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${r()}</svg>`:""}const Ze=[{name:"ธรรมดา",stars:1,color:"#2f8f6b",bg:"#e2f6ec",edge:"#8fd6b4"},{name:"หายากขึ้น",stars:2,color:"#2277c4",bg:"#e2f2ff",edge:"#7cc6f5"},{name:"หายาก",stars:3,color:"#7448d6",bg:"#efe6ff",edge:"#b899ff"},{name:"ตำนาน",stars:4,color:"#a8650a",bg:"#fff0cf",edge:"#ffc24d"}],Le={garden:{name:"พืชสวน",plural:"พืชสวน",hint:"เมล็ดฐานจากตู้แคปซูลหรือพ่อค้าเร่"},hybrid:{name:"พืชผสม",plural:"พืชผสม",hint:"ผสมในเครื่อง ปลูกชิดกัน หรือใส่ของวิเศษ"},mascot:{name:"พืชสมมุติ",plural:"พืชสมมุติ",hint:"ใส่ไอเทมธีมตอนปลูก แล้วจะได้ตัวละครพืชขำ ๆ"}},_=[{id:"carrot",name:"แครอท",category:"garden",rarity:0,growSec:16,sell:14,yield:2,seedBack:.35,flavor:"หวานกรอบแบบไม่ต้องใส่เสียงเอฟเฟกต์"},{id:"tomato",name:"มะเขือเทศ",category:"garden",rarity:0,growSec:24,sell:22,yield:2,seedBack:.35,flavor:"ฉ่ำน้ำจนต้องเช็ดปากก่อนคุย"},{id:"mushroom",name:"เห็ดเรืองแสง",category:"garden",rarity:0,growSec:32,sell:32,yield:2,seedBack:.35,flavor:"เรืองแสงเบา ๆ พอให้อ่านหนังสือตอนดึกได้"},{id:"strawberry",name:"สตรอว์เบอร์รี",category:"garden",rarity:1,growSec:40,sell:36,yield:2,seedBack:.35,flavor:"หวานอมเปรี้ยว กินแล้วอยากกระโดดสองที"},{id:"sunflower",name:"ทานตะวัน",category:"garden",rarity:1,growSec:50,sell:46,yield:2,seedBack:.35,flavor:"หันตามแสงจันทร์แทนที่จะหันตามตะวัน"},{id:"pumpkin",name:"ฟักทอง",category:"garden",rarity:1,growSec:62,sell:60,yield:2,seedBack:.35,flavor:"กลมโต พร้อมกลายเป็นซุปหรือรถม้าก็ได้"},{id:"rubber",name:"ต้นยางยืดหยุ่น",category:"garden",rarity:2,growSec:76,sell:78,yield:2,seedBack:.35,flavor:"ยืดหยุ่นดีจนสงสัยว่าเป็นต้นไม้หรือลูกโป่ง"},{id:"crystal",name:"ต้นคริสตัล",category:"garden",rarity:2,growSec:90,sell:92,yield:2,seedBack:.35,flavor:"ผลึกใสกะพริบวิบวับ ชาวสวนชอบเอาไปตั้งโชว์"},{id:"glowcarrot",name:"แครอทเรืองแสง",category:"hybrid",rarity:2,growSec:58,sell:140,yield:1,seedBack:.25,flavor:"แครอทเรืองแสงนวล ปอกแล้วสว่างจนไม่ต้องเปิดไฟ",recipe:{method:"machine",a:"carrot",b:"mushroom"}},{id:"suntomato",name:"มะเขือตะวัน",category:"hybrid",rarity:2,growSec:68,sell:170,yield:1,seedBack:.25,flavor:"มะเขือเทศสีทองกลิ่นดอกไม้ รสหวานซ่อนเปรี้ยว",recipe:{method:"machine",a:"tomato",b:"sunflower"}},{id:"rubypumpkin",name:"ฟักทองทับทิม",category:"hybrid",rarity:3,growSec:82,sell:240,yield:1,seedBack:.25,flavor:"ผิวเป็นทับทิมแวววาว กรุบกรอบแม้จะเอาไปตุ๋นก็ตาม",recipe:{method:"machine",a:"pumpkin",b:"strawberry"}},{id:"sunstrawberry",name:"สตรอว์สุริยัน",category:"hybrid",rarity:2,growSec:60,sell:160,yield:1,seedBack:.25,flavor:"สตรอว์เบอร์รีกลีบสุริยัน หวานแสบตาเวลาโดนแสง",recipe:{method:"adjacent",a:"strawberry",b:"sunflower"}},{id:"crystalmushroom",name:"เห็ดคริสตัล",category:"hybrid",rarity:3,growSec:84,sell:250,yield:1,seedBack:.25,flavor:"เห็ดหัวผลึกเล่นแสง เอาไปผัดแล้วมีเสียงกรุ๊งกริ๊ง",recipe:{method:"adjacent",a:"mushroom",b:"crystal"}},{id:"cosmicpumpkin",name:"ฟักทองจักรวาล",category:"hybrid",rarity:3,growSec:78,sell:260,yield:1,seedBack:.25,flavor:"ฟักทองที่มีวงแหวนดาวล้อมรอบ หนักกว่าที่เห็นเยอะ",recipe:{method:"charm",a:"pumpkin",b:"stardust"}},{id:"mooncrystal",name:"คริสตัลจันทรา",category:"hybrid",rarity:3,growSec:92,sell:320,yield:1,seedBack:.25,flavor:"คริสตัลที่ดูดแสงจันทร์ไว้เต็มลูก เปล่งประกายตอนดึก",recipe:{method:"charm",a:"crystal",b:"moonlight"}},{id:"spacecarrot",name:"แครอทอวกาศ",category:"hybrid",rarity:3,growSec:66,sell:210,yield:1,seedBack:.25,flavor:"แครอทสีจักรวาล ใครกินแล้วอิ่มเหมือนได้เดินทางไกล",recipe:{method:"charm",a:"carrot",b:"meteor"}},{id:"luffy",name:"ต้นลูฟี่",category:"mascot",rarity:3,growSec:105,sell:520,yield:1,seedBack:0,flavor:"ยืดได้ไม่จำกัด แต่ไม่ยอมห่างหมวกฟาง",note:"ชื่อเล่นช่วงต้นแบบ — ถ้าเปิดเกมจริงจะใช้ชื่อออริจินัลว่า “หน่อหมวกฟาง”",recipe:{method:"theme",a:"rubber",b:"strawhat"}},{id:"spacepumpkin",name:"ฟักทองนักบินอวกาศ",category:"mascot",rarity:3,growSec:88,sell:300,yield:1,seedBack:0,flavor:"ก้าวเล็ก ๆ ของฟักทอง ก้าวใหญ่ ๆ ของสวน",recipe:{method:"theme",a:"pumpkin",b:"spacehelmet"}},{id:"swordtomato",name:"มะเขือนักดาบ",category:"mascot",rarity:2,growSec:80,sell:240,yield:1,seedBack:0,flavor:"ไม่ยอมให้ใครมาเก็บก่อนสุก",recipe:{method:"theme",a:"tomato",b:"bamboosword"}},{id:"chefmushroom",name:"เห็ดเชฟกระทะร้อน",category:"mascot",rarity:2,growSec:74,sell:220,yield:1,seedBack:0,flavor:"ตำรับลับ: เห็ดผัดแสงจันทร์",recipe:{method:"theme",a:"mushroom",b:"chefhat"}},{id:"angelstrawberry",name:"สตรอว์เทพธิดา",category:"mascot",rarity:2,growSec:82,sell:250,yield:1,seedBack:0,flavor:"หวานจนมีปีกบินไปหาเอง",recipe:{method:"theme",a:"strawberry",b:"angelswings"}},{id:"witchcarrot",name:"แครอทแม่มด",category:"mascot",rarity:2,growSec:70,sell:200,yield:1,seedBack:0,flavor:"ร่ายเวทเรียกความอร่อย",recipe:{method:"theme",a:"carrot",b:"witchhat"}},{id:"catcrystal",name:"คริสตัลหูแมว",category:"mascot",rarity:3,growSec:108,sell:500,yield:1,seedBack:0,flavor:"ติ๊ก ๆ แต่อย่าลองตบ",recipe:{method:"theme",a:"crystal",b:"catmask"}},{id:"heroflower",name:"ทานตะวันฮีโร่",category:"mascot",rarity:3,growSec:94,sell:360,yield:1,seedBack:0,flavor:"มีประโยชน์ทุกมื้อ แต่วันนี้ขอเป็นฮีโร่",recipe:{method:"theme",a:"sunflower",b:"redscarf"}}],C=Object.fromEntries(_.map(e=>[e.id,e])),Ge={garden:_.filter(e=>e.category==="garden"),hybrid:_.filter(e=>e.category==="hybrid"),mascot:_.filter(e=>e.category==="mascot")},br=Ge.garden,xr=br.map(e=>e.id),He=[{id:"meteor",name:"เศษอุกกาบาต",kind:"charm",rarity:2,short:"ของวิเศษ",desc:"หินจากฟากฟ้าที่ยังอุ่น ๆ เอาไปใส่ตอนปลูกกับ “แครอท” แล้วจะได้แครอทอวกาศ"},{id:"stardust",name:"ฝุ่นดาว",kind:"charm",rarity:2,short:"ของวิเศษ",desc:"ผงวิบวับจากทางช้างเผือก เอาไปใส่ตอนปลูกกับ “ฟักทอง” แล้วจะได้ฟักทองจักรวาล"},{id:"moonlight",name:"ประกายจันทร์",kind:"charm",rarity:2,short:"ของวิเศษ",desc:"เศษแสงจันทร์เย็น ๆ เอาไปใส่ตอนปลูกกับ “ต้นคริสตัล” แล้วจะได้คริสตัลจันทรา"},{id:"witchhat",name:"หมวกแม่มด",kind:"theme",rarity:2,short:"ไอเทมธีม",desc:"หมวกยอดแหลมสำหรับแม่มดมือใหม่ ใส่คู่กับ “แครอท” แล้วจะได้แครอทแม่มด"},{id:"chefhat",name:"หมวกเชฟ",kind:"theme",rarity:2,short:"ไอเทมธีม",desc:"หมวกฟูฟ่องของเชฟผู้จริงจัง ใส่คู่กับ “เห็ดเรืองแสง” แล้วจะได้เห็ดเชฟกระทะร้อน"},{id:"angelswings",name:"ปีกนางฟ้า",kind:"theme",rarity:2,short:"ไอเทมธีม",desc:"ปีกขนนุ่มสีขาวบริสุทธิ์ ใส่คู่กับ “สตรอว์เบอร์รี” แล้วจะได้สตรอว์เทพธิดา"},{id:"bamboosword",name:"ดาบไม้ไผ่",kind:"theme",rarity:2,short:"ไอเทมธีม",desc:"ดาบไม้ไผ่ที่เบาจนแทบไม่รู้สึกว่าถือ ใส่คู่กับ “มะเขือเทศ” แล้วจะได้มะเขือนักดาบ"},{id:"spacehelmet",name:"หมวกนักบินอวกาศ",kind:"theme",rarity:2,short:"ไอเทมธีม",desc:"หมวกแก้วใสมีเสาอากาศจิ๋ว ใส่คู่กับ “ฟักทอง” แล้วจะได้ฟักทองนักบินอวกาศ"},{id:"redscarf",name:"ผ้าคลุมฮีโร่",kind:"theme",rarity:3,short:"ไอเทมธีม",desc:"ผ้าคลุมสีแดงที่ปลิวสวยแม้ไม่มีลม ใส่คู่กับ “ทานตะวัน” แล้วจะได้ทานตะวันฮีโร่"},{id:"catmask",name:"หูแมวคริสตัล",kind:"theme",rarity:3,short:"ไอเทมธีม",desc:"ที่คาดหูแมวแวววาวแบบผลึก ใส่คู่กับ “ต้นคริสตัล” แล้วจะได้คริสตัลหูแมว"},{id:"strawhat",name:"หมวกฟาง",kind:"theme",rarity:3,short:"ไอเทมธีม",desc:"หมวกฟางยอดนิยมของชาวสวนนักผจญภัย ใส่คู่กับ “ต้นยางยืดหยุ่น” แล้วจะได้ต้นลูฟี่"}],V=Object.fromEntries(He.map(e=>[e.id,e])),ot=He.filter(e=>e.kind==="theme");He.filter(e=>e.kind==="charm");const so=_.filter(e=>e.recipe&&(e.recipe.method==="charm"||e.recipe.method==="theme")).map(e=>({seedId:e.recipe.a,itemId:e.recipe.b,resultId:e.id,method:e.recipe.method}));function Mr(e){return so.filter(o=>o.seedId===e)}const ao=(e,o)=>[e,o].sort().join("|"),lo=_.filter(e=>e.recipe?.method==="machine").map(e=>({a:e.recipe.a,b:e.recipe.b,result:e.id})),vr=_.filter(e=>e.recipe?.method==="adjacent").map(e=>({a:e.recipe.a,b:e.recipe.b,result:e.id})),Cr=Object.fromEntries(lo.map(e=>[ao(e.a,e.b),e.result])),no=Object.fromEntries(vr.map(e=>[ao(e.a,e.b),e.result]));function Lr(e,o){return so.find(t=>t.seedId===e&&t.itemId===o)??null}const qt=[.5,.32,.14,.04],mt=[[{kind:"seed",id:"carrot",qty:1,weight:40},{kind:"seed",id:"tomato",qty:1,weight:35},{kind:"seed",id:"mushroom",qty:1,weight:25}],[{kind:"seed",id:"strawberry",qty:1,weight:30},{kind:"seed",id:"sunflower",qty:1,weight:25},{kind:"seed",id:"pumpkin",qty:1,weight:20},{kind:"seed",id:"rubber",qty:1,weight:13},{kind:"seed",id:"crystal",qty:1,weight:12}],[{kind:"item",id:"witchhat",qty:1,weight:11},{kind:"item",id:"chefhat",qty:1,weight:11},{kind:"item",id:"angelswings",qty:1,weight:11},{kind:"item",id:"bamboosword",qty:1,weight:11},{kind:"item",id:"spacehelmet",qty:1,weight:11},{kind:"item",id:"stardust",qty:1,weight:8},{kind:"item",id:"moonlight",qty:1,weight:8},{kind:"item",id:"meteor",qty:1,weight:8},{kind:"seed",id:"glowcarrot",qty:1,weight:5},{kind:"seed",id:"suntomato",qty:1,weight:5},{kind:"seed",id:"rubypumpkin",qty:1,weight:4},{kind:"seed",id:"sunstrawberry",qty:1,weight:3},{kind:"seed",id:"crystalmushroom",qty:1,weight:4}],[{kind:"item",id:"strawhat",qty:1,weight:22},{kind:"item",id:"catmask",qty:1,weight:14},{kind:"item",id:"redscarf",qty:1,weight:14},{kind:"item",id:"stardust",qty:2,weight:8},{kind:"item",id:"moonlight",qty:2,weight:7},{kind:"item",id:"meteor",qty:2,weight:7},{kind:"seed",id:"cosmicpumpkin",qty:1,weight:10},{kind:"seed",id:"mooncrystal",qty:1,weight:9},{kind:"seed",id:"spacecarrot",qty:1,weight:9}]],fe=50,he=450,de=10,rt=300*1e3,jr=[{id:"carrot",qty:3,price:24,stock:1},{id:"tomato",qty:3,price:40,stock:1},{id:"mushroom",qty:2,price:44,stock:1},{id:"strawberry",qty:2,price:64,stock:1},{id:"sunflower",qty:2,price:82,stock:1},{id:"pumpkin",qty:2,price:104,stock:1},{id:"rubber",qty:1,price:90,stock:1},{id:"crystal",qty:1,price:108,stock:1}],Ir=[{id:"witchhat",price:120,stock:1},{id:"chefhat",price:130,stock:1},{id:"angelswings",price:150,stock:1},{id:"bamboosword",price:140,stock:1},{id:"spacehelmet",price:170,stock:1},{id:"redscarf",price:250,stock:1},{id:"catmask",price:290,stock:1},{id:"strawhat",price:280,stock:1}],Fr=[{id:"meteor",price:58,stock:2},{id:"stardust",price:64,stock:2},{id:"moonlight",price:72,stock:2}],gt=[{id:"sprout",name:"ชุดชาวสวนน้อย",price:0,desc:"ชุดเริ่มต้นจากค่ายกลางคืน ใส่มาก็อบอุ่นเหมือนกลับบ้าน",main:"#3f9f78",dark:"#256a56",accent:"#ffe27a"},{id:"frog",name:"ชุดกบตาคม",price:180,desc:"ฮู้ดกบตาโตสำหรับคนชอบนั่งเงียบ ๆ ริมกองไฟ",main:"#58b85c",dark:"#2d7a45",accent:"#f6e27a"},{id:"fox",name:"ชุดจิ้งจอกจอมก้าว",price:260,desc:"หางฟู ๆ อบอุ่นเหมือนกองไฟ ใครเห็นก็อยากลูบ",main:"#e9783a",dark:"#a84a20",accent:"#fff0d2"},{id:"star",name:"ชุดดาวหลับปุ๋ย",price:320,desc:"ชุดนอนลายดาว ใส่แล้วง่วงทันทีแม้ยังไม่ได้รดน้ำ",main:"#4a4fae",dark:"#2c2f78",accent:"#ffe27a"}],oe=Object.fromEntries(gt.map(e=>[e.id,e])),$e=[{name:"น้ำตาลเกาลัด",base:"#5b3a2e",dark:"#3b251f",light:"#8a5c47"},{name:"น้ำเงินราตรี",base:"#232a5c",dark:"#15193c",light:"#4a56a0"},{name:"ชมพูซากุระ",base:"#f08fb4",dark:"#c25f88",light:"#ffc0d7"},{name:"ทองแสงจันทร์",base:"#f2d48a",dark:"#c9a252",light:"#fff0be"}],ke=[{name:"ผิวขาวอมชมพู",base:"#ffe0c2",shade:"#f2b995",blush:"#ff8e88"},{name:"ผิวอุ่นแสงแดด",base:"#f6c9a0",shade:"#dfa27a",blush:"#ff8b7e"},{name:"ผิวสีน้ำผึ้ง",base:"#d9a06c",shade:"#b97d4e",blush:"#ff8a7a"},{name:"ผิวดาร์กละมุน",base:"#9a6a4a",shade:"#7a4e34",blush:"#f07a70"}],ue=[{name:"ส้มกองไฟ",base:"#ffb454",dark:"#e08a2e"},{name:"เขียวมิ้นต์",base:"#5cd6b4",dark:"#2a9e85"},{name:"ชมพูอมเบอร์รี",base:"#ff8fa8",dark:"#d45c7a"},{name:"ม่วงฝันดี",base:"#8f8cf5",dark:"#5a56c4"},{name:"ครีมนมสด",base:"#f5efe0",dark:"#cfc5ad"}],Oe=[{id:0,name:"บ๊อบนุ่ม"},{id:1,name:"หางม้าเปียก"}],Qt={sprout:{hi:"#d4ffe8",mid:"#35cba2",lo:"#0c6a6c"},frog:{hi:"#fff4b8",mid:"#ffb42e",lo:"#9a4c10"},fox:{hi:"#ffeab0",mid:"#ffa236",lo:"#a83c14"},star:{hi:"#ece2ff",mid:"#8c7cf6",lo:"#392c9c"}},Bt={sprout:"#fff1d6",frog:"#fbf2b8",fox:"#fff6e6",star:"#3a3f9a"},W=(e,o,t,r="#ffe27a",i=2.4,s=a,l=0)=>`<polygon points="${Yt(e,o,t,t*.46)}" fill="${r}" stroke="${s}" stroke-width="${i}" stroke-linejoin="round"${l?` transform="rotate(${l} ${e} ${o})"`:""}/>`;function Rt(e,o,t,r,i=1){return`<g>
    <!-- sclera -->
    <ellipse cx="${e}" cy="${o}" rx="${15.4}" ry="${18.4}" fill="#fffaf4" stroke="${a}" stroke-width="4.4"/>
    <path d="M${e-15.4+2.4} ${o-5} Q${e} ${o-18.4-2} ${e+15.4-2.4} ${o-5} L${e+15.4-3} ${o-9} Q${e} ${o-18.4+1} ${e-15.4+3} ${o-9} Z" fill="#c9c2e6" opacity=".55"/>
    <!-- iris -->
    <ellipse cx="${e}" cy="${o+1.2}" rx="11.6" ry="14.4" fill="url(#${r}-iris)"/>
    <ellipse cx="${e}" cy="${o-4.4}" rx="9.6" ry="7.6" fill="${t.lo}" opacity=".55"/>
    <ellipse cx="${e}" cy="${o+1.6}" rx="5.6" ry="7.6" fill="#120c2c"/>
    <path d="M${e-8.6} ${o+5.6} Q${e} ${o+12.4} ${e+8.6} ${o+5.6}" stroke="${t.hi}" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".88"/>
    <ellipse cx="${e}" cy="${o+9.4}" rx="5.4" ry="2.8" fill="${t.hi}" opacity=".72"/>
    <!-- highlights -->
    <ellipse cx="${e-5.4}" cy="${o-6.6}" rx="4.8" ry="5.6" fill="#ffffff" transform="rotate(-18 ${e-5.4} ${o-6.6})"/>
    <circle cx="${e+5.2}" cy="${o+3.4}" r="2.3" fill="#ffffff" opacity=".95"/>
    <circle cx="${e+1.2}" cy="${o-10.4}" r="1.5" fill="${t.hi}"/>
    <!-- lashes -->
    <path d="M${e-15.4-1.6} ${o-4.6} Q${e-15.4+.6} ${o-18.4-4.6} ${e} ${o-18.4-1.4} Q${e+15.4-.8} ${o-18.4-4.2} ${e+15.4+1.8} ${o-4.2}" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${e-i*(15.4+.6)} ${o-6} L${e-i*(15.4+6.6)} ${o-11.6}" stroke="${a}" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M${e-i*(15.4-2.4)} ${o-11.4} L${e-i*(15.4+2.6)} ${o-16.6}" stroke="${a}" stroke-width="3" stroke-linecap="round" opacity=".85"/>
    <path d="M${e-7.6} ${o+18.4+.6} Q${e} ${o+18.4+3.4} ${e+7.6} ${o+18.4+.2}" stroke="${a}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>
  </g>`}function it(e,o=220,t="av",r=""){const i=oe[e.outfit]??oe.sprout,s=ke[e.skin]??ke[0],l=$e[e.hair]??$e[0],n=ue[e.shirt]??ue[0],h=Qt[i.id]??Qt.sprout,$=Bt[i.id]??Bt.sprout,u=e.themeItem,m=i.id,x=i.main,M=i.dark,v=i.accent,N=`<defs>
    <linearGradient id="${t}-skin" x1="0.18" y1="0" x2="0.86" y2="1">
      <stop offset="0" stop-color="${s.base}"/><stop offset=".58" stop-color="${s.base}"/><stop offset="1" stop-color="${s.shade}"/>
    </linearGradient>
    <radialGradient id="${t}-iris" cx="0.5" cy="0.62" r="0.62">
      <stop offset="0" stop-color="${h.hi}"/><stop offset=".42" stop-color="${h.mid}"/><stop offset="1" stop-color="${h.lo}"/>
    </radialGradient>
    <linearGradient id="${t}-suit" x1="0.12" y1="0" x2="0.86" y2="1">
      <stop offset="0" stop-color="${x}"/><stop offset=".5" stop-color="${x}"/><stop offset="1" stop-color="${M}"/>
    </linearGradient>
    <linearGradient id="${t}-hood-in" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="${M}"/><stop offset=".55" stop-color="${M}"/><stop offset="1" stop-color="#140d2e"/>
    </linearGradient>
    <linearGradient id="${t}-hair" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="${l.base}"/><stop offset=".55" stop-color="${l.base}"/><stop offset="1" stop-color="${l.dark}"/>
    </linearGradient>
    <linearGradient id="${t}-belly" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".45" stop-color="${$}"/><stop offset="1" stop-color="${$}"/>
    </linearGradient>
    <linearGradient id="${t}-gold" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#fff5bd"/><stop offset=".45" stop-color="#ffd055"/><stop offset="1" stop-color="#d98a2a"/>
    </linearGradient>
    <linearGradient id="${t}-red" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#ff8f8f"/><stop offset=".45" stop-color="#e13a4a"/><stop offset="1" stop-color="#8f162e"/>
    </linearGradient>
    <linearGradient id="${t}-violet" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#c4a8fb"/><stop offset=".45" stop-color="#6d4ec6"/><stop offset="1" stop-color="#39218a"/>
    </linearGradient>
    <linearGradient id="${t}-white" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#fbf3e6"/><stop offset="1" stop-color="#d8c8b4"/>
    </linearGradient>
    <linearGradient id="${t}-wing" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#eaf4ff"/><stop offset="1" stop-color="#a9c6f2"/>
    </linearGradient>
    <linearGradient id="${t}-glass" x1="0.15" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#e8fbff" stop-opacity=".5"/><stop offset=".4" stop-color="#a8e2ff" stop-opacity=".12"/><stop offset="1" stop-color="#7fc8ff" stop-opacity=".24"/>
    </linearGradient>
    <linearGradient id="${t}-steel" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#dbe6fa"/><stop offset="1" stop-color="#93a5d0"/>
    </linearGradient>
    <linearGradient id="${t}-flower" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#e2ffa8"/><stop offset=".5" stop-color="#7fdc6c"/><stop offset="1" stop-color="#2c9154"/>
    </linearGradient>
    <radialGradient id="${t}-blush" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${s.blush}" stop-opacity=".78"/><stop offset="1" stop-color="${s.blush}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;let T="";if(u==="angelswings"){const Tt=Io=>`<g transform="${Io===-1?"translate(220 0) scale(-1 1)":""}">
      <path d="M72 174 C54 138 24 112 4 110 C11 122 9 134 2 146 C19 147 30 157 36 174 Z" fill="url(#${t}-wing)" stroke="${a}" stroke-width="5.4" stroke-linejoin="round"/>
      <path d="M68 186 C48 168 25 163 8 172 C18 180 20 192 12 205 C29 201 42 209 48 224 Z" fill="url(#${t}-wing)" stroke="${a}" stroke-width="5.4" stroke-linejoin="round"/>
      <path d="M70 198 C57 206 48 218 44 234 C57 230 68 222 76 210 Z" fill="url(#${t}-wing)" stroke="${a}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M18 124 C28 132 38 144 46 160 M24 170 C34 174 42 182 48 192 M46 202 C52 204 58 208 62 214" stroke="#9dbfe8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
      <path d="M14 122 C20 120 26 120 32 124 M18 174 C24 172 30 172 36 176" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
    </g>`;T+=Tt(1)+Tt(-1)}u==="redscarf"&&(T+=`<g>
      <path d="M86 180 C56 170 28 148 15 114 C13 107 22 103 28 110 C46 126 68 134 96 138 Z" fill="url(#${t}-red)" stroke="${a}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M84 182 C56 192 36 210 28 238 C24 248 38 254 48 246 C54 240 58 244 64 251 C74 235 84 218 98 206 Z" fill="url(#${t}-red)" stroke="${a}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M30 126 C44 138 60 146 80 150" stroke="#ffb0b0" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".72"/>
      <path d="M48 230 C56 222 68 212 84 202" stroke="#ffb0b0" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".65"/>
      <path d="M24 240 C26 232 32 224 38 220" stroke="#ffb0b0" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".6"/>
    </g>`),u==="bamboosword"&&(T+=`<g>
      <path d="M188 252 L204 28" stroke="${a}" stroke-width="20" stroke-linecap="round"/>
      <path d="M188 252 L204 28" stroke="#7ecf6b" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M185 250 L198 62" stroke="#c6f7b0" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
      <path d="M188 214 L206 218 M192 172 L210 176 M196 130 L212 134 M199 90 L214 94 M202 52 L215 55" stroke="#2c8a54" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M204 28 L208 10" stroke="${a}" stroke-width="11" stroke-linecap="round"/>
      <path d="M204 28 L208 10" stroke="#8fe07a" stroke-width="5.4" stroke-linecap="round"/>
      <path d="M204 28 C194 30 190 22 198 22 C196 18 204 18 206 24 Z" fill="#e14b4b" stroke="${a}" stroke-width="2.8" stroke-linejoin="round" transform="translate(2 4)"/>
      <path d="M192 240 C180 246 176 258 188 262 C196 258 200 250 198 242 Z" fill="url(#${t}-red)" stroke="${a}" stroke-width="4.2" stroke-linejoin="round"/>
    </g>`),m==="fox"&&(T+=`<g>
      <path d="M150 228 C186 238 214 214 208 180 C204 156 182 154 174 172 C188 174 192 194 172 208 C164 214 152 218 142 222 Z" fill="url(#${t}-suit)" stroke="${a}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M208 180 C204 156 182 154 174 172 C186 174 194 184 192 196 C200 192 206 188 208 180 Z" fill="#fff6e6" stroke="${a}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M196 178 C188 168 182 166 176 168 M196 186 C190 190 184 192 178 190" stroke="${a}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>
    </g>`),e.hairstyle===1&&(T+=`<g>
      <path d="M160 92 C186 92 208 112 210 142 C212 170 198 196 178 206 C184 186 182 162 168 142 C160 130 156 110 160 92 Z" fill="url(#${t}-hair)" stroke="${a}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M190 116 C200 134 202 158 190 180 M180 112 C192 130 194 154 184 180" stroke="${l.light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".62"/>
      <path d="M172 100 C176 104 180 108 184 114" stroke="${l.light}" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".7"/>
      <circle cx="164" cy="96" r="9" fill="${v}" stroke="${a}" stroke-width="4"/>
      <circle cx="161" cy="93" r="2.4" fill="#fff" opacity=".7"/>
    </g>`);const Y=`url(#${t}-suit)`;let X=`
    <ellipse cx="110" cy="256" rx="68" ry="11" fill="#060820" opacity=".5"/>
    <!-- feet -->
    <ellipse cx="84" cy="242" rx="22" ry="13" fill="${M}" stroke="${a}" stroke-width="5"/>
    <ellipse cx="136" cy="242" rx="22" ry="13" fill="${M}" stroke="${a}" stroke-width="5"/>
    <path d="M69 239 H95 M121 239 H147" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity=".4"/>
    <path d="M71 247 H95 M123 247 H147" stroke="${a}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>
    <!-- torso -->
    <path d="M60 244 C52 206 66 168 110 162 C154 168 168 206 160 244 C142 254 78 254 60 244 Z" fill="${Y}" stroke="${a}" stroke-width="5.4" stroke-linejoin="round"/>
    <path d="M140 172 C154 188 158 218 152 242 C143 247 134 249 126 250 C138 228 142 196 132 176 Z" fill="#0d0726" opacity=".28"/>
    <path d="M72 182 C64 196 62 214 64 230" stroke="#ffffff" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".34"/>
    <ellipse cx="110" cy="216" rx="28" ry="31" fill="url(#${t}-belly)" stroke="${a}" stroke-width="4.2"/>
    <ellipse cx="101" cy="200" rx="9" ry="5" fill="#ffffff" opacity=".45" transform="rotate(-24 101 200)"/>
  `;m==="sprout"?X+=`
      <circle cx="110" cy="190" r="13.5" fill="${n.base}" stroke="${a}" stroke-width="4"/>
      <path d="M110 196 C110 190 109 184 111 178" stroke="${a}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <path d="M110 190 C101 190 96 185 95 179 C103 178 108 182 110 188 Z" fill="#7fdc6c" stroke="${a}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M110 188 C119 187 124 182 125 175 C117 175 112 179 110 186 Z" fill="#c2f29a" stroke="${a}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="105" cy="186" r="2.2" fill="#fff" opacity=".55"/>
    `:m==="frog"?X+=`
      <ellipse cx="110" cy="190" rx="17" ry="8" fill="#fff6cf" stroke="${a}" stroke-width="3.4" opacity=".92"/>
      <path d="M74 196 C84 206 96 208 110 208 C124 208 136 206 146 196" stroke="${a}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>
      <circle cx="88" cy="180" r="5" fill="${v}" stroke="${a}" stroke-width="3"/><circle cx="132" cy="180" r="5" fill="${v}" stroke="${a}" stroke-width="3"/>
      <circle cx="86.6" cy="178.4" r="1.5" fill="#fff" opacity=".8"/><circle cx="130.6" cy="178.4" r="1.5" fill="#fff" opacity=".8"/>
      <path d="M96 232 C102 237 118 237 124 232" stroke="${a}" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".55"/>
    `:m==="fox"?X+=`
      <path d="M94 196 L102 206 L110 198 L118 206 L126 196 L122 190 H98 Z" fill="#fff6e6" stroke="${a}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="84" cy="190" r="5.2" fill="#ffb27a" stroke="${a}" stroke-width="3"/><circle cx="136" cy="190" r="5.2" fill="#ffb27a" stroke="${a}" stroke-width="3"/>
      <circle cx="82.6" cy="188.4" r="1.5" fill="#fff" opacity=".8"/><circle cx="134.6" cy="188.4" r="1.5" fill="#fff" opacity=".8"/>
      <path d="M98 232 Q104 236 110 232 Q116 236 122 232" stroke="${a}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".55"/>
    `:X+=`
      ${W(88,190,8,v,3,a,-12)}${W(133,196,6.6,v,2.8,a,14)}${W(110,226,9.5,v,3,a,-6)}
      ${W(86,226,4.2,"#fff3c4",1.8,a)}${W(134,220,4.6,"#fff3c4",1.8,a)}
      <path d="M124 180 C130 186 132 194 130 200 C126 192 122 188 118 186 Z" fill="#ffe27a" stroke="${a}" stroke-width="2.4" stroke-linejoin="round"/>
    `,X+=`
    <!-- arms -->
    <g transform="rotate(18 62 198)"><ellipse cx="62" cy="198" rx="15.5" ry="25" fill="${Y}" stroke="${a}" stroke-width="5.2"/><path d="M53 184 C51 190 51 198 53 206" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".35"/></g>
    <g transform="rotate(-18 158 198)"><ellipse cx="158" cy="198" rx="15.5" ry="25" fill="${Y}" stroke="${a}" stroke-width="5.2"/><path d="M167 184 C169 190 169 198 167 206" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".25"/></g>
    <circle cx="56" cy="223" r="12" fill="${s.base}" stroke="${a}" stroke-width="4.6"/>
    <circle cx="164" cy="223" r="12" fill="${s.base}" stroke="${a}" stroke-width="4.6"/>
    <ellipse cx="52.5" cy="219.5" rx="3.4" ry="2.2" fill="#fff" opacity=".45" transform="rotate(-24 52.5 219.5)"/>
    <ellipse cx="160.5" cy="219.5" rx="3.4" ry="2.2" fill="#fff" opacity=".4" transform="rotate(-24 160.5 219.5)"/>
  `;let ze="";m==="frog"&&(ze+=`
      <circle cx="66" cy="50" r="24" fill="${Y}" stroke="${a}" stroke-width="5.4"/>
      <circle cx="154" cy="50" r="24" fill="${Y}" stroke="${a}" stroke-width="5.4"/>
      <circle cx="66" cy="46" r="14.5" fill="#fffdf0" stroke="${a}" stroke-width="4.2"/>
      <circle cx="154" cy="46" r="14.5" fill="#fffdf0" stroke="${a}" stroke-width="4.2"/>
      <circle cx="68.5" cy="47.5" r="7.2" fill="${a}"/><circle cx="156.5" cy="47.5" r="7.2" fill="${a}"/>
      <circle cx="65.4" cy="44.8" r="2.8" fill="#fff"/><circle cx="153.4" cy="44.8" r="2.8" fill="#fff"/>
      <circle cx="71.4" cy="50.4" r="1.4" fill="#fff" opacity=".8"/><circle cx="159.4" cy="50.4" r="1.4" fill="#fff" opacity=".8"/>
      <path d="M46 32 C50 26 56 23 62 22" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".4"/>
      <path d="M134 22 C140 23 146 26 150 32" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".3"/>
    `),m==="fox"&&(ze+=`
      <polygon points="42,94 46,8 96,52" fill="${Y}" stroke="${a}" stroke-width="5.4" stroke-linejoin="round"/>
      <polygon points="55,70 58,30 84,54" fill="#fff1dc" stroke="${a}" stroke-width="3" stroke-linejoin="round" opacity=".95"/>
      <polygon points="178,94 174,8 124,52" fill="${Y}" stroke="${a}" stroke-width="5.4" stroke-linejoin="round"/>
      <polygon points="165,70 162,30 136,54" fill="#fff1dc" stroke="${a}" stroke-width="3" stroke-linejoin="round" opacity=".95"/>
      <path d="M53 42 C56 32 62 24 72 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".35"/>
    `);let we=`
    <ellipse cx="110" cy="108" rx="77" ry="69" fill="${Y}" stroke="${a}" stroke-width="5.6"/>
    <path d="M150 44 C174 56 186 84 182 118 C176 92 164 68 142 54 Z" fill="#0d0726" opacity=".3"/>
    <path d="M50 84 C45 102 47 122 56 138" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".34"/>
    <ellipse cx="110" cy="113" rx="62" ry="56.5" fill="url(#${t}-hood-in)" stroke="${a}" stroke-width="5"/>
  `;m==="sprout"?we+=`
      <path d="M110 42 C109 30 108 22 110 12" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M110 42 C109 30 108 22 110 12" stroke="#4fae72" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <path d="M110 28 C95 30 82 22 78 5 C95 2 108 12 110 26 Z" fill="url(#${t}-flower)" stroke="${a}" stroke-width="4.4" stroke-linejoin="round"/>
      <path d="M110 20 C126 22 140 14 143 0 C126 -3 112 6 110 18 Z" fill="#b8f29a" stroke="${a}" stroke-width="4.4" stroke-linejoin="round" transform="translate(0 6)"/>
      <path d="M89 15 C95 16 102 20 106 25 M126 19 C132 18 136 15 139 11" stroke="#eaffd8" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".8"/>
      <circle cx="66" cy="72" r="3.4" fill="${v}" stroke="${a}" stroke-width="2.2"/><circle cx="154" cy="72" r="3.4" fill="${v}" stroke="${a}" stroke-width="2.2"/>
      <circle cx="65" cy="70.8" r="1" fill="#fff" opacity=".8"/><circle cx="153" cy="70.8" r="1" fill="#fff" opacity=".8"/>
    `:m==="frog"?we+=`
      <ellipse cx="61" cy="112" rx="7.6" ry="10.6" fill="${v}" opacity=".85" transform="rotate(-16 61 112)"/>
      <ellipse cx="159" cy="112" rx="7.6" ry="10.6" fill="${v}" opacity=".85" transform="rotate(16 159 112)"/>
      <path d="M84 54 Q110 42 136 54" stroke="${v}" stroke-width="4.4" fill="none" stroke-linecap="round" opacity=".85"/>
    `:m==="fox"?we+=`
      <path d="M84 56 L92 68 L100 58 L110 70 L120 58 L128 68 L136 56" stroke="#fff6e6" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
      <ellipse cx="57" cy="126" rx="6.4" ry="8.4" fill="#ffb27a" opacity=".85" transform="rotate(-14 57 126)"/>
      <ellipse cx="163" cy="126" rx="6.4" ry="8.4" fill="#ffb27a" opacity=".85" transform="rotate(14 163 126)"/>
    `:we+=`
      <path d="M110 42 V22" stroke="${a}" stroke-width="7" stroke-linecap="round"/>
      <path d="M110 42 V22" stroke="${M}" stroke-width="3.4" stroke-linecap="round"/>
      ${W(110,14,14,v,4.2)}
      <circle cx="106" cy="10" r="2.2" fill="#fff" opacity=".65"/>
      ${W(56,84,6,v,2.8)}${W(165,86,6,v,2.8)}${W(64,142,4.4,v,2.4,a,12)}
      <path d="M60 64 C66 56 74 52 82 50" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".3"/>
    `;let be=`
    <path d="M110 61 C142 61 165 80 165 112 C165 142 143 164 110 166 C77 164 55 142 55 112 C55 80 78 61 110 61 Z" fill="url(#${t}-skin)" stroke="${a}" stroke-width="5.2" stroke-linejoin="round"/>
    <!-- soft top shade from hair + right cheek shade -->
    <path d="M66 88 C84 72 136 72 154 88 C148 76 132 68 110 68 C88 68 72 76 66 88 Z" fill="${s.shade}" opacity=".4"/>
    <path d="M148 86 C162 102 164 130 148 150 C154 134 154 106 142 90 Z" fill="${s.shade}" opacity=".45"/>
    <ellipse cx="80" cy="100" rx="16" ry="9" fill="#ffffff" opacity=".2" transform="rotate(-14 80 100)"/>
    <!-- blush -->
    <ellipse cx="67" cy="137" rx="12.5" ry="7.4" fill="url(#${t}-blush)"/>
    <ellipse cx="153" cy="137" rx="12.5" ry="7.4" fill="url(#${t}-blush)"/>
    <path d="M62 138 l2.4 -3.4 M67 139.4 l2.4 -3.8 M72 138.4 l2.2 -3.2 M147 138.4 l2.2 -3.2 M152 139.4 l2.4 -3.8 M157 138 l2.4 -3.4" stroke="#ff5f7e" stroke-width="1.7" stroke-linecap="round" opacity=".5"/>
    <!-- freckles -->
    <circle cx="75" cy="131" r="1.4" fill="${s.shade}" opacity=".85"/><circle cx="81.5" cy="133.6" r="1.2" fill="${s.shade}" opacity=".8"/><circle cx="69" cy="129" r="1.1" fill="${s.shade}" opacity=".7"/>
    <circle cx="145" cy="131" r="1.4" fill="${s.shade}" opacity=".85"/><circle cx="138.5" cy="133.6" r="1.2" fill="${s.shade}" opacity=".8"/><circle cx="151" cy="129" r="1.1" fill="${s.shade}" opacity=".7"/>
  `;m==="fox"&&(be+=`<path d="M60 124 C64 128 68 130 74 131 M160 124 C156 128 152 130 146 131" stroke="${a}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/>`);const jo=`
    <path d="M54 112 C50 80 74 54 110 54 C146 54 170 80 166 112 C160 98 152 90 144 88 C140 78 132 76 126 88 C122 76 116 72 110 84 C104 72 96 72 92 86 C84 78 76 82 72 92 C66 92 60 100 54 112 Z" fill="url(#${t}-hair)" stroke="${a}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M78 72 C92 62 128 62 142 72" stroke="${l.light}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".72"/>
    <path d="M88 68 C94 64 102 62 110 62" stroke="#ffffff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>
    <path d="M100 80 C102 84 102 88 100 92 M122 78 C120 82 120 86 122 90" stroke="${l.light}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/>
    <!-- side locks -->
    <path d="M55 104 C46 124 47 146 57 162 C63 148 65 130 66 110 Z" fill="url(#${t}-hair)" stroke="${a}" stroke-width="4.8" stroke-linejoin="round"/>
    <path d="M165 104 C174 124 173 146 163 162 C157 148 155 130 154 110 Z" fill="url(#${t}-hair)" stroke="${a}" stroke-width="4.8" stroke-linejoin="round"/>
    <path d="M55 124 C53 136 55 148 59 155" stroke="${l.light}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M165 124 C167 136 165 148 161 155" stroke="${l.light}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>
  `;be+=jo,be+=`
    <path d="M70 99 Q82 93 94 98 M126 98 Q138 93 150 99" stroke="${l.dark}" stroke-width="4.2" fill="none" stroke-linecap="round" opacity=".9"/>
  `,be+=`
    <g class="avatar-eyes">
      ${Rt(83,120,h,t,1)}
      ${Rt(137,120,h,t,-1)}
    </g>
    <!-- nose -->
    <path d="M110 132.4 Q112 134.8 109.6 135.2" stroke="${s.shade}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>
    <!-- mouth -->
    ${m==="fox"?`<path d="M97 142 Q103 149.6 110 143.4 Q117 149.6 123 142" stroke="${a}" stroke-width="3.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M104.6 146.4 L106.8 151 L109 145.6 Z" fill="#fffaf2" stroke="${a}" stroke-width="1.8" stroke-linejoin="round"/>`:`<path d="M96 142 Q103 149.6 110 143.2 Q117 149.6 124 142" stroke="${a}" stroke-width="3.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
    <path d="M103 150.6 Q110 152.4 117 150.6" stroke="${s.shade}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>
  `;let z="";switch(u){case"strawhat":z+=`<g>
        <ellipse cx="110" cy="62" rx="97" ry="26" fill="url(#${t}-gold)" stroke="${a}" stroke-width="5.8"/>
        <path d="M20 66 Q110 86 200 66" stroke="#c98a2e" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>
        <path d="M34 56 Q110 38 186 56" stroke="#fff6cf" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
        <path d="M64 60 C64 24 82 6 110 6 C138 6 156 24 156 60 Q110 74 64 60 Z" fill="url(#${t}-gold)" stroke="${a}" stroke-width="5.4" stroke-linejoin="round"/>
        <path d="M68 48 Q110 60 152 48 L153 60 Q110 74 67 60 Z" fill="url(#${t}-red)" stroke="${a}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M82 36 C84 24 90 16 98 12 M96 40 C97 28 102 20 108 14 M112 40 C114 29 118 22 124 18" stroke="#b87a1e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
        <path d="M74 30 C82 16 94 10 108 9" stroke="#fff8d0" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".72"/>
        ${p(28,46,5,"#fff3c4")}${p(194,48,4,"#ffffff",.9)}${p(166,22,3.2,"#ffe9a6",.9)}
      </g>`;break;case"spacehelmet":z+=`<g>
        <circle cx="110" cy="106" r="88" fill="url(#${t}-glass)" stroke="${a}" stroke-width="8.6"/>
        <circle cx="110" cy="106" r="83.5" fill="none" stroke="#e2f7ff" stroke-width="3.6" opacity=".9"/>
        <path d="M44 92 C50 64 72 42 100 36" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".82"/>
        <path d="M58 70 C63 60 70 52 78 46" stroke="#ffffff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".6"/>
        <path d="M172 128 C170 140 164 152 154 162" stroke="#ffffff" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".6"/>
        <path d="M168 30 L182 12" stroke="${a}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="184" cy="9" r="7.6" fill="url(#${t}-red)" stroke="${a}" stroke-width="4"/>
        <circle cx="181.6" cy="6.6" r="2.2" fill="#fff" opacity=".75"/>
        <rect x="58" y="180" width="104" height="22" rx="11" fill="url(#${t}-steel)" stroke="${a}" stroke-width="5"/>
        <circle cx="78" cy="191" r="4.2" fill="#ff5f6d" stroke="${a}" stroke-width="2"/><circle cx="92" cy="191" r="4.2" fill="#ffd055" stroke="${a}" stroke-width="2"/><circle cx="106" cy="191" r="4.2" fill="#5ce6c0" stroke="${a}" stroke-width="2"/>
        <path d="M120 191 H150" stroke="#7f93c8" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2 6"/>
        <path d="M68 185 C80 182 96 181 112 181" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".75"/>
        ${p(28,40,5.4,"#bfeaff")}${p(200,64,4.2,"#ffffff",.95)}${p(24,160,3.4,"#e2f7ff",.85)}
      </g>`;break;case"chefhat":z+=`<g>
        <path d="M68 50 C42 46 40 18 70 18 C74 2 104 0 114 16 C130 2 158 10 152 30 C180 28 178 54 152 54 Z" fill="url(#${t}-white)" stroke="${a}" stroke-width="5.2" stroke-linejoin="round"/>
        <path d="M86 26 C90 20 98 18 104 22 M128 24 C134 20 142 24 144 32 M62 34 C66 28 72 26 78 28" stroke="#c9b8a4" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M74 22 C82 12 94 8 104 10" stroke="#ffffff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".9"/>
        <rect x="70" y="48" width="80" height="28" rx="11" fill="url(#${t}-white)" stroke="${a}" stroke-width="5.2"/>
        <path d="M88 56 V68 M103 56 V68 M119 56 V68 M134 56 V68" stroke="#c9b8a4" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M84 54 C98 51 122 51 138 54" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>
        ${p(192,28,5.6,"#ffe9a6")}${p(28,60,4.2,"#ffffff",.95)}
      </g>`;break;case"witchhat":z+=`<g>
        <ellipse cx="110" cy="62" rx="95" ry="24" fill="url(#${t}-violet)" stroke="${a}" stroke-width="5.8"/>
        <path d="M52 58 C70 38 98 12 150 2 C132 20 138 44 168 58 Q110 74 52 58 Z" fill="url(#${t}-violet)" stroke="${a}" stroke-width="5.4" stroke-linejoin="round"/>
        <path d="M54 52 Q110 66 166 52 L168 60 Q110 76 52 60 Z" fill="url(#${t}-gold)" stroke="${a}" stroke-width="4" stroke-linejoin="round"/>
        ${W(110,61,10.5,"#fff0a8",3.2)}
        <path d="M88 46 C96 32 108 18 124 10" stroke="#e2d4ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
        <path d="M138 22 C148 14 160 10 170 6" stroke="${a}" stroke-width="4.6" fill="none" stroke-linecap="round"/>
        <circle cx="170" cy="6" r="4.6" fill="url(#${t}-gold)" stroke="${a}" stroke-width="3"/>
        ${p(24,56,4.2,"#e9d5ff",.9)}${p(194,34,6,"#ffe9a6")}${p(180,52,3.4,"#ffffff",.9)}${p(38,24,3.4,"#e9d5ff",.8)}
      </g>`;break;case"catmask":z+=`<g>
        <path d="M40 84 C44 42 62 22 110 22 C158 22 176 42 180 84" stroke="${a}" stroke-width="17" fill="none" stroke-linecap="round"/>
        <path d="M40 84 C44 42 62 22 110 22 C158 22 176 42 180 84" stroke="#b8a6ff" stroke-width="10.5" fill="none" stroke-linecap="round"/>
        <path d="M52 64 C58 42 72 30 92 26" stroke="#e4dcff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>
        <polygon points="36,66 44,6 92,42" fill="#7fd8f2" stroke="${a}" stroke-width="5.2" stroke-linejoin="round"/>
        <polygon points="48,54 52,24 76,43" fill="#f4b8ff" stroke="${a}" stroke-width="2.6" stroke-linejoin="round" opacity=".9"/>
        <path d="M46 52 L48 20 M48 20 L74 42" stroke="#ffffff" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>
        <polygon points="184,66 176,6 128,42" fill="#7fd8f2" stroke="${a}" stroke-width="5.2" stroke-linejoin="round"/>
        <polygon points="172,54 168,24 144,43" fill="#f4b8ff" stroke="${a}" stroke-width="2.6" stroke-linejoin="round" opacity=".9"/>
        <path d="M174 52 L172 20 M172 20 L146 42" stroke="#ffffff" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>
        <polygon points="110,34 122,48 110,64 98,48" fill="url(#${t}-gold)" stroke="${a}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="110,41 114.4,48 110,56 105.6,48" fill="#fff7d6"/>
        <path d="M64 142 L42 138 M64 149 L42 151 M66 156 L46 162 M156 142 L178 138 M156 149 L178 151 M154 156 L174 162" stroke="${a}" stroke-width="3.8" stroke-linecap="round" opacity=".85"/>
        ${p(198,38,5.4,"#ffe9a6")}${p(22,52,4.2,"#ffffff",.95)}
      </g>`;break;case"angelswings":z+=`<g>
        <ellipse cx="110" cy="16" rx="44" ry="9.6" fill="none" stroke="${a}" stroke-width="15"/>
        <ellipse cx="110" cy="16" rx="44" ry="9.6" fill="none" stroke="#ffd257" stroke-width="7.6"/>
        <path d="M78 14 C90 7 108 5.4 122 8" stroke="#fff8d4" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        ${p(204,32,5.4,"#fff3c9")}${p(16,42,4.4,"#bfeaff")}${p(190,204,4,"#ffe9a6")}${p(28,176,3.4,"#fff",.9)}
      </g>`;break;case"redscarf":z+=`<g>
        <path d="M56 172 C72 157 148 157 164 172 C172 185 156 200 140 190 C124 180 96 180 80 190 C64 200 48 185 56 172 Z" fill="url(#${t}-red)" stroke="${a}" stroke-width="5.2" stroke-linejoin="round"/>
        <path d="M74 170 C92 162 128 162 146 170" stroke="#ffb4b4" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M64 184 C74 178 86 182 94 186 M156 184 C146 178 134 182 126 186" stroke="#8f162e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
        ${W(148,177,9.8,"#ffe27a",3)}
        <circle cx="145" cy="173.6" r="1.6" fill="#fff" opacity=".7"/>
      </g>`;break;case"bamboosword":z+=`<g>
        <path d="M56 100 Q110 88 164 100" stroke="${a}" stroke-width="15" fill="none" stroke-linecap="round"/>
        <path d="M56 100 Q110 88 164 100" stroke="#e13a4a" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M62 96 Q108 86 150 94" stroke="#ff9b9b" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>
        <path d="M156 98 L174 90 M158 100 L170 114" stroke="${a}" stroke-width="6.6" stroke-linecap="round"/>
        <path d="M156 98 L174 90 M158 100 L170 114" stroke="#e13a4a" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M110 95 L115.6 99.4 L110 104 L104.4 99.4 Z" fill="#ffd257" stroke="${a}" stroke-width="2.8" stroke-linejoin="round"/>
        ${p(202,62,5.2,"#ffe9a6")}${p(18,72,4.2,"#ffffff",.95)}
      </g>`;break}return`<svg class="avatar-svg ${r}" width="${o}" height="${Math.round(o*270/220)}" viewBox="0 0 220 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ตัวละครของฉัน">
    ${N}
    ${T}
    ${X}
    ${ze}
    ${we}
    ${be}
    ${z}
  </svg>`}const y="#1a1c3a",B=(e,o,t,r="#fff6c9",i=.95)=>`<path d="M${e} ${o-t} Q${e+t*.18} ${o-t*.18} ${e+t} ${o} Q${e+t*.18} ${o+t*.18} ${e} ${o+t} Q${e-t*.18} ${o+t*.18} ${e-t} ${o} Q${e-t*.18} ${o-t*.18} ${e} ${o-t}Z" fill="${r}" opacity="${i}"/>`,Zr=(e,o,t,r,i=5)=>{const s=[];for(let l=0;l<i*2;l++){const n=l%2===0?t:r,h=Math.PI/i*l-Math.PI/2;s.push(`${(e+Math.cos(h)*n).toFixed(2)},${(o+Math.sin(h)*n).toFixed(2)}`)}return s.join(" ")},Et={coin:`<circle cx="12" cy="12" r="9.4" fill="#ffcf4d" stroke="${y}" stroke-width="2.4"/><circle cx="12" cy="12" r="6.4" fill="#ffe28a"/><path d="M12 7.7 L13.4 10.6 L16.3 12 L13.4 13.4 L12 16.3 L10.6 13.4 L7.7 12 L10.6 10.6Z" fill="#c67a16"/>`,book:`<path d="M2.8 5.6 C6 4 9 4 12 6 C15 4 18 4 21.2 5.6 V18.4 C18 17 15 17 12 19 C9 17 6 17 2.8 18.4Z" fill="#a9dcff" stroke="${y}" stroke-width="2.3" stroke-linejoin="round"/><path d="M12 6 V19" stroke="${y}" stroke-width="2.1"/><path d="M8.2 8.4 C9.2 9 9.6 10 9.6 11 C8.2 11 7.4 10.2 7.4 9.2 C7.4 8.7 7.8 8.4 8.2 8.4Z" fill="#3b9a62" stroke="#1f5e3a" stroke-width="1.2"/><path d="M9.5 10.7 C10.8 10.7 11.8 10 12 9.1 C11 8.5 9.8 9.2 9.5 10.7Z" fill="#6fd07c" stroke="#1f5e3a" stroke-width="1.1"/>`,sprout:`<path d="M12 21 V11.5" stroke="#2d8a58" stroke-width="2.8" stroke-linecap="round"/><path d="M12 13 C6.5 13 3.5 9.5 3 5.5 C7.5 5 11.2 7.5 12 12Z" fill="#6fd07c" stroke="${y}" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 11.5 C17.5 11.5 20.5 8 21 4 C16.5 3.5 12.8 6 12 10.5Z" fill="#9de68f" stroke="${y}" stroke-width="2.2" stroke-linejoin="round"/>`,soundOn:`<path d="M3.5 9.5 H7.5 L12.5 5.5 V18.5 L7.5 14.5 H3.5Z" fill="currentColor" stroke="${y}" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 8.5 C17.5 10 17.5 14 15.5 15.5 M18.2 6 C21.5 9 21.5 15 18.2 18" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,soundOff:`<path d="M3.5 9.5 H7.5 L12.5 5.5 V18.5 L7.5 14.5 H3.5Z" fill="currentColor" stroke="${y}" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 9.5 L20.5 14.5 M20.5 9.5 L15.5 14.5" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>`,help:'<path d="M9 8.8 C9 6.5 10.4 5.2 12.2 5.2 C14.1 5.2 15.4 6.5 15.4 8.2 C15.4 10.8 12 11 12 13.6" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.6" fill="currentColor"/>',close:'<path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',hanger:'<path d="M12 7.5 C12 5.8 13.6 5 14.6 5.8 C15.6 6.6 15.4 8 14.2 8.7 L12 10 L3.5 15.6 C2.4 16.4 3 18 4.5 18 H19.5 C21 18 21.6 16.4 20.5 15.6 L12 10" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',bag:`<path d="M7.5 8.5 H16.5 L18.5 19.5 H5.5Z" fill="currentColor" stroke="${y}" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 8.5 C9 5.8 10.2 4.5 12 4.5 C13.8 4.5 15 5.8 15 8.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>`,drop:`<path d="M12 3 C12 3 5.2 10.8 5.2 15.4 A6.8 6.8 0 0 0 18.8 15.4 C18.8 10.8 12 3 12 3Z" fill="#7fd7ff" stroke="${y}" stroke-width="2.1" stroke-linejoin="round"/><path d="M8.8 14.8 C8.8 16.6 10 17.8 11.6 18" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/>`,basket:`<path d="M4.5 9.5 H19.5 L17.6 19.5 H6.4Z" fill="#ffc46b" stroke="${y}" stroke-width="2.1" stroke-linejoin="round"/><path d="M8.5 9.5 C8.5 5.8 10 4 12 4 C14 4 15.5 5.8 15.5 9.5" stroke="${y}" stroke-width="2.1" fill="none" stroke-linecap="round"/><path d="M8 12.5 L9 17.5 M12 12.5 V17.5 M16 12.5 L15 17.5" stroke="#b9792e" stroke-width="1.8" stroke-linecap="round"/>`,check:'<path d="M5 12.5 L10 17.5 L19.5 6.5" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',lock:`<rect x="5.5" y="10.5" width="13" height="10" rx="3" fill="currentColor" stroke="${y}" stroke-width="1.8"/><path d="M8.2 10.5 V8 C8.2 5.2 10 3.5 12 3.5 C14 3.5 15.8 5.2 15.8 8 V10.5" stroke="${y}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="12" cy="15" r="1.7" fill="${y}"/><path d="M12 15 V18" stroke="${y}" stroke-width="2" stroke-linecap="round"/>`,clock:'<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M12 7.2 V12 L15.6 14" stroke="currentColor" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',star:`<polygon points="${Zr(12,12,9.4,4.5)}" fill="currentColor" stroke="${y}" stroke-width="1.7" stroke-linejoin="round"/>`,sparkle:'<path d="M12 2.8 Q13 10.5 21.2 12 Q13 13.5 12 21.2 Q11 13.5 2.8 12 Q11 10.5 12 2.8Z" fill="currentColor"/>',cart:`<path d="M3 5 H6 L8.5 15 H18.5 L21 8 H7" stroke="${y}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="19" r="2" fill="currentColor" stroke="${y}" stroke-width="1.5"/><circle cx="17" cy="19" r="2" fill="currentColor" stroke="${y}" stroke-width="1.5"/>`,capsule:`<g transform="rotate(-32 12 12)"><rect x="4" y="8.5" width="16" height="7" rx="3.5" fill="#ff8fa8" stroke="${y}" stroke-width="1.9"/><path d="M12 8.5 H16.5 A3.5 3.5 0 0 1 16.5 15.5 H12Z" fill="#fff3da" stroke="${y}" stroke-width="1.9"/><path d="M8 10.4 H11" stroke="#ffd0dc" stroke-width="1.6" stroke-linecap="round"/></g>`,mixer:`<path d="M5 10 C5 16 8 18.5 12 18.5 C16 18.5 19 16 19 10Z" fill="#b39bff" stroke="${y}" stroke-width="2.1" stroke-linejoin="round"/><rect x="3.5" y="7.5" width="17" height="4" rx="2" fill="#ffd76a" stroke="${y}" stroke-width="2"/><circle cx="10" cy="13.5" r="1.5" fill="#fff"/><circle cx="14.5" cy="12" r="1.1" fill="#fff"/>`,note:`<path d="M9.5 17.5 V6.5 L18 4.5 V15.5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="7" cy="17.8" rx="3" ry="2.3" fill="currentColor" stroke="${y}" stroke-width="1.5"/><ellipse cx="15.5" cy="15.8" rx="3" ry="2.3" fill="currentColor" stroke="${y}" stroke-width="1.5"/>`,refresh:'<path d="M19 8 C17.5 5 14.5 3.5 11.5 4 C7.5 4.6 4.5 8 4.3 12 M5 16 C6.5 19 9.5 20.5 12.5 20 C16.5 19.4 19.5 16 19.7 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M19.5 3.5 V8 H15 M4.5 20.5 V16 H9" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',arrowRight:'<path d="M4 12 H19 M13.5 6.5 L19.5 12 L13.5 17.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',arrowLeft:'<path d="M20 12 H5 M10.5 6.5 L4.5 12 L10.5 17.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',info:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="7.6" r="1.5" fill="currentColor"/><path d="M12 11 V16.8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',heart:`<path d="M12 20 C4.5 15 3 10.8 3 8.2 C3 5.4 5.2 3.6 7.6 3.6 C9.5 3.6 11 4.8 12 6.4 C13 4.8 14.5 3.6 16.4 3.6 C18.8 3.6 21 5.4 21 8.2 C21 10.8 19.5 15 12 20Z" fill="currentColor" stroke="${y}" stroke-width="1.7" stroke-linejoin="round"/>`,trash:'<path d="M5.5 7 H18.5 M9 7 V4.5 H15 V7 M7 7 L8 19.5 H16 L17 7" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'};function d(e,o=22,t=""){const r=Et[e]??Et.sparkle;return`<svg class="ui-icon ${t}" width="${o}" height="${o}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${r}</svg>`}function ae(e,o,t,r,i,s){return`<g transform="rotate(${r} ${e} ${o})">
    <circle cx="${e}" cy="${o}" r="${t}" fill="${i}" stroke="${y}" stroke-width="3"/>
    <path d="M${e-t} ${o} A${t} ${t} 0 0 0 ${e+t} ${o} Z" fill="${s}" stroke="${y}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="${e-t*.34}" cy="${o-t*.4}" r="${t*.2}" fill="#ffffff" opacity=".8"/>
  </g>`}function Gt(e=200,o="cap"){const t=[ae(78,74,16,-22,"#ff8fa8","#fff0cf"),ae(115,58,15,24,"#6be0c2","#fff7d6"),ae(130,90,16,12,"#ffd76a","#ff9a3d"),ae(93,106,16,38,"#b39bff","#eadfff"),ae(62,100,13,-34,"#ffa25c","#ffe6bf"),ae(104,82,13,5,"#ff7a9e","#ffe27a"),ae(146,68,11,30,"#6bb8f5","#e6f6ff")].join("");return`<svg class="sprite capsule-machine" width="${e}" height="${Math.round(e*1.15)}" viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="${o}-globe"><circle cx="100" cy="78" r="59"/></clipPath>
      <radialGradient id="${o}-glass" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".45" stop-color="#d6f3ff" stop-opacity=".5"/><stop offset="1" stop-color="#8fd5f5" stop-opacity=".35"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="219" rx="72" ry="8.5" fill="#0b0c26" opacity=".45"/>
    ${B(24,58,7,"#ffe9a6")}${B(182,92,6,"#ffffff")}${B(166,26,4.4,"#bfeaff")}${B(36,22,4,"#ffd0e0")}
    <rect x="40" y="207" width="120" height="14" rx="7" fill="#5b3fa8" stroke="${y}" stroke-width="4"/>
    <rect x="42" y="142" width="116" height="72" rx="22" fill="#ff7a9e" stroke="${y}" stroke-width="4.5"/>
    <path d="M54 152 H64 V200 H54 C50 188 50 164 54 152Z" fill="#ffa6c0" opacity=".8"/>
    <circle cx="64" cy="160" r="3" fill="#ffd6e1"/><circle cx="64" cy="192" r="3" fill="#ffd6e1"/>
    <rect x="76" y="156" width="68" height="44" rx="12" fill="#fff3da" stroke="${y}" stroke-width="3.4"/>
    <rect x="84" y="165" width="15" height="25" rx="5" fill="#3a2a5e" stroke="${y}" stroke-width="2.6"/>
    <circle cx="91.5" cy="171" r="4.2" fill="#ffd24d" stroke="${y}" stroke-width="2"/>
    <path d="M91.5 173.5 V183" stroke="#ffd24d" stroke-width="3" stroke-linecap="round"/>
    <circle cx="122" cy="178" r="12" fill="#ffd24d" stroke="${y}" stroke-width="3.4"/>
    <circle cx="122" cy="178" r="5.4" fill="#ff8f3d" stroke="${y}" stroke-width="2.2"/>
    <path d="M122 166.5 V170" stroke="${y}" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="74" y="188" width="52" height="18" rx="9" fill="#3a2a5e" stroke="${y}" stroke-width="3.4"/>
    <circle cx="100" cy="197" r="8.4" fill="#ffd76a" stroke="${y}" stroke-width="2.8"/>
    <path d="M92 197 A8 8 0 0 0 108 197 Z" fill="#ff9a3d" stroke="${y}" stroke-width="2.8"/>
    <circle cx="97" cy="193.5" r="1.8" fill="#ffffff" opacity=".8"/>
    <rect x="52" y="132" width="96" height="18" rx="9" fill="#ffd76a" stroke="${y}" stroke-width="4"/>
    <circle cx="66" cy="141" r="2.6" fill="#c98a2e"/><circle cx="100" cy="141" r="2.6" fill="#c98a2e"/><circle cx="134" cy="141" r="2.6" fill="#c98a2e"/>
    <circle cx="100" cy="78" r="62" fill="#c9ecff" fill-opacity=".55"/>
    <g clip-path="url(#${o}-globe)">${t}</g>
    <circle cx="100" cy="78" r="61" fill="url(#${o}-glass)"/>
    <circle cx="100" cy="78" r="61" fill="none" stroke="${y}" stroke-width="4.5"/>
    <path d="M56 66 C60 44 78 26 102 24" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M142 108 C138 118 132 126 124 132" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>
  </svg>`}function Sr(e=220,o="mix"){return`<svg class="sprite mixer-machine" width="${e}" height="${Math.round(e*.86)}" viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="${o}-bowl"><path d="M48 96 C48 134 76 152 110 152 C144 152 172 134 172 96 Z"/></clipPath>
      <linearGradient id="${o}-liquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7b4ff"/><stop offset="1" stop-color="#6d51e8"/></linearGradient>
    </defs>
    <ellipse cx="110" cy="178" rx="74" ry="8" fill="#0b0c26" opacity=".42"/>
    ${B(22,64,6.5,"#ffe9a6")}${B(198,86,5,"#bfeaff")}${B(182,22,4,"#ffffff")}
    <g opacity=".9">
      <circle cx="60" cy="48" r="9" fill="#e8dcff"/><circle cx="72" cy="38" r="12" fill="#f3edff"/><circle cx="86" cy="48" r="8" fill="#e8dcff"/>
      <circle cx="146" cy="18" r="6" fill="#d9ffef"/><circle cx="156" cy="10" r="8" fill="#ecfff8"/>
    </g>
    <path d="M130 82 V54 C130 44 138 38 150 38 H164" stroke="${y}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M130 82 V54 C130 44 138 38 150 38 H164" stroke="#f0a35c" stroke-width="8.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M131 70 H131" stroke="#ffd6a6" stroke-width="3" stroke-linecap="round"/>
    <circle cx="180" cy="38" r="15" fill="#fff3da" stroke="${y}" stroke-width="3.8"/>
    <path d="M180 38 L188 30" stroke="#e14b4b" stroke-width="3" stroke-linecap="round"/>
    <circle cx="180" cy="38" r="3" fill="${y}"/>
    <path d="M88 82 V58 C88 50 82 46 72 46" stroke="${y}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M88 82 V58 C88 50 82 46 72 46" stroke="#7b6be0" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="44" y="138" width="132" height="34" rx="17" fill="#6d5bd0" stroke="${y}" stroke-width="4.4"/>
    <path d="M58 146 H132" stroke="#9a8bea" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <circle cx="58" cy="173" r="9" fill="#3a2a7a" stroke="${y}" stroke-width="3.6"/>
    <circle cx="162" cy="173" r="9" fill="#3a2a7a" stroke="${y}" stroke-width="3.6"/>
    <circle cx="152" cy="155" r="7.5" fill="#ffd76a" stroke="${y}" stroke-width="3"/>
    <path d="M152 155 L156 151.5" stroke="${y}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="74" cy="155" r="4" fill="#6be0c2" stroke="${y}" stroke-width="2"/>
    <circle cx="88" cy="155" r="4" fill="#ff8fa8" stroke="${y}" stroke-width="2"/>
    <circle cx="102" cy="155" r="4" fill="#ffd76a" stroke="${y}" stroke-width="2"/>
    <g clip-path="url(#${o}-bowl)">
      <rect x="40" y="90" width="140" height="70" fill="#e3d9ff"/>
      <path d="M42 108 C58 100 72 116 90 110 C108 104 122 116 140 110 C154 106 166 110 178 106 V160 H42Z" fill="url(#${o}-liquid)"/>
      <path d="M52 122 C64 116 74 126 88 122 C102 118 112 128 126 122 C140 117 150 125 168 120" stroke="#e3d9ff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".65"/>
      <circle cx="84" cy="136" r="6.5" fill="#d9ccff" opacity=".85"/><circle cx="92" cy="126" r="3.6" fill="#ffffff" opacity=".8"/>
      <circle cx="128" cy="134" r="8" fill="#a48bf0" opacity=".8"/><circle cx="136" cy="124" r="4" fill="#ffffff" opacity=".75"/>
      <circle cx="110" cy="142" r="4" fill="#6be0c2" opacity=".85"/>
      <path d="M68 142 C64 132 70 124 78 126 C80 134 76 141 68 142Z" fill="#8be08b" stroke="#2d7a4a" stroke-width="2"/>
      ${B(114,124,6,"#fff3b8")}
    </g>
    <path d="M48 96 C48 134 76 152 110 152 C144 152 172 134 172 96 Z" fill="none" stroke="${y}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M60 104 C62 122 72 134 86 142" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
    <circle cx="48" cy="116" r="15" fill="#ffd76a" stroke="${y}" stroke-width="3.8"/>
    <circle cx="48" cy="116" r="6.4" fill="#c98a2e" stroke="${y}" stroke-width="2.4"/>
    <rect x="38" y="80" width="144" height="20" rx="10" fill="#ffcf5c" stroke="${y}" stroke-width="4.5"/>
    <path d="M56 86 H164" stroke="#fff0b8" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
    <circle cx="54" cy="90" r="2.4" fill="#b9792e"/><circle cx="96" cy="90" r="2.4" fill="#b9792e"/><circle cx="138" cy="90" r="2.4" fill="#b9792e"/><circle cx="166" cy="90" r="2.4" fill="#b9792e"/>
  </svg>`}const Tr={capsule:`
    <ellipse cx="32" cy="56" rx="19" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <rect x="13" y="46" width="38" height="9" rx="4.5" fill="#5b3fa8" stroke="${y}" stroke-width="2.8"/>
    <rect x="16" y="32" width="32" height="18" rx="7" fill="#ff7a9e" stroke="${y}" stroke-width="2.8"/>
    <rect x="21" y="36" width="10" height="10" rx="3" fill="#fff3da" stroke="${y}" stroke-width="2"/>
    <circle cx="40" cy="41" r="4.4" fill="#ffd24d" stroke="${y}" stroke-width="2"/>
    <rect x="20" y="28" width="24" height="6" rx="3" fill="#ffd76a" stroke="${y}" stroke-width="2.4"/>
    <circle cx="32" cy="20" r="16" fill="#c9ecff" stroke="${y}" stroke-width="2.8"/>
    <circle cx="26" cy="22" r="5.6" fill="#ff8fa8" stroke="${y}" stroke-width="1.8"/><path d="M20.4 22 A5.6 5.6 0 0 0 31.6 22Z" fill="#fff0cf" stroke="${y}" stroke-width="1.8"/>
    <circle cx="38" cy="18" r="5.2" fill="#6be0c2" stroke="${y}" stroke-width="1.8"/><path d="M32.8 18 A5.2 5.2 0 0 0 43.2 18Z" fill="#fff7d6" stroke="${y}" stroke-width="1.8"/>
    <circle cx="33" cy="27" r="4.6" fill="#ffd76a" stroke="${y}" stroke-width="1.8"/>
    <path d="M22 13 C24 9 28 6.5 32 6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
  `,mixer:`
    <ellipse cx="32" cy="56" rx="18" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <path d="M14 36 V27 C14 23 18 21 22 21" stroke="${y}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 36 V27 C14 23 18 21 22 21" stroke="#7b6be0" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M44 35 C44 48 39 56 32 56 C25 56 20 48 20 35Z" fill="#b39bff" stroke="${y}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M23 42 C26 46 30 48 33 48 C37 48 40 45 42 40 C39 44 36 45 32 45 C28 45 25 44 23 42Z" fill="#7a5cf0"/>
    <circle cx="27" cy="40" r="2.4" fill="#fff" opacity=".8"/><circle cx="36" cy="38" r="3" fill="#d9ccff" opacity=".8"/>
    <rect x="16" y="30" width="32" height="8" rx="4" fill="#ffcf5c" stroke="${y}" stroke-width="2.8"/>
    <circle cx="23" cy="34" r="1.3" fill="#b9792e"/><circle cx="32" cy="34" r="1.3" fill="#b9792e"/><circle cx="41" cy="34" r="1.3" fill="#b9792e"/>
    ${B(12,14,4,"#ffe9a6")}${B(52,20,3.2,"#bfeaff")}${B(44,10,2.4,"#ffffff")}
  `,merchant:`
    <ellipse cx="32" cy="56" rx="22" ry="3.8" fill="#0b0c26" opacity=".3"/>
    <path d="M14 26 H26 L30 42 H48 L51 29 H26" fill="none"/>
    <path d="M12 23 H50 V28 H12Z" fill="#fff3da" stroke="${y}" stroke-width="2.6"/>
    <path d="M13 23 L16 15 H30 L28 23Z" fill="#ff7a9e" stroke="${y}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M28 23 L30 15 H40 L40 23Z" fill="#fff3da" stroke="${y}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M40 23 L40 15 H48 L51 23Z" fill="#ffb454" stroke="${y}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M14 28 H50 L47 43 H17Z" fill="#ffd76a" stroke="${y}" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="23" cy="36" r="4" fill="#ff8f3d" stroke="${y}" stroke-width="2"/><circle cx="36" cy="36" r="4" fill="#6be0c2" stroke="${y}" stroke-width="2"/>
    <circle cx="22" cy="49" r="5.4" fill="#5b3fa8" stroke="${y}" stroke-width="2.8"/><circle cx="22" cy="49" r="1.8" fill="#ffd76a"/>
    <circle cx="43" cy="49" r="5.4" fill="#5b3fa8" stroke="${y}" stroke-width="2.8"/><circle cx="43" cy="49" r="1.8" fill="#ffd76a"/>
    <path d="M50 28 V34" stroke="${y}" stroke-width="2.4"/><circle cx="50" cy="37" r="3.6" fill="#ffe27a" stroke="${y}" stroke-width="2"/>
    ${B(10,38,3.4,"#ffe9a6")}
  `,sell:`
    <ellipse cx="32" cy="56" rx="18" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <circle cx="46" cy="46" r="7" fill="#ffd24d" stroke="${y}" stroke-width="2.6"/><circle cx="46" cy="46" r="3" fill="#ffe28a"/>
    <path d="M18 26 C18 19 24 15 32 15 C40 15 46 19 46 26 L48 49 C48 53 42 56 32 56 C22 56 16 53 16 49Z" fill="#ffcf5c" stroke="${y}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M21 24 C24 21 28 20 32 20" stroke="#fff0b8" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M20 26 C25 29 26 32 24 36 M44 26 C39 29 38 32 40 36" stroke="#b9792e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M32 28 C36 32 38 36 38 40 C38 44 35 47 32 47 C29 47 26 44 26 40 C26 36 28 32 32 28Z" fill="#fff7d6" stroke="${y}" stroke-width="2.2"/>
    <path d="M32 33 V43 M29 36 H35" stroke="#c98a2e" stroke-width="2.2" stroke-linecap="round"/>
    ${B(12,18,4,"#ffe9a6")}${B(52,26,3,"#ffffff")}
  `,book:`
    <ellipse cx="32" cy="56" rx="20" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <path d="M10 20 C16 17 22 17 32 22 C42 17 48 17 54 20 V48 C48 45 42 45 32 50 C22 45 16 45 10 48Z" fill="#a9dcff" stroke="${y}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M13 20 V46 M51 20 V46" stroke="#5a9fd6" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M32 22 V50" stroke="${y}" stroke-width="2.6"/>
    <path d="M32 36 V26" stroke="#2d8a58" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M32 30 C27 30 23 27 22 23 C27 22 31 25 32 29Z" fill="#6fd07c" stroke="${y}" stroke-width="2"/>
    <path d="M32 28 C37 28 41 25 42 21 C37 20 33 23 32 27Z" fill="#9de68f" stroke="${y}" stroke-width="2"/>
    <path d="M38 36 H47 M38 41 H45 M17 36 H26 M17 41 H24" stroke="#5a9fd6" stroke-width="2.2" stroke-linecap="round"/>
    ${B(48,12,4.4,"#ffe27a")}${B(14,12,3.2,"#ffffff")}
  `,music:`
    <path d="M24 46 V18 L46 12 V40" stroke="${y}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 46 V18 L46 12 V40" stroke="#ffd76a" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="19" cy="46" rx="8" ry="6" fill="#ff7a9e" stroke="${y}" stroke-width="2.8"/><ellipse cx="41" cy="40" rx="8" ry="6" fill="#ff7a9e" stroke="${y}" stroke-width="2.8"/>
    ${B(14,16,4.4,"#ffe9a6")}${B(52,28,3.4,"#bfeaff")}${B(14,32,2.6,"#ffffff")}
  `,bag:`
    <ellipse cx="32" cy="56" rx="18" ry="3.4" fill="#0b0c26" opacity=".28"/>
    <path d="M20 20 C20 12 24 8 32 8 C40 8 44 12 44 20" stroke="${y}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M16 24 C16 18 22 16 32 16 C42 16 48 18 48 24 L52 48 C52 53 42 57 32 57 C22 57 12 53 12 48Z" fill="#8f8cf5" stroke="${y}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M20 24 C24 22 28 21 32 21" stroke="#c6c4ff" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M22 32 H42 V44 C42 48 38 50 32 50 C26 50 22 48 22 44Z" fill="#e6e3ff" stroke="${y}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="32" cy="40" r="4" fill="#ffd76a" stroke="${y}" stroke-width="2"/>
  `};function K(e,o=54){const t=Tr[e]??"";return`<svg class="dock-icon" width="${o}" height="${o}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${t}</svg>`}const j="#1a1c3a";function Qe(e){let o=e|0;return()=>{o=o+1831565813|0;let t=Math.imul(o^o>>>15,1|o);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function xe(e,o,t,r,i=1){const s=t*.4;return`<g opacity="${i}">
    <rect x="${e-t*.035}" y="${o-t*.14}" width="${t*.07}" height="${t*.18}" fill="${r}"/>
    <polygon points="${e},${o-t} ${e+s*.48},${o-t*.62} ${e+s*.26},${o-t*.62} ${e+s*.7},${o-t*.3} ${e+s*.38},${o-t*.3} ${e+s},${o} ${e-s},${o} ${e-s*.38},${o-t*.3} ${e-s*.7},${o-t*.3} ${e-s*.26},${o-t*.62} ${e-s*.48},${o-t*.62}" fill="${r}"/>
  </g>`}function le(e,o,t,r,i){return`<path d="M${e} ${o-t} Q${e+t*.18} ${o-t*.18} ${e+t} ${o} Q${e+t*.18} ${o+t*.18} ${e} ${o+t} Q${e-t*.18} ${o+t*.18} ${e-t} ${o} Q${e-t*.18} ${o-t*.18} ${e} ${o-t}Z" fill="${r}" opacity="${i}"/>`}function ne(e,o,t,r=1){return`<g transform="translate(${e} ${o}) scale(${r})">
    <path d="M0 0 C-2 -8 -1 -14 1 -19" stroke="#3a8a66" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="-5" cy="-4" rx="5" ry="2.6" fill="#3f9a70" transform="rotate(-28 -5 -4)"/>
    ${[0,72,144,216,288].map(i=>`<ellipse cx="0" cy="-5.6" rx="3" ry="4.8" fill="${t}" transform="rotate(${i} 0 -20)"/>`).join("")}
    <circle cx="0" cy="-20" r="3" fill="#ffe27a"/>
  </g>`}function Ar(e,o,t=1,r="#1d4a4a"){return`<path d="M${e} ${o} C${e-4*t} ${o-12*t} ${e-9*t} ${o-16*t} ${e-12*t} ${o-22*t} C${e-5*t} ${o-18*t} ${e-2*t} ${o-10*t} ${e} ${o} C${e+1*t} ${o-12*t} ${e+4*t} ${o-20*t} ${e+8*t} ${o-26*t} C${e+5*t} ${o-14*t} ${e+3*t} ${o-6*t} ${e} ${o} C${e+5*t} ${o-10*t} ${e+10*t} ${o-12*t} ${e+15*t} ${o-14*t} C${e+9*t} ${o-8*t} ${e+4*t} ${o-3*t} ${e} ${o}Z" fill="${r}" opacity=".9"/>`}function Hr(){return[[355,640],[470,590],[640,690],[905,620],[1015,700],[1120,590],[300,760],[840,720],[730,650],[1240,740]].map(([o,t],r)=>`<g class="ff-dot" style="animation-delay:${(-r*.7).toFixed(1)}s"><circle cx="${o}" cy="${t}" r="8" fill="#ffe27a" opacity=".16"/><circle cx="${o}" cy="${t}" r="2.6" fill="#fff3b0"/></g>`).join("")}const qr=`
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
    ${Array.from({length:130},(e,o)=>{const t=Qe(1337+o*17),r=Math.round(t()*1440),i=Math.round(t()*520),s=+(.7+t()*1.7).toFixed(2),l=["#ffffff","#fff3c9","#cfe8ff","#ffe3c2"],n=l[Math.floor(t()*l.length)],h=+(.35+t()*.6).toFixed(2),$=o%5===0?` class="tw" style="animation-delay:${(-t()*5).toFixed(1)}s"`:"";return`<circle cx="${r}" cy="${i}" r="${s}" fill="${n}" opacity="${h}"${$}/>`}).join("")}
    ${le(180,96,8,"#fff3c9",.9)}${le(420,168,6,"#cfe8ff",.8)}${le(760,84,9,"#fff3c9",.85)}${le(980,210,5,"#ffffff",.8)}${le(1320,72,7,"#ffe3c2",.9)}${le(590,260,4,"#ffffff",.7)}${le(130,300,5,"#cfe8ff",.7)}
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
    ${Array.from({length:26},(e,o)=>{const t=Qe(555+o*31),r=Math.round(o*58+t()*26-10),i=o<4||o>21,s=i?88+t()*46:44+t()*34,l=i?610+t()*14:566+t()*16;return xe(r,l,s,o%2?"#182354":"#1c2a5c",.95)}).join("")}
  </g>

  <!-- big framing pines left / right -->
  ${xe(42,720,250,"#0c1740")}
  ${xe(112,700,190,"#0f1d4a",.95)}
  ${xe(1408,730,270,"#0b153c")}
  ${xe(1332,696,190,"#0f1d4a",.95)}

  <!-- ground / clearing -->
  <path d="M0 606 C210 566 430 598 710 582 C985 566 1210 596 1440 604 L1440 900 L0 900 Z" fill="url(#groundGrad)"/>
  <path d="M0 606 C210 566 430 598 710 582 C985 566 1210 596 1440 604" stroke="#2a5560" stroke-width="5" fill="none" opacity=".55"/>
  <!-- soft glow patches on meadow -->
  <ellipse cx="720" cy="760" rx="520" ry="160" fill="url(#soilGlow)"/>
  <path d="M470 900 C560 800 640 742 730 704 C790 680 840 664 900 664 C850 690 800 716 760 756 C690 820 660 868 640 900 Z" fill="#234455" opacity=".55"/>
  <path d="M520 900 C600 812 680 764 760 730" stroke="#3a6a6e" stroke-width="3" stroke-dasharray="3 16" fill="none" opacity=".5" stroke-linecap="round"/>

  <!-- little meadow grass and flowers -->
  ${Array.from({length:26},(e,o)=>{const t=Qe(900+o*13),r=Math.round(t()*1440),i=Math.round(640+t()*240);return Ar(r,i,.7+t()*.5,o%3===0?"#215453":"#1a4648")}).join("")}
  ${ne(338,838,"#ff9ec2",1)}${ne(386,862,"#ffe27a",.85)}${ne(584,842,"#bfe6ff",.95)}${ne(1046,850,"#ffb38a",1)}${ne(1122,828,"#c8b6ff",.9)}${ne(1254,846,"#ffe27a",.9)}${ne(230,800,"#ffd0dc",.8)}

  <!-- mushrooms near left -->
  <g transform="translate(300 780)">
    <ellipse cx="0" cy="24" rx="34" ry="7" fill="#091524" opacity=".5"/>
    <rect x="-8" y="2" width="15" height="22" rx="6" fill="#f6ead8" stroke="${j}" stroke-width="2.6"/>
    <path d="M-26 6 C-26 -12 -14 -22 0 -22 C14 -22 26 -12 26 6 C18 12 8 13 0 13 C-8 13 -18 12 -26 6Z" fill="#ff8fa8" stroke="${j}" stroke-width="2.8"/>
    <ellipse cx="-9" cy="-8" rx="5" ry="3.4" fill="#fff3e6"/><ellipse cx="9" cy="-4" rx="4" ry="3" fill="#fff3e6"/>
    <g transform="translate(42 16) scale(.72)">
      <rect x="-8" y="2" width="15" height="22" rx="6" fill="#f6ead8" stroke="${j}" stroke-width="2.6"/>
      <path d="M-26 6 C-26 -12 -14 -22 0 -22 C14 -22 26 -12 26 6 C18 12 8 13 0 13 C-8 13 -18 12 -26 6Z" fill="#8f8cff" stroke="${j}" stroke-width="2.8"/>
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
    <path d="M118 10 L4 170 Q118 188 236 170 Z" fill="#ef8c6b" stroke="${j}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M118 10 L36 176 Q70 180 104 178 Z" fill="#ffb18b" opacity=".7"/>
    <path d="M118 10 L210 172 Q170 180 132 178 Z" fill="#c96750" opacity=".55"/>
    <!-- inner glowing opening -->
    <path d="M118 38 L82 174 Q118 180 154 174 Z" fill="url(#tentInside)"/>
    <path d="M118 38 L82 174 Q100 177 118 177 Z" fill="#ffe9b0" opacity=".6"/>
    <!-- flaps tied back -->
    <path d="M118 34 C96 76 82 128 70 174 L86 176 C94 128 104 76 118 34Z" fill="#ffd6a3" stroke="${j}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M118 34 C140 76 154 128 166 174 L150 176 C142 128 132 76 118 34Z" fill="#ffc485" stroke="${j}" stroke-width="3" stroke-linejoin="round"/>
    <!-- lantern inside -->
    <path d="M118 60 V84" stroke="${j}" stroke-width="2.4"/>
    <rect x="108" y="84" width="20" height="26" rx="7" fill="#ffe27a" stroke="${j}" stroke-width="2.8"/>
    <path d="M108 92 H128 M108 102 H128" stroke="#c98a2e" stroke-width="2"/>
    <circle cx="118" cy="98" r="22" fill="#ffe27a" opacity=".2"/>
    <!-- pole + pennant -->
    <path d="M118 10 V-30" stroke="${j}" stroke-width="4" stroke-linecap="round"/>
    <path d="M118 -30 L154 -20 L118 -10 Z" fill="#5ce6c0" stroke="${j}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="118" cy="10" r="5" fill="#ffd76a" stroke="${j}" stroke-width="2.6"/>
    <!-- string lights -->
    <path d="M8 158 Q64 122 118 120 Q174 122 232 158" stroke="${j}" stroke-width="2" fill="none" opacity=".7"/>
    ${[22,48,76,104,132,160,188,216].map((e,o)=>{const t=(e-8)/224,r=158-76*t*(1-t)+20,i=["#ffd76a","#ff8fa8","#6be0c2","#bfe6ff"][o%4];return`<g><circle cx="${e+4}" cy="${r}" r="9" fill="${i}" opacity=".22"/><circle cx="${e+4}" cy="${r}" r="4.2" fill="${i}" stroke="${j}" stroke-width="1.8"/></g>`}).join("")}
    <!-- little mat & crate -->
    <ellipse cx="118" cy="180" rx="66" ry="9" fill="#2b5860" opacity=".8"/>
    <rect x="212" y="146" width="46" height="32" rx="6" fill="#b9824f" stroke="${j}" stroke-width="3"/>
    <path d="M212 156 H258 M212 166 H258" stroke="#8a5a35" stroke-width="2.4"/>
    <circle cx="128" cy="145" r="15" fill="#ffb347" stroke="${j}" stroke-width="3"/><ellipse cx="140" cy="150" rx="17" ry="12" fill="#ff8f3d" stroke="${j}" stroke-width="3"/>
  </g>

  <!-- ======================= CAMPFIRE (center bottom) ======================= -->
  <g transform="translate(742 772)">
    <ellipse cx="0" cy="6" rx="140" ry="54" fill="url(#warmGlow)"/>
    <ellipse cx="0" cy="38" rx="76" ry="16" fill="#06101e" opacity=".6"/>
    <!-- stones -->
    ${[[-55,30,13],[-34,42,12],[-8,46,13],[20,45,12],[46,36,13],[62,24,10],[-68,16,10]].map(([e,o,t])=>`<ellipse cx="${e}" cy="${o}" rx="${t}" ry="${t*.72}" fill="#56637d" stroke="${j}" stroke-width="2.8"/><ellipse cx="${e-t*.25}" cy="${o-t*.22}" rx="${t*.42}" ry="${t*.22}" fill="#7c8ba5" opacity=".7"/>`).join("")}
    <!-- logs -->
    <g stroke="${j}" stroke-width="3.4" stroke-linecap="round">
      <path d="M-42 26 L34 44" stroke="${j}" stroke-width="19"/><path d="M-42 26 L34 44" stroke="#8a5a3c" stroke-width="12"/>
      <path d="M42 26 L-34 44" stroke="${j}" stroke-width="19"/><path d="M42 26 L-34 44" stroke="#6f4630" stroke-width="12"/>
      <path d="M-14 40 L16 18" stroke="${j}" stroke-width="17"/><path d="M-14 40 L16 18" stroke="#9a6842" stroke-width="10"/>
    </g>
    <!-- flames -->
    <g class="campfire-flame">
      <path d="M0 -48 C14 -30 28 -22 22 2 C18 18 8 24 0 24 C-10 24 -22 16 -24 -2 C-26 -18 -12 -26 0 -48Z" fill="#ff8f3d" stroke="${j}" stroke-width="3.4" stroke-linejoin="round"/>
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
    <path d="M26 96 V24 M210 96 V24" stroke="${j}" stroke-width="8" stroke-linecap="round"/>
    <path d="M26 96 V24 M210 96 V24" stroke="#b9824f" stroke-width="4" stroke-linecap="round"/>
    <!-- canopy stripes -->
    <path d="M8 30 Q118 -8 228 30 L212 56 Q118 22 24 56 Z" fill="#fff3da" stroke="${j}" stroke-width="3.8" stroke-linejoin="round"/>
    ${[0,1,2,3,4,5].map(e=>`<path d="M${22+e*35} ${28-e*4} L${2+e*38} ${30-e*4} L${20+e*38} ${56-e*4} L${38+e*33} ${52-e*4} Z" fill="${e%2===0?"#ff8fa8":"#ffd76a"}" opacity=".95"/>`).join("")}
    <path d="M8 30 Q118 -8 228 30" stroke="${j}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- scalloped edge -->
    ${Array.from({length:6},(e,o)=>`<circle cx="${30+o*35}" cy="${54-(o===0||o===5?8:o===1||o===4?4:0)}" r="10" fill="${o%2===0?"#ff8fa8":"#ffd76a"}" stroke="${j}" stroke-width="3"/>`).join("")}
    <!-- cart body -->
    <rect x="22" y="92" width="192" height="54" rx="14" fill="#c28c5a" stroke="${j}" stroke-width="4"/>
    <path d="M36 104 H200 M36 118 H200 M36 132 H200" stroke="#9a6b40" stroke-width="2.6" opacity=".8"/>
    <path d="M36 98 H200" stroke="#f0c58f" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>
    <!-- counter goods -->
    <circle cx="60" cy="86" r="14" fill="#ff9a4a" stroke="${j}" stroke-width="3"/><path d="M52 82 Q60 74 68 82" stroke="#5cb56b" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="94" cy="88" r="11" fill="#7fd8f2" stroke="${j}" stroke-width="3"/><circle cx="94" cy="88" r="5" fill="#c9b8ff"/>
    <rect x="118" y="76" width="34" height="24" rx="6" fill="#fff3da" stroke="${j}" stroke-width="3"/><path d="M126 82 H144 M126 90 H140" stroke="#c98a2e" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="176" cy="86" r="13" fill="#ffd76a" stroke="${j}" stroke-width="3"/><circle cx="176" cy="86" r="5" fill="#ff8f3d"/>
    <!-- wheels -->
    <circle cx="68" cy="148" r="24" fill="#6b4b8a" stroke="${j}" stroke-width="4"/><circle cx="68" cy="148" r="9" fill="#ffd76a" stroke="${j}" stroke-width="3"/>
    <path d="M68 126 V136 M68 160 V170 M46 148 H56 M80 148 H90" stroke="${j}" stroke-width="2.6"/>
    <circle cx="176" cy="148" r="24" fill="#6b4b8a" stroke="${j}" stroke-width="4"/><circle cx="176" cy="148" r="9" fill="#ffd76a" stroke="${j}" stroke-width="3"/>
    <path d="M176 126 V136 M176 160 V170 M154 148 H164 M188 148 H198" stroke="${j}" stroke-width="2.6"/>
    <!-- hanging lantern -->
    <path d="M20 56 V76" stroke="${j}" stroke-width="2.6"/>
    <rect x="8" y="76" width="24" height="30" rx="8" fill="#ffe27a" stroke="${j}" stroke-width="3"/>
    <path d="M8 86 H32 M8 96 H32" stroke="#c98a2e" stroke-width="2.2"/>
    <circle cx="20" cy="92" r="30" fill="#ffd76a" opacity=".2"/>
    <!-- crates & pumpkins under cart -->
    <rect x="234" y="116" width="42" height="34" rx="6" fill="#a8754a" stroke="${j}" stroke-width="3"/>
    <ellipse cx="252" cy="108" rx="18" ry="14" fill="#ff8f3d" stroke="${j}" stroke-width="3"/>
    <ellipse cx="268" cy="120" rx="13" ry="10" fill="#ffb347" stroke="${j}" stroke-width="3"/>
  </g>

  <!-- foreground foliage silhouette -->
  <path d="M0 900 V846 C28 850 46 830 60 806 C64 832 80 856 108 868 C130 850 156 848 176 860 C190 874 200 888 204 900 Z" fill="#081222" opacity=".92"/>
  <path d="M1440 900 V838 C1408 842 1386 818 1372 794 C1364 826 1344 852 1312 862 C1288 850 1262 850 1244 866 C1232 878 1224 890 1220 900 Z" fill="#081222" opacity=".92"/>

  <!-- static firefly glows -->
  <g class="scene-fireflies">${Hr()}</g>
</svg>
`;function Qr(){return`<div class="scene" aria-hidden="true">${qr}
    <div class="fireflies-layer">
      ${Array.from({length:16},(e,o)=>{const t=Qe(4242+o*97),r=(8+t()*84).toFixed(1),i=(28+t()*62).toFixed(1),s=(6+t()*7).toFixed(1),l=(-t()*8).toFixed(1),n=Math.round((t()-.5)*90);return`<span class="firefly" style="left:${r}%;top:${i}%;--dur:${s}s;--delay:${l}s;--dx:${n}px"></span>`}).join("")}
    </div>
    <div class="scene-vignette"></div>
  </div>`}const g=(e,o,t,r,i=.42)=>Nt(`ge2-${e}`,.06,0,.88,1,[[0,o],[i,t],[1,r]]),Br=[qe("ge2-blush",.5,.5,.5,[[0,"#ff7d95",.82],[1,"#ff7d95",0]]),g("g-carrot","#ffd98c","#ff9a3c","#d95f1a",.45),g("g-carrot-glow","#fff6c4","#ffbd4d","#e2721c",.42),g("g-carrot-space","#d4ccff","#7768ea","#34278f",.42),g("g-tomato","#ff9ea6","#ff4d5e","#b81a3c",.4),g("g-tomato-sun","#ffe98a","#ff8f2c","#cf4418",.42),g("g-straw","#ffa8ba","#ff4d6d","#b2133d",.42),g("g-straw-sun","#ffe9a0","#ff7d68","#cf2a58",.4),g("g-straw-angel","#ffc2d2","#ff6f92","#cf2e63",.42),g("g-pump","#ffd584","#ff9a36","#c25318",.45),g("g-pump-side","#ffbf66","#f0812a","#ad4518",.45),g("g-pump-ruby","#ffa8c8","#ef2f6a","#8f0d3c",.42),g("g-pump-ruby-side","#f76a98","#d61f5a","#7c0a34",.45),g("g-pump-cosmic","#8f90fa","#3f409e","#191458",.44),g("g-pump-cosmic-side","#6a6ddc","#2f308a","#130f4a",.46),g("g-rubber","#c8ffee","#45d6b0","#128c7c",.42),g("g-rubber-gold","#fff2b0","#58dcb8","#158680",.4),g("g-mush-teal","#b4fff4","#37d9c4","#0f869c",.42),g("g-mush-stem","#ffffff","#dcf7f0","#96d2cf",.45),g("g-mush-crystal","#f6d4ff","#b47cff","#5636bc",.42),g("g-mush-stem-crystal","#ffffff","#ece4ff","#b4a4de",.45),g("g-disc","#e0a05a","#9a5a26","#4e2810",.5),g("g-crystal-violet","#f0e8ff","#9a82f6","#5538c8"),g("g-crystal-violet-lt","#ffffff","#d6c8ff","#b09aff"),g("g-crystal-cyan","#ecfcff","#5fd8f2","#1f84c6"),g("g-crystal-cyan-lt","#ffffff","#c8f6ff","#9ae8ff"),g("g-crystal-pink","#fff0ff","#ee9bff","#9c48cc"),g("g-crystal-pink-lt","#ffffff","#ffd4ff","#f6b4ff"),g("g-crystal-gold","#fffdf0","#ffe7a3","#dfa244"),g("g-crystal-gold-lt","#ffffff","#fff6d4","#ffe6a8"),g("g-crystal-cream","#ffffff","#fff3cf","#f0cf8e",.5),g("g-crystal-sky","#e0f6ff","#6fccf5","#5a54df"),g("g-crystal-sky-lt","#ffffff","#c8f2ff","#9fe2ff"),g("g-petal","#fff3a0","#ffd23f","#ef8f1c",.48),g("g-petal-back","#ffd35c","#f0a02a","#c2651a",.5),g("g-leaf-lime","#e2ffa8","#7fdc6c","#2c9154"),g("g-leaf","#a8f298","#48ba66","#1c7652"),g("g-leaf-deep","#66c08a","#2c8a5c","#13564a"),g("g-leaf-teal","#c4fff2","#52e2c4","#108f96"),g("g-leaf-mint","#e2fff8","#72f0d4","#12a69a"),g("g-leaf-gold","#fff6b0","#ffc94a","#d6841a"),g("g-leaf-violet","#d8efff","#6fd0f5","#326fd0"),g("g-leaf-cosmic","#b0c2ff","#5c72e8","#262c8c"),g("g-leaf-ruby","#ff9fbc","#d02660","#701038"),g("g-leaf-night","#7286e4","#3c4aac","#1c2468"),g("g-bud-orange","#fff0c8","#ffb056","#e07a2a"),g("g-bud-red","#ffd8d0","#ff8a8a","#d8455a"),g("g-bud-pink","#fff4f7","#ffc2d2","#ef7a9e"),g("g-bud-gold","#fffcd8","#ffe06a","#efa52a"),g("g-bud-green","#f4ffd0","#c6f08c","#6fbf5c"),g("g-bud-violet","#f4ecff","#c4a8ff","#8a62e0"),g("g-bud-cyan","#e8fcff","#9fe8ff","#4fb8e8"),g("g-bud-cream","#ffffff","#fff2d6","#e2c496"),g("g-hat","#fff6bc","#ffd257","#d8962a",.46),g("g-hat-witch","#c0a6f8","#6b4cc4","#3b2488",.44),g("g-ribbon-red","#ff9b9b","#e1394a","#961a30",.44),g("g-suit","#ffffff","#e6eeff","#a9bbe2",.46),g("g-pan","#9aa4c8","#4a5378","#252b48",.48),g("g-steel","#ffffff","#d4e2f6","#7d93c0",.48),g("g-wing","#ffffff","#e6f2ff","#a8c9f5",.5),g("i-rock","#d0c4ff","#8874f2","#3c2f9e",.42),g("i-fire","#fff6b0","#ffb03c","#e0482a",.4),g("i-gold","#fff7c4","#ffd257","#d68a2a",.46),g("i-straw","#fff6bc","#ffd257","#d18e28",.46),g("i-red","#ffa2a2","#e1394a","#8c142c",.44),g("i-violet","#ccb4ff","#6d4ec6","#38208a",.44),g("i-steel","#ffffff","#dbe6fa","#8ea1cb",.48),g("i-white","#ffffff","#fbf3e6","#d4c2ac",.5),g("i-cyan","#ecfcff","#7fe0f6","#268fd0",.42),g("i-wood","#e0a86a","#a56a3c","#5c3420",.46),g("i-bamboo","#d4fbb8","#6fd064","#2a8650",.46),g("i-moon","#fffbe0","#ffe08a","#dfa23a",.44),g("i-sky","#e6ffff","#7fe8ff","#3d7ff0",.42),Nt("ge2-i-tail",1,1,0,0,[[0,"#ff4d4d",0],[.35,"#ff8a3d",.75],[.7,"#ffcf5a",.95],[1,"#fff6c0",1]]),qe("ge2-i-glow",.5,.5,.5,[[0,"#ffe9a6",.9],[.5,"#ffd257",.35],[1,"#ffd257",0]]),qe("ge2-i-cyan-glow",.5,.5,.5,[[0,"#d7f8ff",.9],[.55,"#8fdcff",.3],[1,"#8fdcff",0]])];function Rr(){return`<svg class="ge-art-defs" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden"><defs>${Br.join("")}</defs></svg>`}const co="grow-everything-save-v1",wt=8,pe=4,Er=480*60*1e3,Gr=.15,Se=[{key:"planted",title:"ปลูกพืชแรก",desc:"คลิกแปลงว่างแล้วเลือกเมล็ด"},{key:"watered",title:"รดน้ำให้ชุ่ม",desc:"คลิกต้นไม้ที่อยากดื่มน้ำ"},{key:"harvested",title:"เก็บเกี่ยวผลผลิต",desc:"คลิกต้นไม้ที่สุกแล้ว"},{key:"sold",title:"ขายที่ร้านรับซื้อ",desc:"เปลี่ยนผลผลิตเป็นเหรียญ"},{key:"gacha",title:"สุ่มตู้แคปซูลเมล็ด",desc:"ลุ้นเมล็ดและไอเทมธีม"},{key:"collection",title:"เปิดสมุดสะสม",desc:"ดูความคืบหน้า 24 ชนิด"}],bt=e=>({cropId:null,grownMs:0,lastTick:e,waterCount:0,needsWater:!1});function fo(e=Date.now()){return{version:1,coins:150,seeds:{carrot:2,tomato:2,mushroom:2,strawberry:1,sunflower:1,pumpkin:1,rubber:1},produce:{},items:{},discovered:[],plots:Array.from({length:wt},()=>bt(e)),outfit:{outfit:"sprout",ownedOutfits:["sprout"],themeItem:null,unlockedThemes:[],skin:0,hair:0,hairstyle:0,shirt:0},gacha:{pity:0,pulls:0},merchantBought:{},guide:{planted:!1,watered:!1,harvested:!1,sold:!1,gacha:!1,collection:!1,hidden:!1},stats:{planted:0,watered:0,harvested:0,sold:0,coinsEarned:0,crafted:0},musicOn:!0,lastSeen:e}}const O=(e,o,t=0,r=Number.MAX_SAFE_INTEGER)=>{const i=Math.floor(Number(e));return Number.isFinite(i)?Math.min(r,Math.max(t,i)):o};function et(e,o,t=999999){const r={};if(!e||typeof e!="object")return r;for(const[i,s]of Object.entries(e)){if(!o.has(i))continue;const l=O(s,0,0,t);l>0&&(r[i]=l)}return r}function Or(e,o=Date.now()){const t=fo(o);if(!e||typeof e!="object")return t;const r=e;if(r.version!==1)return t;const i=new Set(Object.keys(C)),s=new Set(Object.keys(V));new Set(xr),t.coins=O(r.coins,t.coins,0,9999999),t.seeds=et(r.seeds,i,9999),t.produce=et(r.produce,i,9999),t.items=et(r.items,s,9999),t.discovered=Array.isArray(r.discovered)?[...new Set(r.discovered.filter(v=>typeof v=="string"&&i.has(v)))]:[],Array.isArray(r.plots)&&(t.plots=Array.from({length:wt},(v,N)=>{const T=r.plots[N];return!T||typeof T.cropId!="string"||!i.has(T.cropId)?bt(o):{cropId:T.cropId,grownMs:O(T.grownMs,0,0,864e5),lastTick:Number.isFinite(Number(T.lastTick))?Number(T.lastTick):o,waterCount:O(T.waterCount,0,0,2),needsWater:!!T.needsWater}}));const l=r.outfit&&typeof r.outfit=="object"?r.outfit:{},n=new Set(gt.map(v=>v.id)),h=new Set(ot.map(v=>v.id)),$=new Set(["sprout",...Array.isArray(l.ownedOutfits)?l.ownedOutfits.filter(v=>typeof v=="string"&&n.has(v)):[]]);t.outfit={outfit:typeof l.outfit=="string"&&$.has(l.outfit)?l.outfit:"sprout",ownedOutfits:[...$],themeItem:typeof l.themeItem=="string"&&h.has(l.themeItem)?l.themeItem:null,unlockedThemes:Array.isArray(l.unlockedThemes)?[...new Set(l.unlockedThemes.filter(v=>typeof v=="string"&&h.has(v)))]:[],skin:O(l.skin,0,0,ke.length-1),hair:O(l.hair,0,0,$e.length-1),hairstyle:O(l.hairstyle,0,0,Oe.length-1),shirt:O(l.shirt,0,0,ue.length-1)},t.outfit.themeItem&&!t.outfit.unlockedThemes.includes(t.outfit.themeItem)&&(t.outfit.themeItem=null);const u=r.gacha&&typeof r.gacha=="object"?r.gacha:{};t.gacha={pity:O(u.pity,0,0,de-1),pulls:O(u.pulls,0,0)};const m={};if(r.merchantBought&&typeof r.merchantBought=="object"){for(const[v,N]of Object.entries(r.merchantBought))if(/^\d+:[0-2]$/.test(v)){const T=O(N,0,0,99);T>0&&(m[v]=T)}}t.merchantBought=m;const x=r.guide&&typeof r.guide=="object"?r.guide:{};t.guide={planted:!!x.planted,watered:!!x.watered,harvested:!!x.harvested,sold:!!x.sold,gacha:!!x.gacha,collection:!!x.collection,hidden:!!x.hidden};const M=r.stats&&typeof r.stats=="object"?r.stats:{};return t.stats={planted:O(M.planted,0),watered:O(M.watered,0),harvested:O(M.harvested,0),sold:O(M.sold,0),coinsEarned:O(M.coinsEarned,0),crafted:O(M.crafted,0)},t.musicOn=r.musicOn!==!1,t.lastSeen=Number.isFinite(Number(r.lastSeen))?Number(r.lastSeen):o,t}function Vr(e=Date.now()){let o=null;try{const r=localStorage.getItem(co);r&&(o=JSON.parse(r))}catch{o=null}const t=Or(o,e);return po(t,e),t}function q(e){try{localStorage.setItem(co,JSON.stringify(e))}catch{}}function xt(e){return(C[e]?.growSec??1)*1e3}function Ue(e){return e.cropId?Math.max(0,Math.min(1,e.grownMs/xt(e.cropId))):0}function P(e){return e.cropId?e.grownMs>=xt(e.cropId):!1}function st(e){if(!e.cropId)return 0;if(P(e))return 3;const o=Ue(e);return Math.min(2,Math.floor(o*4))}function ye(e){return!!e.cropId&&e.needsWater&&!P(e)}function po(e,o=Date.now()){const t=[];for(let r=0;r<e.plots.length;r++){const i=e.plots[r];if(!i.cropId){i.lastTick=o;continue}const s=C[i.cropId];if(!s){Object.assign(i,bt(o));continue}const l=s.growSec*1e3;if(!i.needsWater&&i.grownMs<l){const n=Math.max(0,Math.min(o-i.lastTick,Er));i.grownMs+=n,i.waterCount===1&&i.grownMs>=l/2&&(i.grownMs=Math.min(i.grownMs,l/2),i.needsWater||(i.needsWater=!0,t.push(r))),i.grownMs>=l&&(i.grownMs=l)}i.lastTick=o}return e.lastSeen=o,{thirst:t}}function ho(e,o,t=Date.now()){const r=e.plots[o];return!r||!r.cropId?{ok:!1,reason:"ช่องนี้ยังไม่มีต้นไม้"}:P(r)?{ok:!1,reason:"ต้นนี้สุกแล้ว เก็บเกี่ยวได้เลย!"}:r.needsWater?(r.waterCount=Math.min(2,r.waterCount+1),r.needsWater=!1,r.lastTick=t,e.guide.watered=!0,e.stats.watered+=1,{ok:!0,waterCount:r.waterCount,cropId:r.cropId}):{ok:!1,reason:"ต้นนี้กำลังโตชุ่มฉ่ำ ไม่ต้องรดน้ำเพิ่ม"}}function _r(e,o=Date.now()){let t=0;for(let r=0;r<e.plots.length;r++)ye(e.plots[r])&&ho(e,r,o).ok&&(t+=1);return t}function Pr(e,o,t,r=null,i=Date.now()){const s=e.plots[o];if(!s)return{ok:!1,reason:"ไม่พบแปลงนี้"};if(s.cropId)return{ok:!1,reason:"แปลงนี้มีต้นไม้อยู่แล้ว"};const l=C[t];if(!l||l.category==="mascot")return{ok:!1,reason:"เมล็ดนี้ปลูกตรง ๆ ไม่ได้"};if((e.seeds[t]??0)<1)return{ok:!1,reason:"ไม่มีเมล็ดนี้ในกระเป๋า"};let n=t,h=null;if(r){const $=Lr(t,r);if(!$)return{ok:!1,reason:"ของประกอบชิ้นนี้เข้ากับเมล็ดนี้ไม่ได้"};if((e.items[r]??0)<1)return{ok:!1,reason:"ของประกอบชิ้นนี้หมดแล้ว"};n=$.resultId,h=r}return e.seeds[t]-=1,e.seeds[t]<=0&&delete e.seeds[t],h&&(e.items[h]-=1,e.items[h]<=0&&delete e.items[h]),s.cropId=n,s.grownMs=0,s.lastTick=i,s.waterCount=0,s.needsWater=!0,e.stats.planted+=1,e.guide.planted=!0,{ok:!0,finalId:n,usedItem:h}}function $o(e){const o=Math.floor(e/pe),t=e%pe,r=Math.ceil(wt/pe),i=[];return o>0&&i.push(e-pe),o<r-1&&i.push(e+pe),t>0&&i.push(e-1),t<pe-1&&i.push(e+1),i}function Mt(e,o){return[e,o].sort().join("|")}function Dr(e,o){const t=e.plots[o];if(!t?.cropId||!P(t))return null;for(const r of $o(o)){const i=e.plots[r];if(!i?.cropId||!P(i))continue;const s=no[Mt(t.cropId,i.cropId)];if(s)return s}return null}function ko(e){const o=new Map;return e.plots.forEach((t,r)=>{t.cropId&&P(t)&&o.set(r,t.cropId)}),o}function uo(e,o,t,r,i){const s=e.plots[o];if(!s?.cropId)return null;const l=C[s.cropId];if(!l||!i.has(o)||!P(s))return null;const n=[];for(const m of $o(o)){const x=i.get(m);if(!x)continue;const M=no[Mt(l.id,x)];M&&r()<Gr&&!n.includes(M)&&n.push(M)}e.produce[l.id]=(e.produce[l.id]??0)+l.yield;let h=null;l.seedBack>0&&r()<l.seedBack&&(e.seeds[l.id]=(e.seeds[l.id]??0)+1,h=l.id);for(const m of n)e.seeds[m]=(e.seeds[m]??0)+1;const $=!e.discovered.includes(l.id);let u=null;if($&&(e.discovered.push(l.id),l.category==="mascot"&&l.recipe?.method==="theme")){const m=l.recipe.b;e.outfit.unlockedThemes.includes(m)||(e.outfit.unlockedThemes.push(m),u=m)}return s.cropId=null,s.grownMs=0,s.lastTick=t,s.waterCount=0,s.needsWater=!1,e.stats.harvested+=1,e.guide.harvested=!0,i.delete(o),{index:o,cropId:l.id,cropName:l.name,count:l.yield,seedRefund:h,mutations:n,firstDiscovery:$,unlockedTheme:u}}function Nr(e,o,t=Date.now(),r=Math.random){const i=ko(e),s=uo(e,o,t,r,i);return s?{outcomes:[s],discoveries:s.firstDiscovery?[s.cropId]:[]}:{outcomes:[],discoveries:[]}}function Yr(e,o=Date.now(),t=Math.random){const r=ko(e),i=[];for(let s=0;s<e.plots.length;s++){if(!r.has(s))continue;const l=uo(e,s,o,t,r);l&&i.push(l)}return{outcomes:i,discoveries:i.filter(s=>s.firstDiscovery).map(s=>s.cropId)}}function Wr(e){const o=[];return e.plots.forEach((t,r)=>{P(t)&&o.push(r)}),o}function yo(e){const o=[];return e.plots.forEach((t,r)=>{ye(t)&&o.push(r)}),o}function Ot(e,o,t){const r=C[o];if(!r)return{ok:!1,reason:"ไม่พบผลผลิตนี้"};const i=e.produce[o]??0,s=Math.min(i,Math.max(0,Math.floor(t)));if(s<=0)return{ok:!1,reason:"ไม่มีผลผลิตนี้ให้ขาย"};const l=s*r.sell;return e.produce[o]=i-s,e.produce[o]<=0&&delete e.produce[o],e.coins+=l,e.stats.sold+=s,e.stats.coinsEarned+=l,e.guide.sold=!0,{ok:!0,total:l,sold:s}}function je(e){let o=0,t=0;for(const[r,i]of Object.entries(e.produce))o+=i,t+=(C[r]?.sell??0)*i;return{count:o,value:t}}function Kr(e,o){const t=e.reduce((i,s)=>i+s.weight,0);let r=o()*t;for(const i of e)if(r-=i.weight,r<0)return i;return e[e.length-1]}function Ur(e,o){const t=mt[e].reduce((i,s)=>i+s.weight,0);return[.5,.32,.14,.04][e]*(o.weight/t)}function Jr(e,o,t=Math.random){const r=o===1?fe:he;if(e.coins<r)return{ok:!1,reason:`เหรียญไม่พอ ต้องใช้ ${r} เหรียญ (มีอยู่ ${e.coins})`};e.coins-=r;const i=[];for(let s=0;s<o;s++){const l=e.gacha.pity>=de-1;let n;if(l)n=t()<.22?3:2;else{const $=t();n=$<.5?0:$<.82?1:$<.96?2:3}const h=Kr(mt[n],t);h.kind==="seed"?e.seeds[h.id]=(e.seeds[h.id]??0)+h.qty:e.items[h.id]=(e.items[h.id]??0)+h.qty,e.gacha.pity=n>=2?0:e.gacha.pity+1,e.gacha.pulls+=1,i.push({tier:n,kind:h.kind,id:h.id,qty:h.qty,guaranteed:l})}return e.guide.gacha=!0,{ok:!0,results:i,cost:r}}function Xr(e){return de-e.gacha.pity}function zr(e){let o=e|0;return()=>{o=o+1831565813|0;let t=Math.imul(o^o>>>15,1|o);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function J(e=Date.now()){return Math.floor(e/rt)}function vt(e=Date.now()){return rt-e%rt}function Ct(e){const o=(s,l)=>s[Math.floor(zr(e*l+l*13+7)()*s.length)],t=o(jr,7919),r=o(Ir,104729),i=o(Fr,1299709);return[{slot:0,kind:"seed",id:t.id,qty:t.qty,price:t.price,stock:t.stock,rarity:C[t.id].rarity},{slot:1,kind:"item",id:r.id,qty:1,price:r.price,stock:r.stock,rarity:V[r.id].rarity},{slot:2,kind:"item",id:i.id,qty:1,price:i.price,stock:i.stock,rarity:V[i.id].rarity}]}function at(e,o){return`${e}:${o}`}function Je(e,o,t){const r=e.merchantBought[at(o,t.slot)]??0;return Math.max(0,t.stock-r)}function ei(e,o,t,r=Date.now()){if(o!==J(r))return{ok:!1,reason:"พ่อค้าเปลี่ยนของรอบใหม่แล้ว ลองเลือกใหม่อีกครั้ง"};const i=Ct(o).find(l=>l.slot===t);if(!i)return{ok:!1,reason:"ไม่พบสินค้านี้"};if(Je(e,o,i)<=0)return{ok:!1,reason:"ของชิ้นนี้หมดแล้ว รอรอบถัดไปนะ"};if(e.coins<i.price)return{ok:!1,reason:`เหรียญไม่พอ ต้องใช้ ${i.price} เหรียญ`};e.coins-=i.price,i.kind==="seed"?e.seeds[i.id]=(e.seeds[i.id]??0)+i.qty:e.items[i.id]=(e.items[i.id]??0)+i.qty,e.merchantBought[at(o,t)]=(e.merchantBought[at(o,t)]??0)+1;for(const l of Object.keys(e.merchantBought))l.startsWith(`${o}:`)||delete e.merchantBought[l];return{ok:!0,offer:i}}function ti(e,o,t){if(!o||!t)return{ok:!1,reason:"เลือกเมล็ดให้ครบทั้ง 2 ช่องก่อนนะ"};if(!C[o]||!C[t])return{ok:!1,reason:"ไม่พบเมล็ดนี้"};const r=e.seeds[o]??0,i=e.seeds[t]??0;if(o===t?r<2:r<1||i<1)return{ok:!1,reason:"เมล็ดในกระเป๋าไม่พอสำหรับคู่นี้"};const s=Cr[Mt(o,t)];return s?(e.seeds[o]-=1,e.seeds[o]<=0&&delete e.seeds[o],e.seeds[t]-=1,e.seeds[t]<=0&&delete e.seeds[t],e.seeds[s]=(e.seeds[s]??0)+1,e.stats.crafted+=1,{ok:!0,resultId:s}):{ok:!1,reason:"สองอย่างนี้ยังผสมกันไม่ออก ลองคู่อื่นดูนะ (ไม่เสียเมล็ด)"}}function oi(e,o){const t=oe[o];return t?e.outfit.ownedOutfits.includes(o)?{ok:!1,reason:"มีชุดนี้อยู่แล้ว"}:e.coins<t.price?{ok:!1,reason:`เหรียญไม่พอ ต้องใช้ ${t.price} เหรียญ`}:(e.coins-=t.price,e.outfit.ownedOutfits.push(o),e.outfit.outfit=o,{ok:!0}):{ok:!1,reason:"ไม่พบชุดนี้"}}function ri(e,o){return e.outfit.ownedOutfits.includes(o)?(e.outfit.outfit=o,{ok:!0}):{ok:!1,reason:"ยังไม่ได้ซื้อชุดนี้"}}function Vt(e,o){return o===null?(e.outfit.themeItem=null,{ok:!0}):e.outfit.unlockedThemes.includes(o)?(e.outfit.themeItem=o,{ok:!0}):{ok:!1,reason:"ยังไม่ได้ปลดล็อกไอเทมชิ้นนี้"}}function ii(e,o,t){const r={skin:ke.length,hair:$e.length,hairstyle:Oe.length,shirt:ue.length};e.outfit[o]=Math.max(0,Math.min(r[o]-1,Math.floor(t)))}function mo(e){return{done:Se.filter(t=>e.guide[t.key]).length,total:Se.length}}function si(e){for(const o of Object.values(C))if(o.category==="mascot"&&o.recipe?.method==="theme"&&o.recipe.b===e)return o.id;return null}function ai(e){for(const o of Object.values(C)){if(o.recipe?.method==="charm"&&o.recipe.b===e)return`ใส่กับ ${C[o.recipe.a].name} → ${o.name}`;if(o.recipe?.method==="theme"&&o.recipe.b===e)return`ใส่กับ ${C[o.recipe.a].name} → ${o.name}`}return null}new Set(He.map(e=>e.id));const te=e=>440*Math.pow(2,(e-69)/12),li=[{bass:41,notes:[53,57,60,64]},{bass:40,notes:[52,55,59,62]},{bass:38,notes:[50,53,57,60]},{bass:36,notes:[48,52,55,59]}],_t=[[0,1,2,3,2,1,2,3],[0,2,1,3,2,3,1,2],[0,1,3,2,3,1,2,1],[0,2,3,1,2,0,3,2]],ni=[[],[76,74,71],[],[72,74,76,79]];class ci{constructor(){ee(this,"ctx",null);ee(this,"musicGain",null);ee(this,"sfxGain",null);ee(this,"timer",null);ee(this,"nextBarTime",0);ee(this,"barIndex",0);ee(this,"noiseBuffer",null);ee(this,"musicOn",!0)}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const o=window.AudioContext??window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t;const r=t.createGain();r.gain.value=.9,r.connect(t.destination);const i=t.createGain();i.gain.value=this.musicOn?.62:0,i.connect(r),this.musicGain=i;const s=t.createGain();s.gain.value=.8,s.connect(r),this.sfxGain=s;const l=Math.floor(t.sampleRate*.35),n=t.createBuffer(1,l,t.sampleRate),h=n.getChannelData(0);for(let $=0;$<l;$++)h[$]=Math.random()*2-1;this.noiseBuffer=n,this.nextBarTime=t.currentTime+.15,this.musicOn&&this.startMusic()}catch{}}setMusic(o){this.musicOn=o;const t=this.ctx;if(!t||!this.musicGain)return;const r=t.currentTime;this.musicGain.gain.cancelScheduledValues(r),this.musicGain.gain.setTargetAtTime(o?.62:0,r,.15),o?this.startMusic():this.stopMusic()}startMusic(){!this.ctx||this.timer!==null||(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.nextBarTime=Math.max(this.nextBarTime,this.ctx.currentTime+.12),this.timer=window.setInterval(()=>this.schedule(),240),this.schedule())}stopMusic(){this.timer!==null&&(window.clearInterval(this.timer),this.timer=null)}schedule(){const o=this.ctx;if(!o||!this.musicGain)return;this.nextBarTime<o.currentTime-1&&(this.nextBarTime=o.currentTime+.12);const t=60/74,r=t*4;let i=0;for(;this.nextBarTime<o.currentTime+1&&i++<6;)this.scheduleBar(this.nextBarTime,this.barIndex,t),this.nextBarTime+=r,this.barIndex+=1}tone(o){const t=this.ctx,r=o.destination??this.musicGain;if(!t||!r)return;const i=t.createOscillator(),s=t.createGain();i.type=o.type,i.frequency.setValueAtTime(o.freq,o.start),o.detune&&i.detune.setValueAtTime(o.detune,o.start);const l=o.attack??.02,n=o.release??.25,h=Math.max(2e-4,o.gain);s.gain.setValueAtTime(1e-4,o.start),s.gain.linearRampToValueAtTime(h,o.start+l),s.gain.setValueAtTime(h,Math.max(o.start+l,o.start+o.dur-n)),s.gain.exponentialRampToValueAtTime(1e-4,o.start+o.dur),i.connect(s),s.connect(r),i.start(o.start),i.stop(o.start+o.dur+.05)}scheduleBar(o,t,r){const i=li[t%4],s=r*4,l=this.musicGain;i.notes.forEach(($,u)=>{this.tone({freq:te($),type:"sine",start:o,dur:s+1.1,gain:.055,attack:.7,release:1.1,destination:l}),u===0&&this.tone({freq:te($+12),type:"triangle",start:o+.05,dur:s+.9,gain:.014,attack:.9,release:1,destination:l,detune:4}),u===2&&this.tone({freq:te($),type:"sine",start:o,dur:s+1,gain:.025,attack:.9,release:1,destination:l,detune:-5})}),[0,2].forEach(($,u)=>{this.tone({freq:te(i.bass+(u===1?7:0)),type:"sine",start:o+$*r,dur:r*1.5,gain:.17,attack:.02,release:.35,destination:l}),this.tone({freq:te(i.bass+12+(u===1?7:0)),type:"triangle",start:o+$*r,dur:r*.7,gain:.025,attack:.01,release:.3,destination:l})});const n=_t[(t+Math.floor(t/4))%_t.length];for(let $=0;$<8;$++){const u=$%2===1?.035:0,m=i.notes[n[$]],x=$===0?.06:$%2===0?.048:.034;this.tone({freq:te(m+12),type:"triangle",start:o+$*r*.5+u,dur:.65,gain:x,attack:.008,release:.55,destination:l}),$%4===2&&this.tone({freq:te(m+24),type:"sine",start:o+$*r*.5+u,dur:.45,gain:.018,attack:.005,release:.4,destination:l})}if(ni[t%4].forEach(($,u)=>{this.tone({freq:te($),type:"sine",start:o+(1+u*.75)*r,dur:1.4,gain:.042,attack:.01,release:1.1,destination:l}),this.tone({freq:te($+12),type:"sine",start:o+(1+u*.75)*r,dur:.8,gain:.01,attack:.005,release:.7,destination:l})}),this.noiseBuffer){const $=this.ctx;for(let u=0;u<8;u++){if(u%2===0&&u!==0)continue;const m=$.createBufferSource();m.buffer=this.noiseBuffer;const x=$.createBiquadFilter();x.type="bandpass",x.frequency.value=5200+u%3*600,x.Q.value=.9;const M=$.createGain(),v=o+u*r*.5+.01,N=u===0?.018:.012;M.gain.setValueAtTime(1e-4,v),M.gain.linearRampToValueAtTime(N,v+.01),M.gain.exponentialRampToValueAtTime(1e-4,v+.1),m.connect(x),x.connect(M),M.connect(l),m.start(v),m.stop(v+.14)}}}sfx(o){const t=this.ctx,r=this.sfxGain;if(!t||!r)return;const i=t.currentTime+.01,s=(l,n,h,$=.15,u="sine")=>{this.tone({freq:l,type:u,start:i+n,dur:h,gain:$,attack:.008,release:Math.min(.2,h*.6),destination:r})};switch(o){case"click":s(620,0,.07,.07),s(840,.025,.08,.05);break;case"open":s(520,0,.1,.08,"triangle"),s(780,.05,.12,.07,"triangle");break;case"close":s(660,0,.08,.06),s(440,.04,.1,.05);break;case"plant":s(392,0,.12,.11,"triangle"),s(523,.07,.14,.1,"triangle"),s(659,.14,.18,.09,"triangle");break;case"water":{if(s(880,0,.1,.08),s(660,.05,.12,.09),s(1180,.11,.14,.06),this.noiseBuffer){const l=t.createBufferSource();l.buffer=this.noiseBuffer;const n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=1700,n.Q.value=1.4;const h=t.createGain();h.gain.setValueAtTime(.09,i),h.gain.exponentialRampToValueAtTime(1e-4,i+.22),l.connect(n),n.connect(h),h.connect(r),l.start(i),l.stop(i+.25)}break}case"harvest":s(784,0,.14,.11,"triangle"),s(988,.07,.14,.11,"triangle"),s(1319,.14,.24,.1,"triangle");break;case"coin":s(1319,0,.16,.1),s(1760,.07,.28,.1),s(2093,.13,.3,.05);break;case"buy":s(988,0,.12,.09,"triangle"),s(1319,.06,.2,.09,"triangle"),s(1568,.13,.24,.07,"triangle");break;case"craft":s(523,0,.14,.09,"triangle"),s(659,.08,.14,.09,"triangle"),s(784,.16,.14,.09,"triangle"),s(1047,.24,.3,.1,"triangle");break;case"gacha":[523,659,784,1047,1319].forEach((l,n)=>s(l,n*.06,.3,.08,"triangle")),s(1568,.34,.5,.07);break;case"legend":[523,659,784,1047,1319,1568,2093].forEach((l,n)=>s(l,n*.075,.5,.09,"triangle"));break;case"discovery":[392,523,659,784,1047,1319].forEach((l,n)=>s(l,n*.085,.55,.1,"triangle")),s(1568,.56,.8,.08);break;case"success":s(659,0,.12,.1,"triangle"),s(880,.07,.12,.1,"triangle"),s(1175,.14,.28,.1,"triangle");break;case"error":s(233,0,.14,.09,"triangle"),s(175,.09,.2,.09,"triangle");break;default:s(620,0,.08,.06)}}}const b=new ci;let f=Vr();b.musicOn=f.musicOn;const k={activeModal:null,plant:{plotIndex:0,seedId:null,itemId:null},gacha:{results:null,cost:0,rolling:!1,mode:1},machine:{a:null,b:null,active:"a",result:null},collection:{tab:"all",selectedId:"carrot"},wardrobe:{tab:"outfits"},helpResetArmed:!1,merchantCycle:J(),discoveryQueue:[]};let Ie=null,Be=0;const H=e=>document.querySelector(e);function Te(e){return e.replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]??o)}function Lt(e,o=12){const t=Ze[e];return`<span class="stars" style="color:${t.color}" aria-label="${t.name}">${Array.from({length:t.stars},()=>d("star",o)).join("")}</span>`}function me(e){const o=Ze[e];return`<span class="rarity-chip" style="--rc:${o.color};--rbg:${o.bg};--redge:${o.edge}">${o.name}</span>`}function jt(e){const o=Math.max(0,Math.ceil(e/1e3)),t=Math.floor(o/60),r=o%60;return`${String(t).padStart(2,"0")}:${String(r).padStart(2,"0")}`}function It(){return _.filter(e=>e.category!=="mascot"&&(f.seeds[e.id]??0)>0).map(e=>({id:e.id,count:f.seeds[e.id]??0}))}function go(){return Object.values(f.seeds).reduce((e,o)=>e+o,0)}function lt(e){const o=e.recipe;if(!o)return"สุ่มได้จากตู้แคปซูลหรือพ่อค้าเร่";const t=C[o.a]?.name??o.a,r=C[o.b]?.name??V[o.b]?.name??o.b;switch(o.method){case"machine":return`สูตรเครื่องผสม: ${t} + ${r}`;case"adjacent":return`ปลูก ${t} ชิดกับ ${r} แล้วเก็บเกี่ยว (ลุ้นกลายพันธุ์ 15%)`;case"charm":return`ปลูกเมล็ด ${t} + ใส่ ${r} (ของวิเศษ) ตอนปลูก`;case"theme":return`ปลูกเมล็ด ${t} + ใส่ ${r} (ไอเทมธีม) ตอนปลูก`;default:return""}}function Ft(e){return e.cropId?Math.max(0,Math.ceil((xt(e.cropId)-e.grownMs)/1e3)):0}function fi(){const e=f.discovered.length;return e>=24?"เจ้าสวนตำนาน":e>=18?"ปรมาจารย์นักผสม":e>=11?"นักปลูกตัวยง":e>=5?"ชาวสวนขี้สงสัย":"ชาวสวนมือใหม่"}function I(e,o={}){const t=H("#toastRoot");if(!t)return;const r=o.kind??"info",i=o.icon??(r==="success"?"check":r==="error"?"info":r==="reward"?"sparkle":"info"),s=document.createElement("div");for(s.className=`toast toast-${r}`,s.innerHTML=`${d(i,19)}<span>${e}</span>`,t.appendChild(s);t.children.length>3;)t.firstElementChild?.remove();window.setTimeout(()=>{s.classList.add("is-out"),window.setTimeout(()=>s.remove(),300)},o.ms??3e3)}function Ae(e,o,t,r=""){const i=H("#floatRoot");if(!i)return;const s=document.createElement("span");s.className=`float-text ${r}`,s.textContent=t,s.style.left=`${Math.round(e)}px`,s.style.top=`${Math.round(o)}px`,i.appendChild(s),window.setTimeout(()=>s.remove(),1250)}function nt(e){const o=H("#coinPill")?.getBoundingClientRect();if(!o)return;Ae(o.left+o.width/2,o.bottom+16,`${e>0?"+":""}${e}`,"float-coin");const t=H("#coinPill");t&&(t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump"))}function Re(e=34){const o=H("#floatRoot");if(!o)return;const t=["#ffd24d","#ff7e9a","#5ce6c0","#8f8cff","#7fd8ff","#ffa35c","#fff3c9"];for(let r=0;r<e;r++){const i=document.createElement("span");i.className="confetti-bit",i.style.left=`${5+Math.random()*90}%`,i.style.background=t[r%t.length],i.style.animationDelay=`${(Math.random()*.35).toFixed(2)}s`,i.style.animationDuration=`${(1.25+Math.random()*.9).toFixed(2)}s`,i.style.setProperty("--rot",`${Math.round(Math.random()*720-360)}deg`),r%3===0&&(i.style.borderRadius="50%"),o.appendChild(i),window.setTimeout(()=>i.remove(),2700)}}const di=H("#app");di.innerHTML=`
  <div class="app-shell">
    ${Rr()}
    ${Qr()}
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
  </div>`;function Zt(){const e=H("#topbar");e.innerHTML=`
    <div class="brand">
      <div class="brand-mark">${d("sprout",28)}</div>
      <div class="brand-text">
        <h1>Grow Everything</h1>
        <p>สวนค่ายกลางคืน · ต้นแบบเฟส 1</p>
      </div>
    </div>
    <div class="topbar-stats">
      <div class="pill pill-coin" id="coinPill" title="เหรียญในเกม (ยังไม่ใช้เงินจริง)">
        ${d("coin",23)}<span class="coin-value" id="coinValue">${f.coins}</span><span class="coin-label">เหรียญ</span>
      </div>
      <button class="pill pill-book" data-action="open" data-modal="collection" title="เปิดสมุดสะสม">
        ${d("book",21)}<span class="pill-book-label">สมุดสะสม</span><b>${f.discovered.length}/24</b>
      </button>
      <button class="icon-btn" data-action="toggle-music" aria-label="${f.musicOn?"ปิดเสียง":"เปิดเสียง"}" title="${f.musicOn?"ปิดเสียง":"เปิดเสียง"}">
        ${d(f.musicOn?"soundOn":"soundOff",22)}
      </button>
      <button class="icon-btn" data-action="open" data-modal="help" aria-label="วิธีเล่นและข้อมูลเกม" title="วิธีเล่น">
        ${d("help",22)}
      </button>
    </div>`}function wo(){const e=H("#characterCard");if(!e)return;const o=oe[f.outfit.outfit]??oe.sprout,t=f.outfit.themeItem?V[f.outfit.themeItem]:null;e.innerHTML=`
    <div class="char-head">
      <span class="eyebrow">${d("heart",14)} ชาวสวนของฉัน</span>
      <span class="level-chip">${fi()}</span>
    </div>
    <div class="char-stage">
      ${it(f.outfit,178,"char-avatar")}
    </div>
    <div class="char-name">น้องต้นกล้า <span>· ${Te(o.name)}${t?` + ${Te(t.name)}`:""}</span></div>
    <div class="char-actions">
      <button class="btn btn-primary btn-sm" data-action="open" data-modal="wardrobe">${d("hanger",18)} แต่งตัว</button>
      <button class="btn btn-glass btn-sm" data-action="open" data-modal="bag">${d("bag",18)} กระเป๋า</button>
    </div>`}function ct(){const e=H("#guideCard");if(!e)return;if(f.guide.hidden){e.innerHTML=`
      <div class="guide-mini">
        <span class="eyebrow">${d("star",14)} ไกด์มือใหม่</span>
        <span class="guide-mini-text">ซ่อนไกด์ไว้แล้ว</span>
        <button class="btn btn-glass btn-xs" data-action="guide-show">แสดงไกด์</button>
      </div>`;return}const{done:o,total:t}=mo(f),r=Se.find(i=>!f.guide[i.key]);e.innerHTML=`
    <div class="guide-head">
      <div>
        <span class="eyebrow">${d("star",14)} ไกด์มือใหม่</span>
        <div class="guide-count">ทำสำเร็จ <b>${o}</b> / ${t} ขั้น</div>
      </div>
      <button class="guide-hide" data-action="guide-hide" title="ซ่อนไกด์">ซ่อน</button>
    </div>
    <div class="guide-bar"><span style="width:${o/t*100}%"></span></div>
    <div class="guide-steps">
      ${Se.map((i,s)=>{const l=f.guide[i.key],n=r?.key===i.key;return`<button class="guide-step ${l?"is-done":""} ${n?"is-current":""}" data-action="guide-step" data-step="${i.key}">
          <span class="step-num">${l?d("check",13):s+1}</span>
          <span class="step-text">
            <span class="step-title">${i.title}${n?'<span class="step-go">ทำเลย!</span>':""}</span>
            <span class="step-desc">${i.desc}</span>
          </span>
        </button>`}).join("")}
    </div>`}function pi(e,o){return`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${io(e,o)}</svg>`}function hi(e){const o=f.plots[e];if(!o.cropId){const m=!f.guide.planted&&e===0&&!f.plots.some(x=>x.cropId);return`<button class="plot plot-empty ${m?"is-hint":""}" data-action="plot" data-index="${e}" aria-label="แปลงที่ ${e+1} ว่าง คลิกเพื่อปลูก">
      <span class="plot-num">${e+1}</span>
      <span class="plot-turf"></span>
      <span class="empty-plus">${d("sprout",38)}</span>
      <span class="empty-label">${m?"เริ่มปลูกตรงนี้!":"คลิกเพื่อปลูก"}</span>
    </button>`}const t=C[o.cropId],r=st(o),i=Math.round(Ue(o)*100),s=P(o),l=ye(o),n=s?Dr(f,e):null,h=["plot","planted",s?"is-ripe":"",l?"is-thirsty":"",n?"has-mutation":""].filter(Boolean).join(" ");let $="";s?$=`<span class="plot-badge badge-ripe">${d("sparkle",14)} เก็บเกี่ยว!</span>`:l?$=`<span class="plot-badge badge-thirsty">${d("drop",14)} รดน้ำ</span>`:$=`<span class="plot-badge badge-growing">${d("clock",12)} <span data-time="${e}">${Ft(o)} วิ</span></span>`;let u="";return s?u=n?`<span class="mutation-chip">${d("sparkle",12)} ชิดเพื่อน → ลุ้นกลายพันธุ์!</span>`:`<span class="ripe-label">${t.category==="mascot"?"ตัวละครพืชพร้อมเก็บ!":"สุกแล้ว พร้อมเก็บ!"}</span>`:l?u=`<span class="thirsty-label">${o.waterCount===0?"รดน้ำครั้งแรกก่อนนะ":"รดน้ำครั้งที่ 2 ต่อเลย!"}</span>`:u=`<span class="grow-label">${t.category==="garden"?`คืนเมล็ด ${Math.round(t.seedBack*100)}%`:"กำลังโต..."}</span>`,`<button class="${h}" data-action="plot" data-index="${e}" data-stage="${r}" aria-label="แปลงที่ ${e+1} ${Te(t.name)} ${s?"สุกแล้ว คลิกเพื่อเก็บ":l?"ต้องการน้ำ คลิกเพื่อรดน้ำ":"กำลังโต"}">
    <span class="plot-num">${e+1}</span>
    <span class="plot-turf"></span>
    <span class="plot-plant">${pi(o.cropId,r)}</span>
    ${$}
    <span class="plot-foot">
      <span class="plot-status">${u}<span class="plot-drops" aria-hidden="true"><i class="${o.waterCount>=1?"on":""}"></i><i class="${o.waterCount>=2?"on":""}"></i></span></span>
      <span class="plot-progress"><span class="plot-progress-fill" data-progress="${e}" style="width:${i}%"></span></span>
    </span>
  </button>`}function bo(){const e=H("#fieldPanel");if(!e)return;const o=yo(f).length,t=Wr(f).length,r=go();e.innerHTML=`
    <div class="field-head">
      <div class="field-title-wrap">
        <span class="eyebrow">${d("sparkle",14)} ทุ่งปลูกกลางคืน</span>
        <div class="field-title-row">
          <h2>แปลงผัก 8 ช่อง</h2>
          <span class="seed-chip">${d("bag",14)} เมล็ดในกระเป๋า <b>${r}</b></span>
        </div>
      </div>
      <div class="field-actions">
        <button class="btn btn-water btn-sm" data-action="water-all" title="รดน้ำทุกต้นที่หิวน้ำ">${d("drop",17)} รดน้ำทั้งหมด${o?`<span class="btn-badge">${o}</span>`:""}</button>
        <button class="btn btn-harvest btn-sm ${t?"has-glow":""}" data-action="harvest-all" title="เก็บเกี่ยวทุกต้นที่สุกแล้ว">${d("basket",17)} เก็บทั้งหมด${t?`<span class="btn-badge">${t}</span>`:""}</button>
      </div>
    </div>
    <div class="field-grid">${Array.from({length:f.plots.length},(i,s)=>hi(s)).join("")}</div>
    <div class="field-foot">
      <span>${d("info",14)} คลิกแปลงว่างเพื่อปลูก · คลิกต้นที่อยากดื่มน้ำ · คลิกต้นสุกเพื่อเก็บ</span>
      <span class="field-foot-tip">${d("sparkle",13)} ปลูกพืชบางชนิดชิดกันแล้วลุ้นกลายพันธุ์!</span>
    </div>`}function xo(){const e=H("#menuPanel");if(!e)return;const o=J(),t=Ct(o).reduce((s,l)=>s+Je(f,o,l),0),r=je(f),i=vt();e.innerHTML=`
    <div class="menu-head">
      <span class="eyebrow">${d("sparkle",14)} เมนูลัด</span>
      <span class="menu-head-note">คลิกเดียวก็ไปต่อ</span>
    </div>
    <div class="quick-list">
      <button class="quick-btn quick-gacha" data-action="open" data-modal="gacha">
        <span class="quick-icon">${K("capsule",46)}</span>
        <span class="quick-text"><span class="quick-name">ตู้แคปซูลสุ่มเมล็ด</span><span class="quick-sub">ลุ้นเมล็ดและไอเทมธีม</span></span>
        <span class="quick-meta">${fe} เหรียญ</span>
      </button>
      <button class="quick-btn quick-machine" data-action="open" data-modal="machine">
        <span class="quick-icon">${K("mixer",46)}</span>
        <span class="quick-text"><span class="quick-name">เครื่องผสมเมล็ด</span><span class="quick-sub">เอา 2 อย่างมาผสมพันธุ์ใหม่</span></span>
        <span class="quick-meta">มี ${f.stats.crafted} ครั้ง</span>
      </button>
      <button class="quick-btn quick-merchant" data-action="open" data-modal="merchant">
        <span class="quick-icon">${K("merchant",46)}</span>
        <span class="quick-text"><span class="quick-name">พ่อค้าเร่</span><span class="quick-sub">${t>0?`เหลือของอีก ${t} ชิ้น`:"วันนี้ของหมดแล้ว"} · เปลี่ยนทุก 5 นาที</span></span>
        <span class="quick-meta timer-chip" id="menuMerchantTimer">${jt(i)}</span>
      </button>
      <button class="quick-btn quick-sell" data-action="open" data-modal="sell">
        <span class="quick-icon">${K("sell",46)}</span>
        <span class="quick-text"><span class="quick-name">ร้านรับซื้อ</span><span class="quick-sub">ขายผลผลิตเป็นเหรียญ</span></span>
        <span class="quick-meta">${r.count} ชิ้น</span>
      </button>
      <button class="quick-btn quick-book" data-action="open" data-modal="collection">
        <span class="quick-icon">${K("book",46)}</span>
        <span class="quick-text"><span class="quick-name">สมุดสะสม</span><span class="quick-sub">สะสมพืชให้ครบ 24 ชนิด</span></span>
        <span class="quick-meta">${f.discovered.length}/24</span>
      </button>
    </div>`,Mo()}function Mo(){const e=H("#musicCard");e&&(e.classList.toggle("is-off",!f.musicOn),e.innerHTML=`
    <div class="music-disc ${f.musicOn?"is-spinning":""}" aria-hidden="true"><span></span></div>
    <div class="music-info">
      <span class="music-name">เพลงค่ายกลางคืน</span>
      <span class="music-sub">คาเฟ่ชิล ๆ · 74 BPM</span>
      <span class="eq" aria-hidden="true">${Array.from({length:7},(o,t)=>`<i style="animation-delay:${(-t*.13).toFixed(2)}s"></i>`).join("")}</span>
    </div>
    <button class="music-toggle" data-action="toggle-music" aria-label="${f.musicOn?"ปิดเพลง":"เปิดเพลง"}" title="${f.musicOn?"ปิดเพลง":"เปิดเพลง"}">
      ${d(f.musicOn?"note":"soundOff",20)}
    </button>`)}function R(){Zt(),wo(),ct(),bo(),xo()}function re(e,o,t,r,i=""){return`<div class="modal-head">
    <div class="modal-title-group">
      <span class="modal-eyebrow">${d(o,15)} ${e}</span>
      <h2 class="modal-title" id="modalTitle">${t}</h2>
      <p class="modal-desc">${r}</p>
    </div>
    <div class="modal-head-side">
      ${i}
      <button class="modal-close" data-action="close-modal" aria-label="ปิดหน้าต่าง">${d("close",22)}</button>
    </div>
  </div>`}function Xe(){Ie!==null&&(window.clearTimeout(Ie),Ie=null)}function vo(){const e=o=>!!(o&&C[o]&&C[o].category!=="mascot"&&(f.seeds[o]??0)>0);e(k.machine.a)||(k.machine.a=null),e(k.machine.b)||(k.machine.b=null),k.machine.a===k.machine.b&&k.machine.a!==null&&(f.seeds[k.machine.a]??0)<2&&(k.machine.b=null),k.machine.active!=="a"&&k.machine.active!=="b"&&(k.machine.active="a")}function ce(e,o){if(b.unlock(),e==="plant"){const t=o??f.plots.findIndex(r=>!r.cropId);if(t<0||!f.plots[t]||f.plots[t].cropId){I("ไม่มีแปลงว่างให้ปลูกแล้วนะ เก็บเกี่ยวก่อนหรือรอต้นเดิมโตก่อน",{kind:"info"}),b.sfx("error");return}k.plant={plotIndex:t,seedId:null,itemId:null}}if(e==="gacha"&&(Xe(),k.gacha={results:null,cost:0,rolling:!1,mode:1}),e==="machine"&&(vo(),k.machine.result=null),e==="merchant"&&(k.merchantCycle=J()),e==="help"&&(k.helpResetArmed=!1),e==="collection"){f.guide.collection=!0;const t=_.find(r=>f.discovered.includes(r.id));f.discovered.includes(k.collection.selectedId)||(k.collection.selectedId=t?.id??"carrot"),q(f)}k.activeModal=e,b.sfx("open"),e==="collection"&&R(),S()}function St(){k.activeModal&&(k.activeModal==="gacha"&&(Xe(),k.gacha.rolling=!1,k.gacha.results=null),k.activeModal=null,k.helpResetArmed=!1,H("#modalRoot").innerHTML="",b.sfx("close"),R())}function $i(e){switch(e){case"plant":return ki();case"gacha":return gi();case"machine":return wi();case"merchant":return xi();case"sell":return Mi();case"collection":return Li();case"wardrobe":return ji();case"help":return Fi();case"bag":return Zi()}}function S(){const e=H("#modalRoot");if(!e)return;if(!k.activeModal){e.innerHTML="";return}let o=e.querySelector(".modal-card");(!o||o.dataset.modal!==k.activeModal)&&(e.innerHTML=`<div class="modal-backdrop">
      <div class="modal-card modal-${k.activeModal}" data-modal="${k.activeModal}" id="modalCard" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabindex="-1">
        <div class="modal-inner" id="modalInner"></div>
      </div>
    </div>`,o=e.querySelector(".modal-card"),requestAnimationFrame(()=>o?.focus({preventScroll:!0})));const t=H("#modalInner");t&&(t.innerHTML=$i(k.activeModal))}function ki(){const e=k.plant.plotIndex,o=It();k.plant.seedId&&(!f.seeds[k.plant.seedId]||C[k.plant.seedId]?.category==="mascot")&&(k.plant.seedId=null,k.plant.itemId=null);const t=k.plant.seedId,r=t?C[t]:null,i=t?Mr(t):[];k.plant.itemId&&!i.some(m=>m.itemId===k.plant.itemId&&(f.items[m.itemId]??0)>0)&&(k.plant.itemId=null);const s=k.plant.itemId?i.find(m=>m.itemId===k.plant.itemId)??null:null,l=s?C[s.resultId]:r,n=re("แปลงที่ยังว่างอยู่","sprout",`เลือกเมล็ดลงแปลงที่ ${e+1}`,"เลือกเมล็ดที่จะปลูก แล้วจะใส่ของวิเศษหรือไอเทมธีมร่วมด้วยก็ได้",`<span class="head-chip">${d("sprout",15)} แปลงที่ ${e+1}</span>`);if(!o.length)return`${n}
      <div class="modal-body">
        <div class="empty-state">
          <div class="empty-ic">${K("capsule",90)}</div>
          <h3>ไม่มีเมล็ดในกระเป๋าเลย</h3>
          <p>ไปสุ่มตู้แคปซูลหรือแวะร้านพ่อค้าเร่ก่อนนะ เดี๋ยวได้เมล็ดใหม่มาปลูกแน่นอน</p>
          <div class="empty-actions">
            <button class="btn btn-primary btn-md" data-action="open" data-modal="gacha">${d("capsule",18)} ไปตู้แคปซูล</button>
            <button class="btn btn-ghost btn-md" data-action="close-modal">ปิดก่อน</button>
          </div>
        </div>
      </div>`;const h=o.map(m=>{const x=C[m.id],M=k.plant.seedId===m.id,v=x.category==="hybrid"?"พืชผสม":x.rarity>=2?"พืชสวนหายาก":"พืชสวน";return`<button class="seed-card ${M?"is-selected":""}" data-action="plant-pick-seed" data-seed="${m.id}" aria-pressed="${M}">
      <span class="seed-art">${A(m.id,58)}</span>
      <span class="seed-info">
        <b class="seed-name">${x.name}</b>
        <span class="seed-meta">${v} · โต ${x.growSec} วิ · ขาย ${x.sell}</span>
      </span>
      <span class="seed-count">×${m.count}</span>
    </button>`}).join("");let $=`<div class="plant-placeholder">
    <div class="placeholder-art">${d("sprout",54)}</div>
    <div><b>เลือกเมล็ดทางซ้ายก่อนนะ</b><span>พอเลือกแล้วจะมีตัวอย่างผลลัพธ์กับสูตรของประกอบพิเศษโชว์ตรงนี้</span></div>
  </div>`;if(r&&l){const m=!!s,x=i.length?`
      <div class="combo-section">
        <div class="combo-head">${d("sparkle",15)} ของประกอบพิเศษ <span>เลือกได้ 1 อย่าง (ไม่บังคับ)</span></div>
        <div class="combo-list">
          ${i.map(M=>{const v=V[M.itemId],N=C[M.resultId],T=f.items[M.itemId]??0,Y=k.plant.itemId===M.itemId,X=T<=0;return`<button class="combo-chip ${Y?"is-selected":""} ${X?"is-locked":""}" data-action="plant-pick-item" data-item="${M.itemId}" ${X?"disabled":""} aria-pressed="${Y}">
              <span class="combo-item-art">${ie(M.itemId,42)}</span>
              <span class="combo-text"><b>${v.name} <i>มี ${T}</i></b><span>${M.method==="theme"?"ไอเทมธีม":"ของวิเศษ"} → ${N.name}</span></span>
              <span class="combo-arrow">${d("arrowRight",16)}</span>
              <span class="combo-result-art">${A(N.id,42)}</span>
            </button>`}).join("")}
        </div>
        <p class="combo-note">${i.some(M=>M.method==="theme")?`${d("info",14)} ปลูกพืชสมมุติสำเร็จครั้งแรก จะปลดล็อกไอเทมธีมชิ้นนั้นให้ตัวละครใส่นะ`:`${d("info",14)} ของวิเศษจะถูกใช้ 1 ชิ้นตอนปลูก และได้พืชผสมที่ขายได้ราคาสูงกว่า`}</p>
      </div>`:`
      <div class="combo-section combo-section-empty">
        <p class="combo-none">${d("info",14)} เมล็ดนี้ไม่มีของประกอบพิเศษ ปลูกตรง ๆ ได้เลย</p>
      </div>`;$=`<div class="plant-detail">
      <div class="plant-detail-top ${m?"is-special":""}">
        <div class="preview-box cat-${l.category}">
          ${A(l.id,108)}
          ${m?`<span class="preview-spark">${d("sparkle",16)}</span>`:""}
        </div>
        <div class="preview-info">
          <span class="preview-eyebrow">${m?"ของประกอบเข้ากัน! จะได้เป็น":"จะปลูก"}</span>
          <div class="preview-name-row"><h3>${l.name}</h3>${me(l.rarity)}</div>
          <p class="preview-flavor">${l.flavor}</p>
          <div class="preview-stats">
            <span>${d("clock",14)} โต ${l.growSec} วิ</span>
            <span>${d("coin",14)} ขาย ${l.sell}</span>
            <span>${d("basket",14)} เก็บได้ ${l.yield}</span>
          </div>
          ${m&&s?`<div class="preview-recipe-chip">${A(r.id,26)}<span>${r.name} ×1</span><b>+</b>${ie(s.itemId,26)}<span>${V[s.itemId].name} ×1</span><b>=</b>${A(l.id,26)}<span>${l.name}</span></div>`:""}
        </div>
      </div>
      ${x}
    </div>`}const u=`<div class="modal-foot plant-foot">
    ${r&&l?`<div class="plant-foot-summary">${A(l.id,42)}<div><b>${s?`จะปลูกเป็น ${l.name}`:`ปลูก ${r.name}`}</b><span>${s?`ใช้ ${r.name} 1 เมล็ด + ${V[s.itemId].name} 1 ชิ้น · รดน้ำ 2 ครั้งแล้วรอเก็บ`:"ใช้ 1 เมล็ด · รดน้ำ 2 ครั้งแล้วรอเก็บเกี่ยว"}</span></div></div>`:`<div class="plant-foot-summary is-muted">${d("info",19)}<span>เลือกเมล็ดที่จะปลูกก่อนนะ</span></div>`}
    <div class="foot-actions">
      <button class="btn btn-ghost btn-md" data-action="close-modal">ยกเลิก</button>
      <button class="btn btn-primary btn-lg" data-action="plant-confirm" ${r?"":"disabled"}>${d("sprout",20)} ปลูกเลย!</button>
    </div>
  </div>`;return`${n}
    <div class="modal-body plant-body">
      <div class="plant-pick-head"><h3>เมล็ดในกระเป๋า</h3><span class="mini-note">${o.length} ชนิด · คลิกเพื่อเลือก</span></div>
      <div class="plant-seed-grid">${h}</div>
      ${$}
    </div>
    ${u}`}function ui(e){return e.kind==="seed"?`เมล็ด${C[e.id]?.name??e.id}`:V[e.id]?.name??e.id}function yi(e,o,t){const r=Ze[e.tier],i=e.kind==="seed",s=i?C[e.id]?.name??e.id:V[e.id]?.name??e.id,l=i?"เมล็ด":V[e.id]?.short??"ไอเทม",n=i?A(e.id,t?136:74):ie(e.id,t?136:74);return`<div class="result-card tier-${e.tier} ${t?"is-single":""}" style="--rc:${r.color};--rbg:${r.bg};--redge:${r.edge};animation-delay:${t?0:Math.min(o*70,560)}ms">
    ${e.guaranteed?`<span class="result-guarantee">${d("star",11)} การันตี</span>`:`<span class="result-tier">${r.name}</span>`}
    <div class="result-art">${n}</div>
    <div class="result-name">${i?"เมล็ด":""}${s}</div>
    <div class="result-sub">${l} ×${e.qty}</div>
    <div class="result-stars">${Lt(e.tier,t?17:11)}</div>
  </div>`}function mi(e,o){const t=e.length===1,r=e.filter(i=>i.guaranteed).length;return`<div class="gacha-results ${t?"is-single":""}">
    <div class="gacha-result-head">
      <b>${d("sparkle",18)} ผลการสุ่ม!</b>
      <span>ใช้ ${o} เหรียญ · ได้ ${e.length} รายการ${r?` · การันตี ${r} รายการ`:""} · ของเข้าตะกร้าแล้ว</span>
    </div>
    <div class="result-grid ${t?"single":""}">${e.map((i,s)=>yi(i,s,t)).join("")}</div>
  </div>`}function gi(){const e=k.gacha.rolling,o=f.coins>=fe,t=f.coins>=he,r=Xr(f),i=Array.from({length:de},($,u)=>{const m=u<f.gacha.pity,x=u===de-1;return`<span class="pity-seg ${m?"is-filled":""} ${x?"is-guarantee":""}" title="${x?"ช่องการันตี":`ครั้งที่ ${u+1}`}">${x?d("star",11):m?d("check",11):""}</span>`}).join(""),s=qt.map(($,u)=>{const m=Ze[u];return`<span class="rate-chip" style="--rc:${m.color};--rbg:${m.bg};--redge:${m.edge}"><b>${Math.round($*100)}%</b> ${m.name}</span>`}).join(""),l=mt.map(($,u)=>{const m=Ze[u];return`<div class="pool-row">
      <div class="pool-tier" style="--rc:${m.color};--rbg:${m.bg};--redge:${m.edge}"><b>${m.name}</b><span>${Math.round(qt[u]*100)}%</span></div>
      <div class="pool-items">
        ${$.map(x=>`<span class="pool-item">${x.kind==="seed"?A(x.id,26):ie(x.id,26)}<span>${ui(x)}${x.qty>1?` ×${x.qty}`:""}</span><em>${(Ur(u,x)*100).toFixed(2)}%</em></span>`).join("")}
      </div>
    </div>`}).join("");let n="";return e?n=`<div class="gacha-rolling">
      <div class="rolling-machine">${Gt(170,"caproll")}</div>
      <div class="rolling-copy"><b>${k.gacha.mode===10?"กำลังหมุนตู้ 10 ครั้ง...":"กำลังหมุนตู้..."}</b><span>ลุ้นให้ได้ของดี ๆ อยู่นะ!</span></div>
    </div>`:k.gacha.results?n=mi(k.gacha.results,k.gacha.cost):n=`<div class="gacha-welcome">
      <span class="gacha-welcome-art">${K("capsule",42)}</span>
      <div><b>พร้อมหมุนแล้วหรือยัง?</b><span>ทุกครั้งที่สุ่มจะได้อย่างน้อย 1 อย่าง · สุ่ม 10 ครั้งประหยัด ${fe*10-he} เหรียญ</span></div>
    </div>`,`${re("ตู้แคปซูลสุ่มเมล็ด","capsule","ตู้แคปซูลนำโชค","เอาเหรียญในเกมมาลุ้นเมล็ดพันธุ์และไอเทมธีม ไม่มีเงินจริงเกี่ยวข้อง",`<span class="head-coin">${d("coin",19)} ${f.coins} เหรียญ</span>`)}
    <div class="modal-body gacha-body">
      <div class="gacha-hero ${e?"is-rolling":""}">
        <div class="gacha-stage">
          <span class="gacha-star s1">${d("sparkle",18)}</span>
          <span class="gacha-star s2">${d("sparkle",13)}</span>
          <span class="gacha-star s3">${d("sparkle",15)}</span>
          ${Gt(196,"capmain")}
        </div>
        <div class="gacha-info">
          <div class="rate-chips">${s}</div>
          <div class="pity-box">
            <div class="pity-top">
              <span class="pity-title">${d("star",15)} ประกันโชคร้าย</span>
              <b>${f.gacha.pity>0?`อีก ${r} ครั้ง`:`ครบ ${de} ครั้ง`} การันตี “หายาก” ขึ้นไป</b>
            </div>
            <div class="pity-segs">${i}</div>
            <p>${f.gacha.pity>0?`สุ่มพลาดมาด้วยกัน ${f.gacha.pity} ครั้งแล้ว อีกนิดเดียว!`:`ถ้าสุ่ม ${de} ครั้งแรกยังไม่ได้หายากขึ้นไป ครั้งสุดท้ายจะการันตีให้ทันที`} · สุ่มไปแล้วทั้งหมด ${f.gacha.pulls} ครั้ง</p>
          </div>
          <div class="gacha-actions">
            <button class="btn btn-coral btn-gacha ${o?"":"is-poor"}" data-action="gacha-pull" data-mode="1" ${e?"disabled":""}>
              <span class="gacha-btn-main">สุ่ม 1 ครั้ง</span>
              <span class="price-tag">${d("coin",16)} ${fe}</span>
            </button>
            <button class="btn btn-primary btn-gacha ${t?"":"is-poor"}" data-action="gacha-pull" data-mode="10" ${e?"disabled":""}>
              <span class="gacha-btn-main">${d("sparkle",17)} สุ่ม 10 ครั้ง <em>ประหยัด ${fe*10-he}!</em></span>
              <span class="price-tag">${d("coin",16)} ${he}</span>
            </button>
          </div>
          ${o?"":`<p class="gacha-poor-note">${d("info",14)} เหรียญยังไม่พอ ลองขายผลผลิตที่ร้านรับซื้อหรือทำตามไกด์ก่อนนะ</p>`}
        </div>
      </div>
      <div class="gacha-result-zone">${n}</div>
      <details class="pool-details">
        <summary>${d("info",16)} ดูเรทและของทั้งหมดในตู้ <span>คลิกเพื่อกางดู</span></summary>
        <div class="pool-body">${l}</div>
      </details>
    </div>`}function wi(){vo();const{a:e,b:o,active:t,result:r}=k.machine,i=It(),s=u=>{const m=u==="a"?e:o,x=m?C[m]:null,M=t===u;return`<button class="machine-slot ${M?"is-active":""} ${x?"has-seed":""}" data-action="machine-slot" data-slot="${u}" aria-pressed="${M}">
      <span class="slot-label">${u==="a"?"ช่องซ้าย":"ช่องขวา"}${M?" · กำลังเลือก":""}</span>
      ${x?`<span class="slot-seed">${A(x.id,60)}</span><span class="slot-name">${x.name}</span>`:`<span class="slot-empty">${d("capsule",32)}<span>คลิกเลือกเมล็ด</span></span>`}
    </button>`},l=r?C[r]:null,n=l?`<div class="machine-result">
    <div class="machine-result-art">${A(l.id,82)}</div>
    <div class="machine-result-text">
      <span class="eyebrow">${d("sparkle",14)} ผสมสำเร็จ!</span>
      <b>ได้เมล็ด${l.name} ×1</b>
      <span>${l.flavor} · <em>${l.category==="hybrid"?`ขายได้ ${l.sell} เหรียญ`:`โต ${l.growSec} วิ`}</em></span>
    </div>
    <span class="machine-result-check">${d("check",22)}</span>
  </div>`:"",h=i.length?`<div class="seed-picker-grid">${i.map(u=>{const m=C[u.id],x=e===u.id,M=o===u.id;return`<button class="pick-seed ${x||M?"is-picked":""}" data-action="machine-pick-seed" data-seed="${u.id}">
          <span class="pick-art">${A(u.id,46)}</span>
          <span class="pick-name">${m.name}</span>
          <span class="pick-count">มี ${u.count}</span>
          <span class="pick-tags">${x?"<i>ซ้าย</i>":""}${M?"<i>ขวา</i>":""}</span>
        </button>`}).join("")}</div>`:`<div class="empty-state empty-state-sm">
        <div class="empty-ic">${K("capsule",74)}</div>
        <h3>ยังไม่มีเมล็ดให้ผสม</h3>
        <p>ไปสุ่มเมล็ดจากตู้แคปซูลหรือซื้อจากพ่อค้าเร่ก่อนนะ</p>
        <button class="btn btn-primary btn-md" data-action="open" data-modal="gacha">${d("capsule",18)} ไปตู้แคปซูล</button>
      </div>`,$=lo.map(u=>{const m=C[u.a],x=C[u.b],M=C[u.result],v=f.discovered.includes(M.id);return`<div class="recipe-hint ${v?"is-found":""}">
      <span class="rh-pair">${A(m.id,36)}<span>${m.name}</span><b>+</b>${A(x.id,36)}<span>${x.name}</span></span>
      <span class="rh-arrow">${d("arrowRight",16)}</span>
      <span class="rh-result">${A(M.id,40)}<span><b>${M.name}</b><em>${v?"ค้นพบแล้ว":"ยังไม่ค้นพบ"}</em></span></span>
    </div>`}).join("");return`${re("เครื่องผสมเมล็ด","mixer","เครื่องผสมพันธุ์พืช","เลือกเมล็ด 2 อย่างมาใส่เครื่อง ถ้าคู่ถูกสูตรจะได้เมล็ดพันธุ์ใหม่ · ถ้าผสมไม่ออกจะไม่เสียเมล็ด",`<span class="head-chip">${d("mixer",15)} ผสมแล้ว ${f.stats.crafted} ครั้ง</span>`)}
    <div class="modal-body machine-body">
      <div class="machine-layout">
        <div class="machine-stage">
          <span class="gacha-star s1">${d("sparkle",16)}</span>
          <span class="gacha-star s2">${d("sparkle",12)}</span>
          ${Sr(214,"mixmain")}
          <div class="machine-slots">
            ${s("a")}
            <span class="slot-plus">${d("close",15)}</span>
            ${s("b")}
          </div>
        </div>
        <div class="machine-picker">
          <div class="picker-head">
            <h3>${d("capsule",16)} เลือกเมล็ดใส่${t==="a"?"ช่องซ้าย":"ช่องขวา"}</h3>
            <button class="btn btn-ghost btn-xs" data-action="machine-reset">${d("refresh",14)} ล้างช่อง</button>
          </div>
          ${h}
        </div>
      </div>
      ${n}
      <div class="recipe-hints-wrap">
        <div class="recipe-hints-head">${d("book",15)} สูตรในเครื่องผสม <span>ลองให้ครบทั้ง 3 สูตรเลย!</span></div>
        <div class="recipe-hints">${$}</div>
      </div>
      <p class="merchant-note">${d("sparkle",14)} อยากได้พันธุ์อื่น? ลองปลูกเมล็ดบางชนิดชิดกันแล้วลุ้นกลายพันธุ์ตอนเก็บเกี่ยว หรือใส่ของวิเศษ/ไอเทมธีมตอนปลูกดูสิ</p>
    </div>
    <div class="modal-foot machine-foot">
      <div class="machine-foot-hint">${d("info",16)} <span>ไม่เจอสูตร? ลองคู่อื่นได้เลย <b>ไม่เสียเมล็ด</b> ถ้าผสมไม่ออก</span></div>
      <button class="btn btn-violet btn-lg" data-action="machine-combine" ${e&&o?"":"disabled"}>${d("mixer",20)} ผสมเลย!</button>
    </div>`}function bi(e,o,t){const r=Je(f,o,e),i=e.kind==="seed",s=i?C[e.id]:null,l=i?null:V[e.id],n=s?s.name:l?.name??e.id,h=s?A(e.id,88):ie(e.id,88),$=t===0?"เมล็ดรวม":t===1?"ไอเทมธีม":"ของวิเศษ",u=t===0?"bag":t===1?"sparkle":"star",m=s?`${s.category==="garden"?"พืชสวน":"พืชผสม"} · โต ${s.growSec} วิ · ขาย ${s.sell} เหรียญ/ชิ้น`:`${l?.kind==="theme"?"ไอเทมธีม":"ของวิเศษ"} · ใช้ตอนปลูก`,x=s?s.flavor:l?.desc??"",M=i?null:ai(e.id),v=r<=0,N=f.coins<e.price,T=s?`cat-${s.category}`:`cat-item item-${l?.kind}`;return`<article class="offer-card role-${t} ${v?"is-soldout":""}">
    <div class="offer-ribbon role-${t}">${d(u,13)} ${$}</div>
    <div class="offer-art ${T}">
      ${h}
      ${s?`<span class="offer-qty">×${e.qty}</span>`:""}
    </div>
    <div class="offer-info">
      <div class="offer-name-row"><h3>${n}</h3>${me(e.rarity)}</div>
      <span class="offer-kind">${m}</span>
      <p class="offer-desc">${x}</p>
      ${M?`<p class="offer-use">${d("sparkle",13)} ${M}</p>`:""}
    </div>
    <div class="offer-foot">
      <span class="offer-stock ${r>0?"":"is-out"}">${r>0?`เหลือ ${r} ${s?"ชุด":"ชิ้น"}`:"หมดแล้ว!"}</span>
      ${v?`<span class="offer-sold">${d("check",16)} ซื้อครบแล้ว</span>`:`<button class="btn btn-primary btn-md offer-buy ${N?"is-poor":""}" data-action="merchant-buy" data-slot="${e.slot}">
            <span>${d("cart",16)} ซื้อ</span><span class="offer-price">${d("coin",15)} ${e.price}</span>
          </button>`}
    </div>
  </article>`}function xi(){const e=J();k.merchantCycle=e;const o=Ct(e),t=o.reduce((s,l)=>s+Je(f,e,l),0),r=vt(),i=jt(r);return`${re("พ่อค้าเร่","cart","รถพ่อค้าเร่ประจำค่าย","ของสดใหม่หมุนเวียนทุก 5 นาที ของมีจำกัดต่อรอบ รีบก่อนของหมด!",`<span class="head-chip">${d("clock",15)} เปลี่ยนใน <b id="merchantCountdown">${i}</b></span>`)}
    <div class="modal-body merchant-body">
      <div class="merchant-banner">
        <div class="merchant-avatar">${K("merchant",62)}</div>
        <div class="merchant-banner-text">
          <b>สวัสดีชาวสวน! วันนี้พ่อค้ามีของดีมาฝาก 3 อย่าง</b>
          <span>เหลือของในรถอีก ${t} ชิ้น · รอบถัดไปใน <b id="merchantCountdownInline">${i}</b></span>
        </div>
        <div class="merchant-coin">${d("coin",19)} <span>${f.coins}</span></div>
      </div>
      <div class="merchant-grid">${o.map((s,l)=>bi(s,e,l)).join("")}</div>
      <p class="merchant-note">${d("info",14)} สินค้าจะเปลี่ยนทุก 5 นาทีตามเวลาจริง ถ้าออกไปแล้วกลับมาใหม่ ของอาจเปลี่ยนรอบแล้วนะ</p>
    </div>`}function Mi(){const e=_.filter(i=>(f.produce[i.id]??0)>0).map(i=>({c:i,n:f.produce[i.id]})),o=je(f),t=re("ร้านรับซื้อผลผลิต","coin","ร้านรับซื้อหน้าค่าย","เอาผลผลิตที่เก็บได้มาขายเป็นเหรียญในเกม ราคาต่อชิ้นคิดตามชนิดพืชเลย",`<span class="head-coin">${d("coin",19)} ${f.coins} เหรียญ</span>`);if(!e.length)return`${t}
      <div class="modal-body">
        <div class="empty-state">
          <div class="empty-ic">${K("sell",92)}</div>
          <h3>ยังไม่มีผลผลิตให้ขาย</h3>
          <p>ปลูก รดน้ำ แล้วรอต้นไม้สุก จากนั้นค่อยกลับมาแปลงเป็นเหรียญกันที่นี่</p>
          <div class="empty-actions"><button class="btn btn-primary btn-md" data-action="close-modal">${d("sprout",18)} กลับไปสวน</button></div>
        </div>
      </div>`;const r=e.map(({c:i,n:s})=>`<div class="sell-row">
    <div class="sell-art cat-${i.category}">${A(i.id,56)}</div>
    <div class="sell-info">
      <div class="sell-name-row"><b>${i.name}</b>${me(i.rarity)}</div>
      <span class="sell-sub">มี ${s} ชิ้น · ชิ้นละ ${i.sell} เหรียญ</span>
    </div>
    <div class="sell-price-col"><span class="sell-line-total">${s*i.sell}</span><span class="sell-unit">${d("coin",13)} รวม</span></div>
    <div class="sell-btns">
      <button class="btn btn-mint btn-sm" data-action="sell-one" data-crop="${i.id}">ขาย 1 <em>+${i.sell}</em></button>
      <button class="btn btn-primary btn-sm" data-action="sell-all-one" data-crop="${i.id}">ขายหมด <em>+${s*i.sell}</em></button>
    </div>
  </div>`).join("");return`${t}
    <div class="modal-body sell-body">
      <div class="sell-summary">
        <div class="sell-summary-ic">${K("sell",58)}</div>
        <div class="sell-summary-text"><span>ในตะกร้าตอนนี้</span><b>${o.count} ชิ้น · มูลค่ารวม ${o.value} เหรียญ</b></div>
        <button class="btn btn-primary btn-lg" data-action="sell-all">${d("coin",19)} ขายทั้งหมด +${o.value}</button>
      </div>
      <div class="sell-list">${r}</div>
      <p class="merchant-note">${d("info",14)} พืชผสมกับพืชสมมุติขายได้ราคางาม จะขายทั้งหมดหรือเก็บไว้สะสมก่อนก็ได้</p>
    </div>`}function vi(e){const o=f.discovered.includes(e.id),t=k.collection.selectedId===e.id,r=e.category==="garden"?"ยังไม่พบ":e.category==="hybrid"?"ลองผสมดู":"ลองใส่ไอเทมธีม";return`<button class="coll-cell ${o?"is-found":"is-locked"} ${t?"is-selected":""}" data-action="collection-select" data-crop="${e.id}" aria-pressed="${t}" title="${o?Te(e.name):"ยังไม่ค้นพบ"}">
    <span class="coll-cell-art">
      ${A(e.id,56,o?"":"silhouette")}
      ${o?"":`<span class="cell-lock">${d("lock",13)}</span>`}
    </span>
    <span class="coll-cell-name">${o?e.name:"???"}</span>
    ${o?`<span class="coll-cell-stars">${Lt(e.rarity,10)}</span>`:`<span class="coll-cell-hint">${r}</span>`}
  </button>`}function Ci(e){const o=f.discovered.includes(e.id),t=Le[e.category];return o?`<div class="coll-feature is-found cat-border-${e.category}">
    <div class="coll-art cat-${e.category}">
      ${A(e.id,104)}
      <span class="found-stamp">${d("check",12)} ค้นพบแล้ว</span>
    </div>
    <div class="coll-info">
      <div class="coll-name-row"><h3>${e.name}</h3><span class="coll-cat-badge">${t.name}</span>${me(e.rarity)}</div>
      <p class="coll-flavor">“${e.flavor}”</p>
      ${e.note?`<p class="coll-note">${d("info",13)} ${e.note}</p>`:""}
      <div class="coll-hint-box">${d("sparkle",15)} <span><b>วิธีได้มา:</b> ${lt(e)}${e.category==="mascot"&&e.recipe?.method==="theme"?" · ปลดล็อกไอเทมธีมใส่ตัวแล้ว!":""}</span></div>
      <div class="coll-meta-grid">
        <span>${d("clock",14)} โต ${e.growSec} วิ</span>
        <span>${d("coin",14)} ขาย ${e.sell} เหรียญ</span>
        <span>${d("basket",14)} เก็บได้ ${e.yield} ชิ้น</span>
      </div>
    </div>
  </div>`:`<div class="coll-feature is-locked">
      <div class="coll-art cat-${e.category} locked-art">
        ${A(e.id,100,"silhouette")}
        <span class="coll-art-lock">${d("lock",22)}</span>
      </div>
      <div class="coll-info">
        <div class="coll-name-row"><h3>???</h3><span class="coll-cat-badge">${t.name}</span>${me(e.rarity)}</div>
        <p class="coll-flavor">ยังไม่ค้นพบชนิดนี้ — ปลูกแล้วเก็บเกี่ยวให้ได้ครั้งแรกเพื่อบันทึกลงสมุดเล่มนี้!</p>
        <div class="coll-hint-box">${d("sparkle",15)} <span><b>วิธีได้มา:</b> ${lt(e)}</span></div>
        <div class="coll-meta-grid">
          <span>${d("clock",14)} โต ${e.growSec} วิ</span>
          <span>${d("coin",14)} ขาย ${e.sell} เหรียญ</span>
          <span>${d("basket",14)} เก็บได้ ${e.yield} ชิ้น</span>
        </div>
      </div>
    </div>`}function Li(){C[k.collection.selectedId]||(k.collection.selectedId="carrot");const e=k.collection.tab,o=C[k.collection.selectedId],t=["garden","hybrid","mascot"],i=[{id:"all",label:"ทั้งหมด",count:f.discovered.length,total:_.length},...t.map(n=>({id:n,label:Le[n].plural,count:Ge[n].filter(h=>f.discovered.includes(h.id)).length,total:8}))].map(n=>`<button class="coll-tab ${e===n.id?"is-active":""}" data-action="collection-tab" data-tab="${n.id}" role="tab" aria-selected="${e===n.id}">
    <span>${n.label}</span><em>${n.count}/${n.total}</em>
  </button>`).join(""),l=(e==="all"?t:[e]).map(n=>{const h=Ge[n],$=h.filter(u=>f.discovered.includes(u.id)).length;return`<div class="coll-section">
      <div class="coll-section-head">
        <div><b>${Le[n].plural}</b><span>${Le[n].hint}</span></div>
        <em>${$}/${h.length}</em>
      </div>
      <div class="coll-grid">${h.map(u=>vi(u)).join("")}</div>
    </div>`}).join("");return`${re("สมุดสะสม","book","สมุดสะสมพืช 24 ชนิด","พืชสวน 8 · พืชผสม 8 · พืชสมมุติ 8 — ปลูกและเก็บเกี่ยวครั้งแรกเพื่อปลดล็อกช่องในสมุด",`<span class="head-chip head-chip-gold">${d("star",15)} ค้นพบแล้ว ${f.discovered.length}/24</span>`)}
    <div class="modal-body collection-body">
      ${Ci(o)}
      <div class="coll-tabs" role="tablist" aria-label="หมวดพืช">${i}</div>
      <div class="coll-sections">${l}</div>
    </div>`}function ji(){const e=k.wardrobe.tab,o=f.outfit,t=oe[o.outfit]??oe.sprout,r=o.themeItem?V[o.themeItem]:null,i=re("ห้องแต่งตัว","hanger","แต่งตัวชาวสวน","เปลี่ยนชุด ทรงผม สีผิว และไอเทมธีมที่ปลดล็อกแล้ว · ของตกแต่งไม่มีผลกับความแข็งแรงของพืช แค่หล่ออย่างเดียว",`<span class="head-chip">${d("heart",15)} น้องต้นกล้า</span>`),s=`<div class="ward-preview">
    <div class="ward-preview-stage">
      <span class="ward-spark s1">${d("sparkle",17)}</span>
      <span class="ward-spark s2">${d("sparkle",13)}</span>
      <span class="ward-spark s3">${d("sparkle",11)}</span>
      ${it(o,240,"ward","ward-avatar")}
    </div>
    <div class="ward-preview-name">น้องต้นกล้า</div>
    <div class="ward-preview-tags">
      <span>${t.name}</span>
      ${r?`<span>+ ${r.name}</span>`:'<span class="is-muted">ไม่มีไอเทมธีม</span>'}
    </div>
    <p class="ward-tip">${d("sparkle",14)} ปลดล็อกไอเทมธีมได้โดยปลูก “พืชสมมุติ” ที่ใช้ไอเทมนั้นครั้งแรก</p>
  </div>`,l=`<div class="ward-tabs" role="tablist" aria-label="หมวดแต่งตัว">
    ${[["outfits","ชุด"],["look","ลุค"],["themes",`ไอเทมธีม ${f.outfit.unlockedThemes.length}/${ot.length}`]].map(([h,$])=>`<button class="ward-tab ${e===h?"is-active":""}" data-action="wardrobe-tab" data-tab="${h}" role="tab" aria-selected="${e===h}">${$}</button>`).join("")}
  </div>`;let n="";if(e==="outfits")n=`<div class="outfit-grid">${gt.map(h=>{const $=o.ownedOutfits.includes(h.id),u=o.outfit===h.id,m=f.coins<h.price;return`<div class="outfit-card ${u?"is-equipped":""} ${$?"":"is-unowned"}">
        <div class="outfit-art">${it({...o,outfit:h.id},92,`outfit-${h.id}`)}</div>
        <div class="outfit-info">
          <div class="outfit-name-row"><b class="outfit-name">${h.name}</b>${u?'<span class="equipped-tag">ใส่อยู่</span>':$?'<span class="owned-tag">มีแล้ว</span>':""}</div>
          <p class="outfit-desc">${h.desc}</p>
        </div>
        <div class="outfit-foot">
          ${u?`<button class="btn btn-mint btn-sm" disabled>${d("check",15)} ใส่อยู่</button>`:$?`<button class="btn btn-primary btn-sm" data-action="outfit-equip" data-outfit="${h.id}">${d("hanger",15)} สวมใส่</button>`:`<button class="btn btn-primary btn-sm ${m?"is-poor":""}" data-action="outfit-buy" data-outfit="${h.id}">${d("coin",15)} ซื้อ ${h.price} เหรียญ</button>`}
          <span class="outfit-foot-note">${$?u?"ชุดปัจจุบัน":"พร้อมใส่ได้เลย":"ซื้อแล้วใส่ได้ทันที"}</span>
        </div>
      </div>`}).join("")}</div>`;else if(e==="look"){const h=($,u,m,x)=>`<div class="swatch-row">${u.map((M,v)=>`<button class="swatch ${x} ${m===v?"is-active":""}" style="--c:${M.base};--c2:${M.dark??M.shade??M.base}" data-action="look-set" data-field="${$}" data-value="${v}" title="${M.name}" aria-label="${M.name}" aria-pressed="${m===v}"><span></span></button>`).join("")}</div>`;n=`<div class="look-panel">
      <div class="look-section">
        <div class="look-title">${d("heart",15)} สีผิว <span>${ke[o.skin]?.name??""}</span></div>
        ${h("skin",ke,o.skin,"swatch-skin")}
      </div>
      <div class="look-section">
        <div class="look-title">${d("sparkle",15)} สีผม <span>${$e[o.hair]?.name??""}</span></div>
        ${h("hair",$e,o.hair,"swatch-hair")}
      </div>
      <div class="look-section">
        <div class="look-title">${d("sparkle",15)} ทรงผม <span>${Oe[o.hairstyle]?.name??""}</span></div>
        <div class="style-row">${Oe.map($=>`<button class="style-btn ${o.hairstyle===$.id?"is-active":""}" data-action="look-set" data-field="hairstyle" data-value="${$.id}" aria-pressed="${o.hairstyle===$.id}">
          <span class="style-ic">${$.id===0?"บ๊อบ":"หางม้า"}</span><b>${$.name}</b>${o.hairstyle===$.id?d("check",15):""}
        </button>`).join("")}</div>
      </div>
      <div class="look-section">
        <div class="look-title">${d("sparkle",15)} สีเสื้อ <span>${ue[o.shirt]?.name??""}</span></div>
        ${h("shirt",ue,o.shirt,"swatch-shirt")}
        <p class="look-foot-note">${d("info",14)} สีเสื้อจะโชว์เป็นเข็มกลัดบนชุดชาวสวนน้อย</p>
      </div>
    </div>`}else n=`<div class="theme-panel">
      <div class="theme-grid">${ot.map(h=>{const $=o.unlockedThemes.includes(h.id),u=o.themeItem===h.id,m=si(h.id),x=m?C[m].name:"";return`<div class="theme-card ${$?"":"is-locked"} ${u?"is-equipped":""}">
          <div class="theme-art">${ie(h.id,62)}${$?"":`<span class="theme-lock">${d("lock",16)}</span>`}</div>
          <b class="theme-name">${h.name}</b>
          ${$?`<span class="theme-state">${u?"กำลังใส่อยู่":"ปลดล็อกแล้ว"}</span>
               <button class="btn ${u?"btn-ghost":"btn-primary"} btn-sm" data-action="${u?"theme-unequip":"theme-equip"}" data-item="${h.id}">${u?`${d("close",14)} ถอดออก`:`${d("hanger",14)} สวมใส่`}</button>`:`<span class="theme-hint">ปลูก “${x}” ครั้งแรกเพื่อปลดล็อก</span>
               <button class="btn btn-ghost btn-sm" disabled>${d("lock",14)} ยังไม่ปลดล็อก</button>`}
        </div>`}).join("")}</div>
      <div class="theme-unequip-row">
        ${o.themeItem?`<button class="btn btn-ghost btn-sm" data-action="theme-unequip">${d("close",14)} ถอดไอเทมธีมออก</button><span>ใส่ได้ทีละ 1 ชิ้นนะ</span>`:`<span>${d("info",14)} ยังไม่ได้สวมไอเทมธีม — ปลูกพืชสมมุติเพื่อปลดล็อกได้เลย</span>`}
      </div>
    </div>`;return`${i}
    <div class="modal-body wardrobe-body">
      <div class="ward-layout">
        ${s}
        <div class="ward-control">
          ${l}
          <div class="ward-panel">${n}</div>
        </div>
      </div>
    </div>`}function Ii(e){switch(e){case"planted":return"คลิกแปลงว่าง เลือกเมล็ดในกระเป๋า แล้วกด “ปลูกเลย!” ถ้ามีของวิเศษหรือไอเทมธีมจะเลือกใส่ร่วมตอนนี้ก็ได้";case"watered":return"ต้นไม้ต้องรดน้ำ 2 ครั้ง: ครั้งแรกหลังปลูก แล้วพอโตได้ครึ่งทางจะหิวน้ำอีกครั้ง ค่อยรดครั้งที่ 2 จากนั้นรอสุกได้เลย";case"harvested":return"คลิกต้นที่สุกหรือกด “เก็บทั้งหมด” จะได้ผลผลิต เมล็ดคืน (พืชสวน 35% / พืชผสม 25%) และลุ้นเมล็ดกลายพันธุ์ถ้าปลูกชิดกัน";case"sold":return"เปิดร้านรับซื้อ ขายผลผลิตเป็นเหรียญ เอาเหรียญไปสุ่มตู้หรือซื้อของจากพ่อค้าเร่ต่อได้เลย";case"gacha":return"สุ่มครั้งละ 50 เหรียญ หรือ 10 ครั้ง 450 เหรียญ (ประหยัด 50) ถ้าสุ่ม 10 ครั้งแล้วยังไม่ได้ “หายาก” ขึ้นไป ครั้งสุดท้ายจะการันตีให้";case"collection":return"เปิดสมุดสะสม ดูได้ครบ 24 ช่อง แบ่งเป็นพืชสวน 8 / พืชผสม 8 / พืชสมมุติ 8 พร้อมสูตรว่าได้มาอย่างไร"}}function Fi(){const e={planted:"sprout",watered:"drop",harvested:"basket",sold:"coin",gacha:"capsule",collection:"book"},{done:o,total:t}=mo(f),r=Se.map((i,s)=>`<div class="help-step ${f.guide[i.key]?"is-done":""}">
    <span class="help-step-num">${f.guide[i.key]?d("check",14):s+1}</span>
    <div class="help-step-text"><b>${i.title}</b><span>${Ii(i.key)}</span></div>
    <span class="help-step-ic">${d(e[i.key],22)}</span>
  </div>`).join("");return`${re("ช่วยเหลือ & ข้อมูลเกม","help","เล่นยังไงให้สนุก","สรุปวิธีเล่น สูตรผสม และข้อมูลต้นแบบเฟส 1 แบบอ่านจบในหน้าเดียว",`<span class="head-chip">${d("star",15)} ไกด์ ${o}/${t}</span>`)}
    <div class="modal-body help-body">
      <h3 class="help-h3">${d("sprout",18)} เริ่มต้นใน 6 ขั้น</h3>
      <div class="help-step-list">${r}</div>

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
        <button class="btn ${k.helpResetArmed?"btn-danger":"btn-ghost"} btn-md reset-btn" data-action="help-reset">
          ${k.helpResetArmed?`${d("trash",16)} กดอีกครั้งเพื่อล้างเซฟจริง ๆ`:`${d("refresh",16)} เริ่มเกมใหม่`}
        </button>
      </div>
    </div>`}function Zi(){const e=_.filter(n=>(f.seeds[n.id]??0)>0),o=_.filter(n=>(f.produce[n.id]??0)>0),t=He.filter(n=>(f.items[n.id]??0)>0),r=(n,h,$,u)=>`<section class="bag-section">
      <div class="bag-title"><b>${d(h,17)} ${n}</b><span>${$}</span></div>
      ${u}
    </section>`,i=e.length?`<div class="bag-grid">${e.map(n=>{const h=f.seeds[n.id]??0;return`<div class="bag-item"><span class="bag-art cat-${n.category}">${A(n.id,44)}</span><div class="bag-text"><b>${n.name}</b><span>${n.category==="garden"?"พืชสวน":"พืชผสม"} · โต ${n.growSec} วิ</span></div><span class="bag-qty">×${h}</span></div>`}).join("")}</div>`:`<p class="bag-empty">${d("info",14)} ไม่มีเมล็ดในกระเป๋าเลย</p>`,s=o.length?`<div class="bag-grid">${o.map(n=>{const h=f.produce[n.id]??0;return`<div class="bag-item"><span class="bag-art cat-${n.category}">${A(n.id,44)}</span><div class="bag-text"><b>${n.name}</b><span>ขายได้ ${n.sell} เหรียญ/ชิ้น</span></div><span class="bag-qty">×${h}</span></div>`}).join("")}</div>`:`<p class="bag-empty">${d("info",14)} ยังไม่มีผลผลิต — เก็บเกี่ยวก่อนแล้วค่อยมาดูใหม่นะ</p>`,l=t.length?`<div class="bag-grid">${t.map(n=>{const h=f.items[n.id]??0,$=n.kind==="theme"&&f.outfit.unlockedThemes.includes(n.id);return`<div class="bag-item"><span class="bag-art cat-item">${ie(n.id,44)}</span><div class="bag-text"><b>${n.name}</b><span>${n.short}${$?" · ใส่ตัวได้แล้ว":" · ใช้ตอนปลูก"}</span></div><span class="bag-qty">×${h}</span></div>`}).join("")}</div>`:`<p class="bag-empty">${d("info",14)} ยังไม่มีของวิเศษหรือไอเทมธีม — ลองสุ่มตู้หรือแวะร้านพ่อค้าเร่ดูสิ</p>`;return`${re("กระเป๋าเดินทาง","bag","กระเป๋าของน้องต้นกล้า","ดูเมล็ด ผลผลิต และไอเทมประกอบที่มีอยู่ทั้งหมด · เมล็ดกับของจะถูกใช้ตอนปลูก",`<span class="head-chip">${d("bag",15)} เมล็ด ${go()} · ผลผลิต ${je(f).count}</span>`)}
    <div class="modal-body bag-body">
      ${r("เมล็ดพันธุ์","bag",`${e.reduce((n,h)=>n+(f.seeds[h.id]??0),0)} เมล็ด`,i)}
      ${r("ผลผลิตในตะกร้า","basket",`${je(f).count} ชิ้น · มูลค่า ${je(f).value} เหรียญ`,s)}
      ${r("ของวิเศษ & ไอเทมธีม","sparkle",`${t.reduce((n,h)=>n+(f.items[h.id]??0),0)} ชิ้น`,l)}
      <p class="merchant-note">${d("info",14)} เมล็ดพืชสมมุติไม่ได้อยู่ในกระเป๋า เพราะได้จากการปลูกเมล็ดฐานพร้อมใส่ไอเทมธีมตอนปลูกแทน</p>
      <div class="bag-actions">
        <button class="btn btn-primary btn-md" data-action="open" data-modal="gacha">${d("capsule",18)} ไปตู้แคปซูล</button>
        <button class="btn btn-ghost btn-md" data-action="close-modal">ปิดกระเป๋า</button>
      </div>
    </div>`}function Ve(){const e=H("#overlayRoot");if(!e)return;const o=k.discoveryQueue[0];if(!o){e.innerHTML="";return}const t=C[o.cropId];if(!t){k.discoveryQueue.shift(),Ve();return}const r=o.unlockedTheme?V[o.unlockedTheme]:null,i=k.discoveryQueue.length-1;e.innerHTML=`<div class="discovery-backdrop">
    <div class="discovery-card cat-${t.category}" role="dialog" aria-modal="true" aria-label="ค้นพบ ${Te(t.name)}">
      <div class="discovery-rays" aria-hidden="true"></div>
      <div class="discovery-inner">
        <div class="disc-eyebrow">${d("sparkle",17)} ค้นพบพืชใหม่! ${d("sparkle",17)}</div>
        <div class="disc-art-wrap">
          <div class="disc-art cat-${t.category}">${A(t.id,170)}</div>
        </div>
        <h2>${t.name}</h2>
        <div class="disc-rarity">${me(t.rarity)}${Lt(t.rarity,17)}<span class="disc-cat">${Le[t.category].name}</span></div>
        <p class="disc-flavor">“${t.flavor}”</p>
        <div class="disc-recipe">${d("sparkle",15)} <span>${lt(t)}</span></div>
        ${r?`<div class="disc-unlock">
          <span class="disc-unlock-art">${ie(r.id,56)}</span>
          <div><b>ปลดล็อกไอเทมธีม!</b><span>${r.name} — ใส่ได้แล้วในห้องแต่งตัว</span></div>
          <span class="disc-unlock-check">${d("check",18)}</span>
        </div>`:""}
        ${t.note?`<p class="disc-note">${d("info",14)} ${t.note}</p>`:""}
        <div class="disc-progress">${d("book",15)} สมุดสะสม <b>${f.discovered.length}/24</b> ชนิดแล้ว</div>
        <button class="btn btn-primary btn-lg disc-btn" data-action="discovery-next">${i>0?`ดูอันต่อไป (อีก ${i} ชนิด)`:"เจ๋งเลย!"} ${d("arrowRight",18)}</button>
      </div>
    </div>
  </div>`,requestAnimationFrame(()=>e.querySelector(".disc-btn")?.focus({preventScroll:!0}))}function Pt(){if(yo(f).length===0){b.sfx("click"),f.plots.some(o=>o.cropId)?I("ตอนนี้ต้นไม้กำลังโตชุ่มฉ่ำ ไม่มีต้นไหนหิวน้ำเลย",{kind:"info",icon:"drop"}):I("ยังไม่มีต้นไม้ในแปลง เริ่มจากคลิกแปลงว่างแล้วปลูกก่อนนะ",{kind:"info",icon:"sprout"});return}const e=_r(f,Date.now());e<=0||(q(f),b.sfx("water"),I(`รดน้ำให้ ${e} ต้นแล้ว! ชุ่มฉ่ำกันถ้วนหน้า`,{kind:"success",icon:"drop",ms:2200}),R())}function Co(e,o){const t=e.outcomes;if(!t.length)return;q(f),R();const r=new Map,i=new Map;let s=0;for(const $ of t){r.set($.cropName,(r.get($.cropName)??0)+$.count),$.seedRefund&&(s+=1);for(const u of $.mutations)i.set(u,(i.get(u)??0)+1)}const l=[...r.entries()].map(([$,u])=>`${$}×${u}`).join(", "),n=t.length>1?`เก็บเกี่ยว ${t.length} ชนิด: `:"";if(b.sfx("harvest"),o){const $=o.left+o.width/2,u=o.top+o.height*.36;Ae($,u,`+${t[0].count} ${t[0].cropName}`,"float-harvest"),t[0].seedRefund&&Ae($+34,u+28,"+1 เมล็ด","float-seed")}I(`${n}${l}${s?` · คืนเมล็ด +${s}`:""}`,{kind:"success",icon:"basket",ms:3300}),i.size&&I(`กลายพันธุ์สำเร็จ! ได้เมล็ด ${[...i.entries()].map(([$,u])=>`${C[$]?.name??$}×${u}`).join(", ")}`,{kind:"reward",icon:"sparkle",ms:4200});const h=k.discoveryQueue.length>0;for(const $ of t)$.firstDiscovery&&k.discoveryQueue.push({cropId:$.cropId,unlockedTheme:$.unlockedTheme});k.discoveryQueue.length&&(Ve(),h||window.setTimeout(()=>{k.discoveryQueue.length&&b.sfx("discovery")},300))}function Dt(){const e=Yr(f,Date.now());if(!e.outcomes.length){b.sfx("click"),f.plots.some(o=>o.cropId)?I("ยังไม่มีต้นไหนสุกเลย อีกนิดนึงนะ รดน้ำให้ครบ 2 ครั้งแล้วรอต่อได้เลย",{kind:"info",icon:"clock"}):I("ยังไม่มีต้นไม้ให้เก็บ เริ่มจากปลูกก่อนเลย!",{kind:"info",icon:"sprout"});return}Co(e)}function Lo(){k.discoveryQueue.length&&(k.discoveryQueue.shift(),k.discoveryQueue.length?(b.sfx("discovery"),Ve()):(Ve(),b.sfx("success"),R()))}function Si(e){if(k.gacha.rolling)return;const o=e===1?fe:he;if(f.coins<o){b.sfx("error"),I(`เหรียญไม่พอ ต้องใช้ ${o} เหรียญ (มีอยู่ ${f.coins}) — ลองขายผลผลิตหรือทำตามไกด์ก่อนนะ`,{kind:"error",ms:3e3});return}const t=Jr(f,e,Math.random);if(!t.ok){b.sfx("error"),I(t.reason,{kind:"error"});return}q(f),k.gacha.rolling=!0,k.gacha.results=null,k.gacha.mode=e,k.gacha.cost=t.cost,Xe(),R(),S();const r=t.results;Ie=window.setTimeout(()=>{if(Ie=null,k.activeModal!=="gacha"||!k.gacha.rolling)return;k.gacha.rolling=!1,k.gacha.results=r,Zt(),S();let i=0;for(const l of r)l.tier>i&&(i=l.tier);const s=r.some(l=>l.guaranteed);i===3?(b.sfx("legend"),Re(48),I("สุดยอด! ได้ของระดับตำนาน!",{kind:"reward",icon:"star",ms:3400})):i>=2?(b.sfx("gacha"),Re(28)):(b.sfx("gacha"),s&&Re(20))},e===10?1150:850)}function tt(e,o){let t=0,r=0;if(e===null){for(const l of _){const n=f.produce[l.id]??0;if(n<=0)continue;const h=Ot(f,l.id,n);h.ok&&(t+=h.sold,r+=h.total)}if(t<=0){b.sfx("error"),I("ยังไม่มีผลผลิตให้ขายเลย ปลูกแล้วรอเก็บเกี่ยวก่อนนะ",{kind:"error"});return}}else{const l=f.produce[e]??0,n=Ot(f,e,o?l:1);if(!n.ok){b.sfx("error"),I(n.reason,{kind:"error"});return}t=n.sold,r=n.total}q(f),b.sfx("coin"),R(),k.activeModal&&S(),nt(r);const i=e?C[e]?.name??"":"",s=e?`ขาย${i} ${t} ชิ้น`:`ขายผลผลิต ${t} ชิ้น`;I(`${s} ได้ +${r} เหรียญ!`,{kind:"success",icon:"coin",ms:2300})}function Ti(e){["plant","gacha","machine","merchant","sell","collection","wardrobe","help","bag"].includes(e)&&ce(e)}function Ai(e,o){switch(e){case"open":Ti(o.dataset.modal??"");return;case"close-modal":St();return;case"toggle-music":{f.musicOn=!f.musicOn,b.setMusic(f.musicOn),q(f),b.sfx("click"),Zt(),Mo(),I(f.musicOn?"เปิดเพลงค่ายกลางคืนแล้ว ♪":"ปิดเสียงแล้ว",{kind:"info",icon:f.musicOn?"soundOn":"soundOff",ms:1600});return}case"guide-hide":f.guide.hidden=!0,q(f),b.sfx("click"),ct(),I("ซ่อนไกด์ไว้แล้ว กด “แสดงไกด์” ในการ์ดซ้ายมือได้ตลอดนะ",{kind:"info",ms:2200});return;case"guide-show":f.guide.hidden=!1,q(f),b.sfx("click"),ct();return;case"guide-step":{const t=o.dataset.step;if(t==="planted"){const r=f.plots.findIndex(i=>!i.cropId);if(r<0){b.sfx("error"),I("แปลงเต็มทั้ง 8 ช่องแล้ว! เก็บเกี่ยวหรือรอต้นเดิมก่อนนะ",{kind:"info",icon:"sprout"});return}if(!It().length){b.sfx("click"),I("ไม่มีเมล็ดในกระเป๋าแล้ว ไปสุ่มตู้แคปซูลหรือแวะร้านพ่อค้าเร่ก่อนนะ",{kind:"info",icon:"capsule"}),ce("gacha");return}ce("plant",r)}else t==="watered"?Pt():t==="harvested"?Dt():t==="sold"?ce("sell"):t==="gacha"?ce("gacha"):t==="collection"&&ce("collection");return}case"plot":{const t=Number(o.dataset.index),r=f.plots[t];if(!r)return;const i=Date.now(),s=o.getBoundingClientRect();if(!r.cropId){ce("plant",t);return}if(P(r)){const n=Nr(f,t,i);n.outcomes.length&&Co(n,s);return}if(ye(r)){const n=ho(f,t,i);if(!n.ok){b.sfx("error"),I(n.reason,{kind:"error"});return}q(f),b.sfx("water");const h=C[n.cropId]?.name??"ต้นไม้";I(`${h} ได้ดื่มน้ำแล้ว! (${n.waterCount}/2)`,{kind:"success",icon:"drop",ms:1800}),Ae(s.left+s.width/2,s.top+54,"+ น้ำ","float-water"),R();return}b.sfx("click");const l=C[r.cropId];I(`${l?.name??"ต้นไม้"} กำลังโต (${Math.round(Ue(r)*100)}%) — เหลืออีก ${Ft(r)} วิ`,{kind:"info",icon:"clock",ms:1700});return}case"water-all":Pt();return;case"harvest-all":Dt();return;case"discovery-next":Lo();return;case"plant-pick-seed":k.plant.seedId=o.dataset.seed??null,k.plant.itemId=null,b.sfx("click"),S();return;case"plant-pick-item":{const t=o.dataset.item??null;k.plant.itemId=k.plant.itemId===t?null:t,b.sfx("click"),S();return}case"plant-confirm":{const{plotIndex:t,seedId:r,itemId:i}=k.plant;if(!r){b.sfx("error"),I("เลือกเมล็ดที่จะปลูกก่อนนะ",{kind:"error"});return}const s=Pr(f,t,r,i,Date.now());if(!s.ok){b.sfx("error"),I(s.reason,{kind:"error"}),S();return}const l=C[s.finalId];q(f),k.activeModal=null,k.helpResetArmed=!1,H("#modalRoot").innerHTML="",b.sfx("plant"),R();const n=document.querySelector(`.plot[data-index="${t}"]`);if(n){const h=n.getBoundingClientRect();Ae(h.left+h.width/2,h.top+56,`${l.name} ลงดินแล้ว!`,"float-plant")}I(`ปลูกลงแปลงที่ ${t+1} แล้ว! ${s.usedItem?`ใช้ ${V[s.usedItem]?.name} → จะได้ ${l.name}`:"อย่าลืมคลิกต้นไม้เพื่อรดน้ำครั้งแรกด้วยนะ"}`,{kind:"success",icon:"sprout",ms:2600});return}case"gacha-pull":{const t=o.dataset.mode==="10"?10:1;Si(t);return}case"machine-slot":{const t=o.dataset.slot==="b"?"b":"a";k.machine.active=t,b.sfx("click"),S();return}case"machine-pick-seed":{const t=o.dataset.seed??"",r=C[t];if(!r||r.category==="mascot")return;if((f.seeds[t]??0)<1){b.sfx("error"),I("เมล็ดนี้หมดแล้ว รอเก็บเกี่ยวหรือไปสุ่มเพิ่มนะ",{kind:"error"}),S();return}const i=k.machine;i.result=null,i.active==="a"?(i.a=t,i.b||(i.active="b")):(i.b=t,i.a||(i.active="a")),b.sfx("click"),S();return}case"machine-reset":k.machine.a=null,k.machine.b=null,k.machine.active="a",k.machine.result=null,b.sfx("click"),S();return;case"machine-combine":{const t=k.machine,r=ti(f,t.a,t.b);if(!r.ok){b.sfx("error"),I(r.reason,{kind:"error",ms:2400});return}const i=C[r.resultId];t.a=null,t.b=null,t.active="a",t.result=r.resultId,q(f),b.sfx("craft"),Re(16),R(),S(),I(`ผสมสำเร็จ! ได้เมล็ด${i.name} ×1 ใส่กระเป๋าแล้ว`,{kind:"reward",icon:"sparkle",ms:3e3});return}case"merchant-buy":{const t=Number(o.dataset.slot),r=Date.now(),i=J(r);if(i!==k.merchantCycle){k.merchantCycle=i,b.sfx("error"),I("พ่อค้าเปลี่ยนของรอบใหม่แล้ว! ลองเลือกของรอบใหม่อีกครั้งนะ",{kind:"info",icon:"refresh"}),R(),S();return}const s=ei(f,i,t,r);if(!s.ok){b.sfx("error"),I(s.reason,{kind:"error"}),s.reason.includes("รอบใหม่")&&(R(),S());return}const l=s.offer,n=l.kind==="seed"?`เมล็ด${C[l.id]?.name??l.id}`:V[l.id]?.name??l.id;q(f),R(),S(),b.sfx("buy"),nt(-l.price),I(`ซื้อ${n} ×${l.qty} สำเร็จ! ของอยู่ในกระเป๋าแล้ว`,{kind:"success",icon:"cart",ms:2400});return}case"sell-one":tt(o.dataset.crop??null,!1);return;case"sell-all-one":tt(o.dataset.crop??null,!0);return;case"sell-all":tt(null,!0);return;case"collection-tab":{const t=o.dataset.tab;if(t!=="all"&&t!=="garden"&&t!=="hybrid"&&t!=="mascot")return;k.collection.tab=t;const r=t==="all"?_:Ge[t],i=C[k.collection.selectedId];if(!i||t!=="all"&&i.category!==t){const s=r.find(l=>f.discovered.includes(l.id));k.collection.selectedId=(s??r[0]).id}b.sfx("click"),S();return}case"collection-select":{const t=o.dataset.crop??"";if(!C[t])return;k.collection.selectedId=t,b.sfx("click"),S();return}case"wardrobe-tab":{const t=o.dataset.tab;if(t!=="outfits"&&t!=="look"&&t!=="themes")return;k.wardrobe.tab=t,b.sfx("click"),S();return}case"outfit-equip":{const t=o.dataset.outfit??"",r=ri(f,t);if(!r.ok){b.sfx("error"),I(r.reason,{kind:"error"});return}q(f),b.sfx("success"),I(`เปลี่ยนเป็น ${oe[t]?.name??"ชุดใหม่"} แล้ว!`,{kind:"success",icon:"hanger",ms:1800}),R(),S();return}case"outfit-buy":{const t=o.dataset.outfit??"",r=oe[t],i=oi(f,t);if(!i.ok){b.sfx("error"),I(i.reason,{kind:"error"});return}q(f),R(),S(),b.sfx("buy"),nt(-(r?.price??0)),I(`ซื้อและสวม ${r?.name??"ชุดใหม่"} เรียบร้อย! หล่อเลย`,{kind:"success",icon:"hanger",ms:2400});return}case"look-set":{const t=o.dataset.field,r=Number(o.dataset.value);if(t!=="skin"&&t!=="hair"&&t!=="hairstyle"&&t!=="shirt"||!Number.isFinite(r))return;ii(f,t,r),q(f),b.sfx("click"),wo(),S();return}case"theme-equip":{const t=o.dataset.item??"",r=Vt(f,t);if(!r.ok){b.sfx("error"),I(r.reason,{kind:"error"});return}q(f),b.sfx("success"),I(`สวม ${V[t]?.name??"ไอเทมธีม"} แล้ว! เท่ไม่ไหว`,{kind:"success",icon:"hanger",ms:2e3}),R(),S();return}case"theme-unequip":{Vt(f,null),q(f),b.sfx("click"),R(),S();return}case"help-reset":{if(!k.helpResetArmed){k.helpResetArmed=!0,b.sfx("click"),S();return}Xe(),f=fo(Date.now()),k.activeModal=null,k.plant={plotIndex:0,seedId:null,itemId:null},k.gacha={results:null,cost:0,rolling:!1,mode:1},k.machine={a:null,b:null,active:"a",result:null},k.collection={tab:"all",selectedId:"carrot"},k.wardrobe={tab:"outfits"},k.helpResetArmed=!1,k.discoveryQueue=[],k.merchantCycle=J(),Be=0,_e=k.merchantCycle,q(f),b.musicOn=f.musicOn,b.setMusic(f.musicOn),H("#modalRoot").innerHTML="",H("#overlayRoot").innerHTML="",b.sfx("open"),R(),I("เริ่มเกมใหม่เรียบร้อย! ขอให้สนุกกับสวนรอบใหม่นะ",{kind:"success",icon:"sprout",ms:3200});return}default:return}}document.addEventListener("click",e=>{const o=e.target;if(!o)return;const t=o.closest(".modal-backdrop");if(t&&o===t){b.unlock(),St();return}const r=o.closest("[data-action]");r&&(r instanceof HTMLButtonElement&&r.disabled||(b.unlock(),Ai(r.dataset.action??"",r)))});document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(k.discoveryQueue.length){e.preventDefault(),Lo();return}k.activeModal&&(e.preventDefault(),St())}});window.addEventListener("beforeunload",()=>{q(f)});document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&q(f)});let _e=J();function Hi(){const e=Date.now(),o=f.plots.map(l=>({sig:l.cropId?`${l.cropId}|${st(l)}|${P(l)?1:0}|${ye(l)?1:0}`:"empty",ripe:P(l)})),{thirst:t}=po(f,e);let r=!1;const i=[];if(f.plots.forEach((l,n)=>{if(!l.cropId)return;`${l.cropId}|${st(l)}|${P(l)?1:0}|${ye(l)?1:0}`!==o[n].sig&&(r=!0),!o[n].ripe&&P(l)&&i.push(n)}),r?bo():f.plots.forEach((l,n)=>{if(!l.cropId)return;const h=document.querySelector(`[data-progress="${n}"]`);h&&(h.style.width=`${Math.round(Ue(l)*100)}%`);const $=document.querySelector(`[data-time="${n}"]`);$&&($.textContent=`${Ft(l)} วิ`)}),t.length)if(t.length===1){const l=f.plots[t[0]].cropId?C[f.plots[t[0]].cropId]:null;I(`ต้น${l?.name??"ไม้"}หิวน้ำแล้ว! คลิกที่ต้นไม้เพื่อรดน้ำได้เลย`,{kind:"info",icon:"drop",ms:2400})}else I(`มี ${t.length} ต้นหิวน้ำแล้ว! กด “รดน้ำทั้งหมด” ได้เลย`,{kind:"info",icon:"drop",ms:2500});if(i.length)if(b.sfx("harvest"),i.length===1){const l=f.plots[i[0]].cropId?C[f.plots[i[0]].cropId]:null;I(`ต้น${l?.name??"ไม้"}สุกแล้ว! คลิกที่ต้นไม้หรือกด “เก็บทั้งหมด” ได้เลย`,{kind:"reward",icon:"basket",ms:2800})}else I(`${i.length} ต้นสุกแล้ว! พร้อมเก็บเกี่ยวกันเลย`,{kind:"reward",icon:"basket",ms:2800});const s=J(e);if(s!==_e)_e=s,k.merchantCycle=s,xo(),k.activeModal==="merchant"&&S(),I("พ่อค้าเร่เปลี่ยนของรอบใหม่แล้ว! แวะไปดูได้เลย",{kind:"info",icon:"cart",ms:3e3});else{const l=jt(vt(e)),n=H("#menuMerchantTimer");if(n&&(n.textContent=l),k.activeModal==="merchant"){const h=H("#merchantCountdown"),$=H("#merchantCountdownInline");h&&(h.textContent=l),$&&($.textContent=l)}}Be+=1,Be>=20&&(Be=0,q(f))}R();_e=J();window.setInterval(Hi,250);!f.guide.planted&&f.stats.planted===0&&window.setTimeout(()=>{!k.activeModal&&!k.discoveryQueue.length&&I("ยินดีต้อนรับสู่ Grow Everything! เริ่มจากคลิกแปลงที่ 1 แล้วเลือกเมล็ดลงดินได้เลย",{kind:"info",icon:"sprout",ms:4200})},450);
