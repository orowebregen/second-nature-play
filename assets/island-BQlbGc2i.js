import{e as L,A as s1,E as i1,c as d1,L as c1}from"./procedural-DIuKrph8.js";import{f as e1,r as f1,a as u1}from"./where-left-BdeTjxNi.js";function p1(e){return e.searchParams.get("study")==="1"||e.pathname.endsWith("/Second-Nature-Playtest.html")}function L1(e,n){const l=e.flight??{},t=n.flight??{},a=[];function c(s={},i={},f,Z){Object.keys(i).some($=>s[$]!==i[$])?a.push(f):Object.keys(s).some($=>!i[$])&&a.push(Z)}for(const[s,i]of(t.gardens??[]).entries()){const f=l.gardens?.[s]??{};c(f.beds,i.beds,"plant","lift"),c(f.works,i.works,"build","remove"),i.best&&!f.best&&a.push("link"),i.orchid&&!f.orchid&&a.push("orchid"),i.pollinated&&!f.pollinated&&a.push("pollinate"),i.nursery&&!f.nursery&&a.push("nursery"),i.last>(f.last??-1)&&a.push("harvest")}t.lines?.some((s,i)=>JSON.stringify(s)!==JSON.stringify(l.lines?.[i]))&&a.push("cable"),t.rain?.records?.some((s,i)=>JSON.stringify(s?.plan??{})!==JSON.stringify(l.rain?.records?.[i]?.plan??{}))&&a.push("rain"),t.tide?.visits?.some((s,i)=>s>(l.tide?.visits?.[i]??0))&&a.push("voyage"),t.orchard?.some((s,i)=>s&&s!==l.orchard?.[i])&&a.push("orchard"),t.refuge?.plans?.some((s,i)=>JSON.stringify(s)!==JSON.stringify(l.refuge?.plans?.[i]??{}))&&a.push("habitat"),t.refuge?.records?.some((s,i)=>s&&!l.refuge?.records?.[i])&&a.push("homecoming");for(const[s,i]of(t.districts??[]).entries()){if(!i)continue;const f=l.districts?.[s];i.ribbon&&!f?.ribbon?a.push("ice-run"):(f?.awards??0)!==i.awards?a.push("welcome"):(f?.grid!==i.grid||f?.name!==i.name||f?.style!==i.style||f?.theme!==i.theme)&&a.push("design")}if((t.future?.log.length??0)>(l.future?.log.length??0)&&a.push(t.future.log.length===8?"second-storm":"river-season"),(t.supper?.hosted??0)>(l.supper?.hosted??0)?a.push("supper"):(t.supper?.lights.length??0)>(l.supper?.lights.length??0)&&a.push("lantern"),t.supper?.grant!=null&&t.supper.grant!==l.supper?.grant&&a.push("fund"),t.nest){const s=t.nest,i=l.nest;s.name!=null&&i?.name==null&&a.push("name-friend"),s.round>(i?.round??0)&&a.push("moon-trail"),s.album!==(i?.album??0)&&a.push("read-note"),s.sapling!=null&&i?.sapling==null&&a.push("wild-fig")}t.town?.hatched&&!l.town?.hatched?a.push("hatch"):t.town&&["nest","cleared","lamps"].some(s=>t.town[s]!==(l.town?.[s]??{nest:!1,cleared:0,lamps:5}[s]))&&a.push("shore");const d=t.harbor,h=l.harbor;return d&&(d.trips>(h?.trips??0)?a.push("landfall"):d.moves.length>(h?.moves.length??0)&&a.push("sail"),d.promise&&!h?.promise&&a.push("pledge"),d.hire&&!h?.hire&&a.push("employ"),d.shops!==(h?.shops??0)&&a.push("invest")),n.season>(e.season??0)&&a.push("season"),a}const W="second-nature/playtest/1",Q="sn:playtest:v1",o1=["market-open","market-settle","market-replay","market-edit"],h1=[...o1,"habitat","homecoming","shore","hatch","design","welcome","ice-run","river-season","second-storm","supper","lantern","fund","name-friend","moon-trail","read-note","wild-fig","landfall","sail","pledge","employ","invest","plant","lift","link","orchid","pollinate","nursery","harvest","build","remove","cable","rain","voyage","orchard","season"];function g1(e,n,l){if(!["human","test"].includes(e))return null;const t=n?"test":e;return l&&l!==t?null:t}function m1(e,n,l){return e?n==="reload"?"reload":n==="navigate"&&!l?"reopen":"history":"first"}function t1(e){const n=t=>Number.isSafeInteger(t)&&t>=0;if(e?.format!==W||!["human","test"].includes(e.kind)||typeof e.code!="string"||!/^[A-Z2-9]{6}$/.test(e.code)||!Array.isArray(e.sessions))return null;const l=[];for(const t of e.sessions){if(!["first","reload","history","reopen"].includes(t?.visit)||![null,"own","asked"].includes(t.reason)||typeof t.inWindow!="boolean"||!n(t.hoursSinceStart)||!n(t.activeSeconds)||!Array.isArray(t.events)||!Array.isArray(t.responses))return null;const a=[],c=[];for(const d of t.events){if(!n(d?.at)||!h1.includes(d.action))return null;a.push({at:d.at,action:d.action})}for(const d of t.responses){if(!n(d?.at)||!n(d.eventCount)||d.eventCount>a.length||![null,1,2,3,4,5,6,7].includes(d.enjoyment)||![null,"yes","maybe","no"].includes(d.returnIntent)||!["continue","stop"].includes(d.choice))return null;c.push({at:d.at,eventCount:d.eventCount,choice:d.choice,returnIntent:d.returnIntent,enjoyment:d.enjoyment})}l.push({visit:t.visit,inWindow:t.inWindow,reason:t.reason,activeSeconds:t.activeSeconds,hoursSinceStart:t.hoursSinceStart,events:a,responses:c})}return{format:W,code:e.code,kind:e.kind,sessions:l}}const p=(e,n,l="")=>L("button",{type:"button",class:l,onclick:n},e),m=e=>L("p",{},e),n1=(...e)=>L("div",{class:"joy-actions"},e);function q(e,n,l){return L("fieldset",{},[L("legend",{},n),L("div",{class:"joy-options"},l.map(([t,a])=>L("label",{},[L("input",{type:"radio",name:e,value:t}),L("span",{},a)]))),e==="enjoyment"?L("div",{class:"joy-range"},[L("span",{},"Not at all"),L("span",{},"Very much")]):null])}function y1(){const e="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";return Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>e[n%e.length]).join("")}function Q1(){if(!document.documentElement.hasAttribute("data-playtest")&&!p1(new URL(location.href)))return()=>{};const e=L("dialog",{class:"joy-panel","aria-labelledby":"joy-title"}),n=p("Playtest",()=>c?J():C());n.id="joy-trigger",n.setAttribute("aria-label","Playtest"),n.setAttribute("aria-haspopup","dialog"),document.body.append(e);let l=null,t=null,a=null,c=!1,d,h,s,i,f=0,Z=!1,$=!0;const F=new AbortController,w=(r,u,b)=>r.addEventListener(u,b,{signal:F.signal}),I=r=>e.querySelector('input[name="'+r+'"]:checked')?.value??null,a1=performance.getEntriesByType("navigation")[0]?.type;try{l=localStorage.getItem(Q);const r=JSON.parse(l),u=t1(r);if(u&&Number.isSafeInteger(r.startedAt)){t={...u,startedAt:r.startedAt};try{$=sessionStorage.getItem(Q)===t.code}catch{}}}catch{Z=!0}const N=m1(!!t,a1,$),O=new MutationObserver(x),U=new MutationObserver(x);function x(){if(!a)return;const r=[...document.querySelectorAll("dialog[open]:not(.joy-panel)")].at(-1),u=r??document.body;n.parentElement!==u&&(O.disconnect(),u.append(n),r&&O.observe(r,{childList:!0}))}function y(r,...u){e.replaceChildren(L("h2",{id:"joy-title",tabindex:"-1"},r),...u.filter(Boolean)),e.open||e.showModal(),e.scrollTop=0,e.firstChild.focus({preventScroll:!0})}e.onkeydown=n.onkeydown=r=>r.stopPropagation(),n.onpointerdown=r=>r.stopPropagation();function S(){c=!1,clearInterval(h),document.body.removeAttribute("data-joy-recording"),d=null,a&&(n.textContent="Playtest · View report")}function g(){S(),F.abort(),U.disconnect(),O.disconnect(),document.body.removeAttribute("data-joy"),n.remove(),e.close(),e.remove()}function R(){S(),t=a=null,n.remove(),document.body.removeAttribute("data-joy"),y("Playtest closed",m("The report changed in another tab. Reopen the playtest to see the latest copy."),p("Play without recording",g))}function k(){try{if(localStorage.getItem(Q)!==l)return R();const r=JSON.stringify(t);return r!==l&&localStorage.setItem(Q,r),l=r,!0}catch{S(),y("Recording stopped",m("This browser could not save your report. Download a copy before closing."),p("Download JSON",X),p("Play without recording",g))}}function D(){if(Z||l&&!t){y("Playtest unavailable",m("This browser could not open a playtest report. You can still play the island."),p("Play without recording",g));return}if(navigator.webdriver&&t?.kind==="human"){y("Practice needs a separate browser",m("This browser already has a participant report. Automated play cannot use it."),p("Play without recording",g));return}const r=t?.kind==="test";y(t?"Return to the playtest?":"Join the playtest?",m("Play as long as you like. This browser keeps a random code, game decisions, active time, visits and optional answers. Nothing is sent automatically."),m("Use Playtest at any time to give feedback, stop recording, download or erase your report."),t?L("strong",{},(r?"Practice run · ":"Participant · ")+t.code):navigator.webdriver?L("strong",{},"Automated browser · Practice only"):null,N==="reopen"?q("reason","What brought you back? (optional)",[["own","On my own"],["asked","Someone asked me"]]):null,p(t?r?"Resume practice":"Resume playtest":"Join playtest",()=>Y(t?.kind??"human")),p("Play without recording",g),t?p("View report",C,"joy-link"):p("Practice run",()=>Y("test"),"joy-link"))}function Y(r){const u=g1(r,navigator.webdriver,t?.kind);if(!u)return g();t??={format:W,code:y1(),kind:u,startedAt:Date.now(),sessions:[]};const b=Math.max(0,(Date.now()-t.startedAt)/36e5);if(a={visit:N,reason:I("reason"),hoursSinceStart:Math.floor(b),inWindow:N==="reopen"&&b>=18&&b<=48,activeSeconds:0,events:[],responses:[]},t.sessions.push(a),!!k()){try{sessionStorage.setItem(Q,t.code)}catch{}e.close(),d=_(),c=!0,document.body.setAttribute("data-joy-recording",""),document.body.setAttribute("data-joy",""),n.textContent=(u==="test"?"Practice":"Recording")+" · "+t.code+"     Playtest",x(),U.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["open"]}),i=s=performance.now(),w(document,"sn:frontier",l1),w(document,"sn:study",v=>{o1.includes(v.detail)&&G([v.detail])});for(const v of["pointerdown","keydown","click"])w(document,v,z=>{c&&!e.open&&z.target!==n&&!e.contains(z.target)&&(T(),s=i)});w(document,"visibilitychange",()=>{document.hidden?A():i=performance.now()}),w(window,"pagehide",()=>{document.hidden||A()}),h=setInterval(()=>{document.hidden||A()},15e3)}}function T(){const r=performance.now();f+=Math.max(0,Math.min(r,s+3e4)-i),i=r,a.activeSeconds=Math.floor(f/1e3)}function A(){!c||e.open||(T(),k())}function _(){try{return JSON.parse(localStorage.getItem("sn:frontier"))??{}}catch{return{}}}function l1(){if(!c)return;const r=_();if(!e.open&&!document.hidden)try{G(L1(d,r))}catch{}d=r}function G(r){if(!(!c||document.hidden||e.open||!r.length)){T();for(const u of r)a.events.push({action:u,at:a.activeSeconds});k()}}let E=[];function J(){if(A(),!!c){y("How was your time here?",m("Both questions are optional. Either choice below saves your answers."),q("enjoyment","How much did you enjoy playing?",[1,2,3,4,5,6,7].map(r=>[r,String(r)])),q("intent","Would you choose to play again?",[["yes","Yes"],["maybe","Maybe"],["no","No"]]),n1(p("Continue playing",()=>K("continue")),p("Finish playtest",()=>K("stop"))),p("View report",()=>{E=[...e.querySelectorAll("input:checked")].map(r=>[r.name,r.value]),C()},"joy-link"));for(const[r,u]of E){const b=[...e.querySelectorAll("input")].find(v=>v.name===r&&v.value===u);b&&(b.checked=!0)}E=[]}}function B(){i=performance.now(),e.close()}function K(r){a.responses.push({at:a.activeSeconds,eventCount:a.events.length,choice:r,enjoyment:Number(I("enjoyment"))||null,returnIntent:I("intent")}),k()&&(r==="continue"?B():(S(),C()))}function X(){const r=new Blob([JSON.stringify(t1(t),null,2)],{type:"application/json"}),u=URL.createObjectURL(r);L("a",{href:u,download:"Second-Nature-"+t.code+".json"}).click(),setTimeout(()=>URL.revokeObjectURL(u),3e4)}function C(){const r=t.sessions.length;y(c||!a?"Playtest report":"Recording stopped",L("strong",{},(t.kind==="test"?"Practice run · ":"Participant · ")+t.code),m(r+(r===1?" session":" sessions")+" on this browser. You decide whether to share the file or code."),p("Download JSON",X),p(c?"Back to feedback":a?"Close":"Back",c?J:a?B:D),p("Erase playtest data",()=>{y("Erase your playtest?",m("This removes all local playtest sessions. Your game progress and any downloaded copies will stay."),n1(p("Keep report",C),p("Erase now",r1,"joy-erase")))},"joy-link"))}function r1(){S();try{if(localStorage.getItem(Q)!==l)return R();localStorage.removeItem(Q);try{sessionStorage.removeItem(Q)}catch{}g()}catch{y("Could not erase the report",m("This browser blocked access to saved data."),p("Close",g))}}return e.oncancel=r=>{r.preventDefault(),a?c&&!e.querySelector("fieldset")?J():B():g()},w(window,"storage",r=>{(r.key===Q||r.key===null)&&R()}),D(),g}const P=(e,n)=>`<path fill="${e}" d="${n}"/>`,M=(e,n,l,t,a=0)=>`<g transform="translate(${e} ${n}) rotate(${a}) scale(${l})">${t}</g>`,o=(e,n,l,t,a)=>M(n,l,t,`<use href="#sn-${e}"/>`,a),V=(e,n)=>Array.from({length:e},(l,t)=>n(t)).join("");function H(e,n,l=!1){const t=l?"radialGradient":"linearGradient";return`<${t} id="sn-${e}" ${l?"":'x1="0" x2="0" y1="0" y2="1"'}>${n.map(([a,c,d=1])=>`<stop offset="${a}" stop-color="${c}" stop-opacity="${d}"/>`).join("")}</${t}>`}function b1(){const e="M7 47C7 21 25 3 48 3C72 3 84 20 81 44L32 44Q35 84 79 60L82 65C61 103 7 94 7 47ZM32 37L59 35Q59 11 47 11Q35 10 32 37Z";return`<svg aria-hidden="true" viewBox="0 0 550 258" fill-rule="evenodd">
    <g fill="#fff4cf">
      <path d="M108 12L109 48L104 48C96 23 86 15 69 15C49 15 36 35 65 48L86 58C138 84 102 145 35 119L27 123L23 83L29 82Q41 115 67 113C87 111 89 92 69 83L45 71C-2 47 36 -8 99 14Z"/>
      ${M(109,35,1,P("currentColor",e))}
      <path d="M271 97L274 101C249 144 191 124 197 77C201 52 217 38 244 38C278 38 278 69 260 67C244 65 255 46 239 46C214 46 217 127 271 97Z"/>
      <path d="M276 81C276 22 364 22 364 81C364 138 276 138 276 81ZM304 82C310 132 344 126 336 76C331 27 298 39 304 82Z"/>
      <path d="M365 51L398 38H402L401 51C421 28 452 36 452 66V109Q452 115 462 116V121H418V116Q427 115 427 107V68Q427 44 402 59V108Q402 115 411 116V121H366V116Q376 115 376 108V63L365 55Z"/>
      <path d="M502 14L539 2V105L549 110V114L517 123H514V113C495 134 462 122 462 81C462 56 481 32 514 40V26L502 19ZM514 60C507 30 483 49 489 86Q493 118 514 105Z"/>
    </g>
    <g transform="translate(0 9)" fill="#ffd175">
      <path d="M7 129H48L116 204V163L128 151V244H119L33 152V223Q34 236 50 236V242H5V236Q19 236 20 224V148Q18 138 7 135Z"/>
      <path d="M105 177Q101 148 147 141Q145 168 118 171L134 152Q114 162 105 177Z" fill="#bad570"/>
      <path d="M142 181C140 154 207 144 207 183V222Q207 234 218 226L220 230Q204 255 184 235C151 261 119 221 155 207L182 196V180Q180 152 164 175C165 197 143 197 142 181ZM182 203Q155 210 167 227Q174 233 182 226Z"/>
      <path d="M217 169V164Q239 156 249 137H254V161H274L272 172H254V216Q254 237 275 222L278 226C266 248 229 255 229 222V172Z"/>
      <path d="M276 168L312 158V214Q312 238 335 223V179L324 172V168L361 158V225L372 231V235L339 244H335V232Q288 264 287 218V179L276 172Z"/>
      <path d="M371 171L405 158H408V175C426 143 456 164 441 182Q435 189 423 180Q415 174 408 186V226Q408 236 424 236V242H371V236Q383 236 383 227V185L371 176Z"/>
      ${M(444,155,1,P("#ffd175",e))}
    </g>
  </svg>`}function M1(){return`
    <g id="sn-crown">
      <path fill="currentColor" d="M-46 3Q-42 -17 -31 -13Q-34 -22 -21 -24Q-12 -40 3 -31Q19 -34 22 -23Q39 -26 37 -13Q48 -13 48 -3Q42 8 8 9Q-35 11 -46 3Z"/>
      <path fill="#ffef82" opacity=".29" d="M-42 -6Q-37 -19 -30 -13Q-32 -23 -20 -24Q-11 -38 3 -31Q17 -35 22 -24Q-3 -26 -4 -15Q-27 -18 -24 -11Q-36 -12 -42 -6Z"/>
    </g>
    <g id="sn-tree">
      <path fill="#14483f" d="M-6 0L-4 -50L-31 -73L-6 -60L-1 -89L6 -62L34 -89L6 -50L8 0Z"/>
      ${o("crown",-19,-65,.76)}${o("crown",22,-75,.75)}${o("crown",2,-91,.85)}
    </g>
    <g id="sn-palm">
      <path d="M-7 0Q13 -59 5 -128Q24 -69 3 0Z" fill="#613f31"/>
      <path d="M-5 -1Q13 -67 6 -113Q17 -74 -2 0Z" fill="#c59548"/>
      <g fill="currentColor">
      <path d="M5 -122Q-39 -157 -74 -99Q-61 -108 -53 -108L-49 -114L-49 -110L-39 -112L-36 -119L-35 -113Q-12 -123 6 -120M7 -121Q-16 -173 -62 -164L-53 -159L-46 -159L-49 -156L-34 -149L-31 -151L-30 -147Z"/>
      <path d="M1 -122Q42 -160 82 -115L66 -119L62 -125L61 -120L46 -123L41 -130L42 -124L25 -124L22 -128L21 -124ZM7 -121Q0 -151 36 -178L34 -169L28 -165L32 -166L25 -154L19 -152L23 -151ZM2 -122Q45 -126 53 -76L42 -86L40 -96L39 -89L28 -99L27 -108L24 -102Z"/>
      <path d="M4 -123Q-31 -124 -36 -65L-26 -76L-25 -90L-22 -82L-14 -91L-13 -101L-11 -96Z"/>
      </g>
    </g>
    <g id="sn-leaf">
      <path fill="currentColor" d="M0 0Q-57 -20 -62 -87L-28 -85L-63 -95Q-71 -121 -61 -150L-34 -137L-60 -158Q-50 -198 4 -229Q47 -196 58 -162L26 -138L61 -153L66 -112L36 -93L65 -100Q58 -33 0 0Z"/>
      <path fill="#bbef93" opacity=".12" d="M0 0Q-57 -20 -62 -87L-28 -85L-63 -95Q-71 -121 -61 -150L-34 -137L-60 -158Q-50 -198 4 -229Q-10 -114 0 0Z"/>
      <path fill="#bdd37e" opacity=".35" d="M-3 0Q-7 -88 4 -212Q-1 -85 4 0Z"/>
    </g>
    <g id="sn-frond">
      <path fill="none" stroke="currentColor" stroke-width="5" d="M0 0Q25 -87 -2 -194"/>
      ${V(5,e=>{const n=-20-30*e;return M(12-(e-1.7)**2,n,1-e*.104,'<path fill="currentColor" d="M0 0Q-60 6 -74 -55Q-19 -52 0 0M0 -11Q56 -13 63 -87Q14 -61 0 -11Z"/>',-e*4)})}
      <path fill="currentColor" d="M0 -168Q-40 -185 -19 -244Q12 -212 0 -168Z"/>
    </g>
    <g id="sn-bloom">
      <path fill="#98ab42" d="M-6 0Q8 -67 -12 -122Q14 -64 4 0Z"/>
      ${V(5,e=>M(-e*e*.35,-35-e*18,`${(e%2?-1:1)*(1.05-.12*e)} ${1.05-.12*e}`,`
        <path fill="#ffca3e" d="M2 0Q2 -37 62 -67Q24 -3 2 0Z"/>
        <path fill="${e%2?"#e04521":"#ff662c"}" d="M-2 0Q-6 -25 70 -58Q26 -1 -2 0Z"/>`))}
    </g>`}function j(e,n,l,t){return M(e,n,l,`
    <path fill="#225c49" d="M-36 0L-4 -19L72 -2L39 9Z"/>
    <path fill="#ffe9af" d="M-31 0V-23L-14 -38L3 -23V1Z"/>
    <path fill="#db964e" d="M3 1V-23L31 -22V-2Z"/>
    <path fill="#4a4438" d="M-19 0V-14H-10V1ZM10 -16H15V-7H10ZM21 -15H26V-7H21Z"/>
    ${P(t,"M-39 -19L-15 -44L17 -43L39 -19L2 -20L-15 -38Z")}
    <path fill="#fca44d" d="M-39 -19L-15 -44L17 -43L-14 -40Z"/>`)}function $1(){const e=(n,l)=>`<g color="${n}">${l.map(([t,a,c])=>o("tree",t,a,c)).join("")}</g>`;return`
    <path fill="#d3bc79" d="M0 440L609 190L817 345L983 288L1058 335L1117 330L1275 411L1460 225L1600 286V700H0Z"/>
    <path fill="url(#sn-mountain)" d="M721 502L839 388L1004 365L1109 335L1214 264L1244 224L1303 224L1320 244L1363 281L1467 337L1600 349V509Z"/>
    <path fill="#ffdf8b" d="M891 401L1109 335L1214 264L1244 224L1303 224L1254 229L1243 244L1194 301L1199 288L1154 327L1166 306L1113 346Z"/>
    <path fill="#699c82" d="M1303 224L1311 242L1298 235L1317 291L1292 265L1302 299L1284 273L1287 320L1269 288L1249 326L1271 251L1259 258L1266 233Z"/>
    <path fill="#669992" d="M0 302L725 155L789 198L810 220L846 236L879 282L917 299L994 336L1046 343L1115 383L1191 396L1305 375L1479 299L1600 324V580H0Z"/>
    <path fill="#a7bf86" d="M725 155L789 198L810 220L846 236L879 282L917 299L994 336L1046 343L1115 383L985 346L919 310L942 340L879 305L857 273L870 309Z"/>
    <g class="sn-drift" fill="#fff8c3" opacity=".64">
      <path d="M748 366Q822 348 861 352Q925 343 1013 364L1114 373Q983 376 748 366ZM1120 393Q1176 382 1211 388Q1300 357 1350 375L1495 380Q1323 396 1120 393Z"/>
      <path d="M1138 297L1210 288Q1248 274 1302 281Q1361 279 1420 290ZM905 307Q936 297 961 299Q996 286 1052 307Z"/>
    </g>
    <path fill="#438678" d="M0 319L697 318Q856 284 963 389L1035 398L1116 437Q1200 417 1234 431Q1418 311 1600 350V640H0Z"/>
    <path fill="#83b16c" d="M694 386Q916 377 1000 422L1058 429Q1138 472 1250 443L1372 365L1600 358V639H592Z"/>
    <path fill="#45855b" d="M928 435Q1051 490 1280 416L1244 443L1120 469L1034 475Z"/>
    ${e("#337662",Array.from({length:34},(n,l)=>[920+l*17+Math.round(Math.sin(l)*13),412+Math.sin(l/8)*32+l*13%19,.09+l*13%19/65]))}
    <path fill="#2f7662" d="M1220 506Q1298 420 1397 404L1519 301L1600 312V595Z"/>
    <path fill="#bfd15e" d="M1016 536Q1094 453 1190 457Q1266 459 1369 435L1302 536Z"/>
    <path fill="#4e9d55" d="M1101 505Q1171 468 1233 478L1360 432Q1340 468 1322 488L1304 529Z"/>
    <g fill="none" stroke="#edd160" stroke-width="5">
      ${V(5,n=>`<path d="M1130 ${490+n*9}Q1242 ${461+n*9} 1353 ${480+n*9}"/>`)}
    </g>
    <path fill="#137069" d="M385 354L689 269L749 302L823 339L914 413L963 426L976 448L1024 473L1019 527L1044 585L775 685L284 727Z"/>
    <path fill="#20554f" d="M809 477L889 441L942 443L936 505L971 565L957 427L992 454L991 514L1002 547L1009 488L1036 555L976 587L875 601Z"/>
    <path fill="#54934b" d="M736 428L830 390L911 408L959 423L985 440L948 446L877 440L814 451Z"/>
    <path fill="#ffe39b" d="M943 442Q957 438 982 440L980 444L946 446Z"/>
    <path fill="#f1ffc8" d="M949 445Q972 441 981 442L988 572H968L963 485L961 572H942Q951 502 949 445Z"/>
    <path fill="#85d9bb" d="M953 445Q962 468 952 539L953 467ZM974 453L977 516L980 486L985 558L971 557Z"/>
    ${e("#1b6454",[[830,434,.72],[855,435,.4],[904,439,.46],[929,441,.25],[1027,535,.39],[1071,540,.2]])}
    <path fill="url(#sn-water)" d="M912 562L986 548L1056 540Q1090 513 1150 519L1170 517Q1114 513 1088 534L1131 549L1305 621L1600 700V1000H678L733 668Z"/>
    <g fill="#e3ffca">
      <path d="M899 566Q919 544 942 549Q953 530 965 551Q991 537 1001 555Q1016 554 1026 561Z"/>
      <path d="M934 574L1007 570L985 576ZM1001 548L1060 539L1093 525L1064 539Z"/>
    </g>
    <path fill="#f6d27b" d="M1162 516Q1025 536 1160 551Q1409 591 1188 621Q1038 632 1127 663Q1202 705 1600 651V408Z"/>
    <path fill="#4a9a53" d="M1300 481Q1211 500 1162 519Q1042 535 1165 548Q1410 586 1189 616Q1071 631 1108 650L1266 662L1600 640V363Z"/>
    <path fill="#b5c84c" d="M1100 534Q1173 512 1262 500L1282 552L1244 562Z"/>
    <path fill="#346e46" d="M1138 531Q1200 510 1230 531L1208 536L1168 531Z"/>
    ${e("#145c4e",[[1182,524,.19],[1195,523,.25],[1247,523,.36],[1260,533,.3],[1323,511,.55],[1353,490,.3]])}
    <path fill="#18544e" d="M1142 650Q1220 567 1359 549L1515 408L1600 453V742L1474 700L1282 681Z"/>
    <path fill="#f9d774" d="M1086 646Q1138 627 1211 610Q1158 643 1336 661L1600 601V725L1225 684Q1106 676 1086 646Z"/>
    <path fill="#8cbd4f" d="M1105 641Q1172 636 1218 611Q1409 516 1600 507V709L1279 681Q1141 666 1105 641Z"/>
    <path fill="#f6d272" d="M1148 647Q1190 606 1297 608Q1210 614 1170 646L1291 668Z"/>
    ${e("#157557",[[1302,592,.58],[1368,548,.38],[1458,548,.86],[1195,621,.24],[1225,605,.42]])}
    <g color="#18614a">
      ${o("palm",1268,599,.45)}${o("palm",1273,598,.35,20)}
      ${o("palm",1362,599,.8,8)}${o("palm",1181,635,.44,-21)}
    </g>
    ${j(1240,602,.63,"#be4126")}${j(1319,611,.79,"#ce4629")}
    ${j(1284,640,.97,"#bf341e")}${j(1211,643,.63,"#c33c22")}
    ${e("#286a48",[[1312,641,.31],[1175,652,.19],[1347,647,.7]])}
    <g color="#164d42">${o("palm",1346,660,.69,-24)}${o("palm",1390,652,.85,8)}</g>
    <path fill="#dbffb3" d="M1130 669Q1192 690 1310 694L1235 696Q1158 684 1130 669Z"/>
    <path fill="#1c6952" d="M360 792L618 537L722 430L784 446L869 504L904 556Q938 601 1039 607Q1114 637 946 676L818 720Z"/>
    <path fill="#e9d384" d="M950 604Q1152 621 936 676L824 708Q1092 625 950 604Z"/>
    ${e("#175443",[[874,580,.69],[902,585,.62],[934,598,.45],[945,604,.39],[976,612,.19],[998,625,.29],[991,631,.19]])}
    <g color="#063e36">${o("palm",946,604,.53,24)}${o("palm",954,614,.38,39)}</g>
    ${V(42,n=>`<path fill="${n%3?"#e7fdbc":"#40bba6"}" opacity=".${3+n%6}" d="M${870+n*197%450} ${697+n*37%197}l${17+n%7*7} -2 -11 4Z"/>`)}
    <g class="sn-glints" fill="#fff5ae">${V(18,n=>`<path d="M${1098+Math.round(Math.sin(n*147)*n*5)} ${678+n*9}l${9+n%5*5} -1 -8 4Z"/>`)}</g>
    <g class="sn-canoe">
      <path fill="#118279" d="M973 746L1082 739L1054 753H989Z"/>
      <path fill="#793822" d="M966 728Q1013 739 1080 725L1068 738L989 742Z"/>
      <path fill="#fff7b5" d="M966 728Q1013 739 1080 725L1076 730L982 737Z"/>
      <path fill="#e87032" d="M1001 734L1007 713H1017L1025 733Z"/>
      <path stroke="#6c3921" stroke-width="3" d="M1029 709L1001 757"/>
      <path fill="#60331d" d="M1005 713L1005 702H1018V713L1025 718L1030 721L1018 720L1010 714Z"/>
      <path fill="#ffcf4e" d="M995 706L1012 695L1027 705Z"/>
    </g>`}function v1(){return`
    <g class="sn-hover">
      <path fill="#4c2150" d="M-45 -34L-152 17L-44 -43Z"/>
      <path fill="#452446" d="M17 29Q70 69 80 146Q68 139 61 106L61 132Q36 78 0 42Z"/>
      <path fill="#2edabd" d="M3 38Q47 70 67 116Q31 70 -2 49Z"/>
      <path fill="#146968" d="M-20 -5Q-13 -87 90 -124L42 -48Z"/>
      <path fill="#0b333d" d="M-55 -33C-62 -85 -9 -82 10 -42C32 -11 24 22 64 81Q-24 43 -43 -15Z"/>
      <path fill="#fff6ae" d="M-48 -24Q-7 -25 22 40Q-22 30 -48 -24Z"/>
      <path fill="#f53742" d="M-56 -33Q-30 -45 -7 -21Q-9 -6 -27 0Q-45 -9 -56 -33Z"/>
      <path fill="#ff9e40" d="M-53 -28Q-47 -17 -28 -11L-34 -5Z"/>
      <path fill="#04bca2" d="M-56 -42C-52 -80 -17 -72 3 -52L-17 -50L-10 -39L-36 -54Q-50 -52 -56 -42Z"/>
      <path fill="#55f9b2" d="M-54 -49Q-46 -73 -23 -64Z"/>
      <circle cx="-37" cy="-44" r="6" fill="#fff4cb"/><circle cx="-36" cy="-44" r="4.4" fill="#101930"/>
      <path fill="#21cea4" d="M-11 -40C28 -20 14 5 55 71L21 45Z"/>
      <g class="sn-wing">
        <path fill="#0d3543" d="M-11 -12Q-2 -56 41 -73Q116 -108 154 -153Q149 -114 110 -83L144 -104Q135 -75 96 -59L121 -68Q117 -45 76 -34L99 -36Q78 -12 35 -12L61 -8Q39 16 -11 -12Z"/>
        <path fill="#069993" d="M-11 -12Q-2 -56 41 -73Q116 -108 154 -153Q123 -90 56 -66L128 -110L46 -54L110 -84L45 -45L96 -60L44 -33L77 -38L36 -20L55 -19Q5 6 -11 -12Z"/>
        <path fill="#6cf2bd" d="M-10 -16Q-1 -54 41 -73Q116 -108 154 -153L118 -112L51 -68L75 -77Q14 -52 -10 -16Z"/>
      </g>
    </g>`}function Z1(){return`
    <path fill="#0b4f4a" d="M0 0H524Q670 43 693 234L660 432L711 741L936 847L1182 992L1600 841V1000H0Z"/>
    <path fill="#063536" d="M0 0H1031Q950 64 755 74Q637 126 630 259Q585 413 711 679L949 963L1270 912L1600 821V1000H0Z"/>
    <path fill="#092f30" d="M557 747Q626 611 601 361Q669 446 632 549Q648 518 740 485Q676 554 663 606Q654 698 807 848L640 850Z"/>
    <g color="#216948">
      ${o("leaf",516,937,1.38,58)}${o("leaf",681,856,.9,60)}
      ${o("leaf",470,156,.95,80)}${o("leaf",581,95,.86,109)}
      ${o("leaf",1544,69,1.03,-123)}${o("leaf",1588,687,1.3,-36)}
      ${o("frond",1618,631,1.1,-28)}
      ${o("frond",647,663,.65,2)}${o("frond",661,693,.85,58)}
    </g>
    <g color="#0b4840">
      ${o("frond",71,123,1.14,67)}${o("leaf",-39,314,1.28,42)}
      ${o("leaf",169,1050,1.67,-119)}${o("frond",1645,805,1.3,-61)}
      ${o("frond",636,819,1.13,40)}${o("leaf",607,17,.98,68)}
    </g>
    <path fill="#07292c" d="M1600 0H1347Q1525 85 1504 195Q1540 192 1600 297ZM0 0H499Q308 14 220 86C71 190 35 401 96 573Q123 414 191 372Q97 536 161 692Q266 824 379 889L613 870L988 962Q1231 981 1385 843L1600 691V1000H0Z"/>
    <g color="#073331">
      ${o("leaf",1648,850,1.3,-39)}${o("leaf",1520,924,1.14,-88)}
      ${o("leaf",1205,967,.81,-62)}${o("leaf",1616,278,1,-73)}
      ${o("leaf",650,76,1.12,127)}${o("leaf",611,154,1.1,80)}
      ${o("frond",1487,45,.92,-68)}${o("frond",870,968,1.27,-42)}
    </g>
    <g color="#176649">
      ${o("frond",17,199,1.1,60)}${o("frond",819,20,.85,129)}
      ${o("frond",1447,20,.96,-116)}${o("frond",1347,982,1.1,-27)}
      ${o("leaf",601,1044,1.03,-53)}${o("leaf",1250,1007,.94,-42)}
      ${o("leaf",105,1030,1.03,61)}${o("leaf",128,917,1.21,-21)}
    </g>
    <g color="#3d9050">
      ${o("leaf",687,648,.76,55)}${o("leaf",698,641,.58,-8)}
      ${o("leaf",1410,905,.98,-38)}${o("leaf",1491,866,1.08,6)}
      ${o("frond",720,953,1.1,60)}${o("frond",14,1030,1.08,39)}
    </g>
    ${o("bloom",698,638,1.18,15)}${o("bloom",1483,911,1.81,-26)}
    ${o("bloom",1426,970,1.1,-48)}${o("bloom",110,984,1.04,37)}
    <g color="#0b4b3a">
      ${o("leaf",80,1041,.99,30)}${o("leaf",55,1024,1.47,-17)}
      ${o("leaf",837,1082,1.43,32)}${o("leaf",784,1086,1.22,-34)}
      ${o("leaf",1356,1032,1.02,-24)}${o("leaf",1422,1015,1.23,39)}
    </g>
    <g color="#092c2b">
      ${o("frond",-17,1042,1.19,63)}${o("frond",616,1059,1.05,35)}
      ${o("frond",1438,1054,1.24,34)}${o("frond",1212,1050,.89,-31)}
    </g>`}function w1(){return`<svg aria-hidden="true" class="sn-panorama" viewBox="0 0 1600 1000" preserveAspectRatio="none">
    <defs>
      ${H("sky",[[0,"#319b99"],[.32,"#ffd37e"],[.59,"#ffc578"]])}
      ${H("sunlight",[[0,"#fff9b1"],[.41,"#ffdf8a",.75],[1,"#f8c373",0]],!0)}
      ${H("mountain",[[0,"#5d9782"],[1,"#c8c37a"]])}
      ${H("water",[[0,"#caf7a5"],[.32,"#28bcb0"],[1,"#01656a"]])}
      ${M1()}
    </defs>
    <rect width="1600" height="1000" fill="url(#sn-sky)"/>
    <circle cx="1119" cy="264" r="503" fill="url(#sn-sunlight)"/>
    <circle cx="1119" cy="264" r="112" fill="#fffac0"/>
    <g fill="#fff6c0" opacity=".84">
      <path d="M646 222Q742 207 778 211Q811 182 851 192Q910 163 945 207L1024 220ZM1226 199Q1288 162 1343 174Q1376 147 1416 156Q1454 121 1553 140V209Z"/>
      <path d="M950 236Q1037 230 1082 242L996 244ZM1147 186Q1173 180 1219 182L1188 188Z"/>
    </g>
    <g fill="#305b50">
      ${[[1013,183,.96],[1058,142,.63],[1071,200,.41],[924,144,.65],[984,212,.51]].map(([e,n,l])=>M(e,n,l,P("#305b50","M-24 -12Q-11 -10 -3 -2Q7 -9 25 -7Q5 -3 -4 4Q-9 -4 -24 -12Z"),-8)).join("")}
    </g>
    ${$1()}${Z1()}
    ${M(850,453,1,v1())}
    <g class="sn-motes" fill="#fff79d">
      ${V(28,e=>`<circle cx="${e*99%800+36}" cy="${e*277%922+42}" r="${1+e%3}" opacity=".${2+e%7}"/>`)}
    </g>
  </svg>`}function V1(e){const n=L("section",{class:"sn-island-title",role:"dialog","aria-label":"Second Nature"});return n.innerHTML=`${w1()}
    <svg aria-hidden="true" class="sn-branches" viewBox="0 0 500 400" preserveAspectRatio="xMidYMin slice">
      <g color="#0b4b42">
        ${o("leaf",-29,-33,.69,117)}${o("leaf",-27,73,.42,155)}
        ${o("leaf",504,-28,.6,-118)}${o("leaf",522,52,.5,-151)}
      </g>
      <g color="#1b614b">
        ${o("frond",-6,5,.4,163)}${o("frond",518,15,.45,-151)}
      </g>
    </svg>
    <div class="sn-lettering">
      <h1 aria-label="Second Nature">${b1()}</h1>
      <p>Grow a wild island.<br>Bring the animals home.</p>
    </div>
    <div class="sn-invitation">
      <button type="button">Begin <svg aria-hidden="true" viewBox="0 0 30 20"><path fill="currentColor" d="M2 9H21L15 1L29 10L15 19L21 11H2L0 10Z"/></svg></button>
      <small>Progress stays in this browser.</small>
    </div>`,globalThis.location?.hash==="#2076"&&(n.querySelector("p").innerHTML="A letter from 2076.<br>Can you save my school?"),n.querySelector("button").addEventListener("click",e),n}function k1(){const e=new c1,n=new s1;n.init({events:new i1});let l=!0,t=!0,a=!1;try{t=localStorage.getItem("sn:sound")!=="off",a=localStorage.getItem("sn:seen-title")==="1"}catch{l=!1}function c(s,i){const f=new URL(location.href);for(const Z of["island","level","scene"])f.searchParams.delete(Z);i&&f.searchParams.set("level",i),s&&f.searchParams.set("scene",s),location.assign(f)}function d(){u1(),c("levels")}const h=d1({getLevels:()=>e.listLevels(),sound:{wanted:()=>t,set(s){t=s;try{localStorage.setItem("sn:sound",s?"on":"off")}catch{}n.setEnabled(s)},cue:s=>n.playCue(s)},startLevel:s=>c(null,s.id),onOpenLevel(s){e1();const i=e.listLevels().find(f=>f.id===s);i&&!i.locked?c(i.kind==="craft"?"craft":null,s):d()},onWalkClose:d,onAllLevels:d,onFreePlay(){e1(),f1(),c("freeplay")}});if(document.body.append(h.walk.root),a)h.landOnFoot({first:!0});else{const s=V1(()=>{s.remove();try{localStorage.setItem("sn:seen-title","1")}catch{}h.landOnFoot({first:!0})});l||(s.querySelector("small").textContent="Play without saving in this browser."),document.body.append(s)}document.getElementById("loading-screen")?.remove(),Q1(),window.__READY__=!0}export{k1 as startIsland};
