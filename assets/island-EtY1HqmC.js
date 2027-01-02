import{e as h,d as Le,a as ge,A as ye,E as be,c as me,L as Qe}from"./procedural-p4GAk2jq.js";import{f as ae,r as ve,a as Me}from"./where-left-BdeTjxNi.js";function we(e){return["1","cove"].includes(e.searchParams.get("study"))||e.pathname.endsWith("/Second-Nature-Playtest.html")}function $e(e,t){const l=e.flight??{},n=t.flight??{},a=[];function d(o={},s={},u,f){Object.keys(s).some(y=>o[y]!==s[y])?a.push(u):Object.keys(o).some(y=>!s[y])&&a.push(f)}for(const[o,s]of(n.gardens??[]).entries()){const u=l.gardens?.[o]??{};d(u.beds,s.beds,"plant","lift"),d(u.works,s.works,"build","remove"),s.best&&!u.best&&a.push("link"),s.orchid&&!u.orchid&&a.push("orchid"),s.pollinated&&!u.pollinated&&a.push("pollinate"),s.nursery&&!u.nursery&&a.push("nursery"),s.last>(u.last??-1)&&a.push("harvest")}n.lines?.some((o,s)=>JSON.stringify(o)!==JSON.stringify(l.lines?.[s]))&&a.push("cable"),n.rain?.records?.some((o,s)=>JSON.stringify(o?.plan??{})!==JSON.stringify(l.rain?.records?.[s]?.plan??{}))&&a.push("rain"),n.tide?.visits?.some((o,s)=>o>(l.tide?.visits?.[s]??0))&&a.push("voyage"),n.orchard?.some((o,s)=>o&&o!==l.orchard?.[s])&&a.push("orchard"),n.refuge?.plans?.some((o,s)=>JSON.stringify(o)!==JSON.stringify(l.refuge?.plans?.[s]??{}))&&a.push("habitat"),n.refuge?.records?.some((o,s)=>o&&!l.refuge?.records?.[s])&&a.push("homecoming");for(const[o,s]of(n.districts??[]).entries()){if(!s)continue;const u=l.districts?.[o];s.ribbon&&!u?.ribbon?a.push("ice-run"):(u?.awards??0)!==s.awards?a.push("welcome"):(u?.grid!==s.grid||u?.name!==s.name||u?.style!==s.style||u?.theme!==s.theme)&&a.push("design")}if(n.road?.beds.some((o,s)=>o!==(l.road?.beds[s]??null))&&a.push("road-bed"),(n.road?.round??0)>(l.road?.round??0)&&a.push("road-weather"),(n.sky?.wings??0)!==(l.sky?.wings??0)&&n.sky?.wings&&a.push("glasswing"),n.sky?.bestTime&&n.sky.bestTime!==l.sky?.bestTime&&a.push("pico-record"),(n.future?.log.length??0)>(l.future?.log.length??0)&&a.push(n.future.log.length===8?"second-storm":"river-season"),(n.supper?.hosted??0)>(l.supper?.hosted??0)?a.push("supper"):(n.supper?.lights.length??0)>(l.supper?.lights.length??0)&&a.push("lantern"),n.supper?.grant!=null&&n.supper.grant!==l.supper?.grant&&a.push("fund"),n.nest){const o=n.nest,s=l.nest;o.name!=null&&s?.name==null&&a.push("name-friend"),o.round>(s?.round??0)&&a.push("moon-trail"),o.album!==(s?.album??0)&&a.push("read-note"),o.sapling!=null&&s?.sapling==null&&a.push("wild-fig")}n.town?.hatched&&!l.town?.hatched?a.push("hatch"):n.town&&["nest","cleared","lamps"].some(o=>n.town[o]!==(l.town?.[o]??{nest:!1,cleared:0,lamps:5}[o]))&&a.push("shore");const c=n.harbor,p=l.harbor;return c&&(c.trips>(p?.trips??0)?a.push("landfall"):c.moves.length>(p?.moves.length??0)&&a.push("sail"),c.promise&&!p?.promise&&a.push("pledge"),c.hire&&!p?.hire&&a.push("employ"),c.shops!==(p?.shops??0)&&a.push("invest")),t.season>(e.season??0)&&a.push("season"),a}const ie="second-nature/playtest/1",ce="second-nature/cove/1",de=["cove-plant","cove-lift","cove-send","cove-perfect","cove-compare","cove-view","cove-hint","cove-share"],re=e=>Math.floor((e+2592e5)/6048e5),R=48*36e5;function Ze(e,t,l){const n=t-e;return{inWindow:l==="reopen"&&n>=18*36e5&&n<=R,afterReset:re(t)===re(e)+1}}const fe=["market-open","market-settle","market-replay","market-edit"],Se=[...fe,"habitat","homecoming","shore","hatch","design","welcome","ice-run","road-bed","road-weather","glasswing","pico-record","river-season","second-storm","supper","lantern","fund","name-friend","moon-trail","read-note","wild-fig","landfall","sail","pledge","employ","invest","plant","lift","link","orchid","pollinate","nursery","harvest","build","remove","cable","rain","voyage","orchard","season"];function ke(e,t,l){if(!["human","test"].includes(e))return null;const n=t?"test":e;return l&&l!==n?null:n}function Ce(e,t,l){return e?t==="reload"?"reload":t==="navigate"&&!l?"reopen":"history":"first"}function le(e){const t=e?.format===ce,l=t?de:Se,n=d=>Number.isSafeInteger(d)&&d>=0;if(!t&&e?.format!==ie||!["human","test"].includes(e.kind)||typeof e.code!="string"||!/^[A-Z2-9]{6}$/.test(e.code)||!Array.isArray(e.sessions))return null;const a=[];for(const d of e.sessions){if(!["first","reload","history","reopen"].includes(d?.visit)||![null,"own","asked"].includes(d.reason)||typeof d.inWindow!="boolean"||t&&(typeof d.afterReset!="boolean"||d.visit==="first"&&d.afterReset)||!n(d.hoursSinceStart)||!n(d.activeSeconds)||!Array.isArray(d.events)||!Array.isArray(d.responses))return null;const c=[],p=[];for(const o of d.events){if(!n(o?.at)||!l.includes(o.action))return null;c.push({at:o.at,action:o.action})}for(const o of d.responses){if(!n(o?.at)||!n(o.eventCount)||o.eventCount>c.length||![null,1,2,3,4,5,6,7].includes(o.enjoyment)||![null,"yes","maybe","no"].includes(o.returnIntent)||!["continue","stop"].includes(o.choice))return null;p.push({at:o.at,eventCount:o.eventCount,choice:o.choice,returnIntent:o.returnIntent,enjoyment:o.enjoyment})}a.push({visit:d.visit,...t?{afterReset:d.afterReset}:{},inWindow:d.inWindow,reason:d.reason,activeSeconds:d.activeSeconds,hoursSinceStart:d.hoursSinceStart,events:c,responses:p})}return{format:e.format,code:e.code,kind:e.kind,sessions:a}}const L=(e,t,l="")=>h("button",{type:"button",class:l,onclick:t},e),b=e=>h("p",{},e),se=(...e)=>h("div",{class:"joy-actions"},e);function U(e,t,l){return h("fieldset",{},[h("legend",{},t),h("div",{class:"joy-options"},l.map(([n,a])=>h("label",{},[h("input",{type:"radio",name:e,value:n}),h("span",{},a)]))),e==="enjoyment"?h("div",{class:"joy-range"},[h("span",{},"Not at all"),h("span",{},"Very much")]):null])}function Ve(){const e="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";return Array.from(crypto.getRandomValues(new Uint8Array(6)),t=>e[t%e.length]).join("")}function Te(){if(!document.documentElement.hasAttribute("data-playtest")&&!we(new URL(location.href)))return()=>{};const e=new URL(location.href).searchParams.get("study")==="cove",t=e?"sn:playtest:cove:v1":"sn:playtest:v1",l=e?ce:ie,n=h("dialog",{class:"joy-panel","aria-labelledby":"joy-title"}),a=L("Playtest",()=>o?J():M());a.id="joy-trigger",a.setAttribute("aria-label","Playtest"),a.setAttribute("aria-haspopup","dialog"),document.body.append(n);let d=null,c=null,p=null,o=!1,s,u,f,y,C=0,Y=!1,_=!0;const G=new AbortController,$=(i,g,v)=>i.addEventListener(g,v,{signal:G.signal}),O=i=>n.querySelector('input[name="'+i+'"]:checked')?.value??null,ue=performance.getEntriesByType("navigation")[0]?.type;try{d=localStorage.getItem(t);const i=JSON.parse(d),g=le(i);if(g?.format===l&&Number.isSafeInteger(i.startedAt)){c={...g,startedAt:i.startedAt};try{_=sessionStorage.getItem(t)===c.code}catch{}}}catch{Y=!0}const V=Ce(!!c,ue,_),I=new MutationObserver(q),K=new MutationObserver(q);function q(){if(!p)return;const i=[...document.querySelectorAll("dialog[open]:not(.joy-panel)")].at(-1),g=i??document.body;a.parentElement!==g&&(I.disconnect(),g.append(a),i&&I.observe(i,{childList:!0}))}function Q(i,...g){n.replaceChildren(h("h2",{id:"joy-title",tabindex:"-1"},i),...g.filter(Boolean)),n.open||n.showModal(),n.scrollTop=0,n.firstChild.focus({preventScroll:!0})}n.onkeydown=a.onkeydown=i=>i.stopPropagation(),a.onpointerdown=i=>i.stopPropagation();function Z(){o=!1,clearInterval(u),document.body.removeAttribute("data-joy-recording"),s=null,p&&(a.textContent="Playtest · View report")}function m(){Z(),G.abort(),K.disconnect(),I.disconnect(),document.body.removeAttribute("data-joy"),a.remove(),n.close(),n.remove()}function N(){Z(),c=p=null,a.remove(),document.body.removeAttribute("data-joy"),Q("Playtest closed",b("The report changed in another tab. Reopen the playtest to see the latest copy."),L("Play without recording",m))}function T(){try{if(localStorage.getItem(t)!==d)return N();const i=JSON.stringify(c);return i!==d&&localStorage.setItem(t,i),d=i,!0}catch{Z(),Q("Recording stopped",b("This browser could not save your report. Download a copy before closing."),L("Download JSON",oe),L("Play without recording",m))}}function B(){if(Y||d&&!c){Q("Playtest unavailable",b("This browser could not open a playtest report. You can still play the island."),L("Play without recording",m));return}if(navigator.webdriver&&c?.kind==="human"){Q("Practice needs a separate browser",b("This browser already has a participant report. Automated play cannot use it."),L("Play without recording",m));return}if(e&&c&&Date.now()-c.startedAt>R){Q("Playtest complete",b("The 48 hours are over. You can download or erase your report. Further play is unrecorded."),L("View report",M),L("Play without recording",m));return}const i=c?.kind==="test";Q(c?"Return to the playtest?":e?"Firefly Cove playtest":"Join the playtest?",b(e?"For adults. Join to keep a random code, Cove actions, active time, visits and optional answers in this browser for a 48-hour study. Only you can choose to share the report.":"Play as long as you like. This browser keeps a random code, game decisions, active time, visits and optional answers. Nothing is sent automatically."),e?b("Cloud saves and posting scores are optional. The report notes if you shared a score. It excludes names, layouts and save codes."):null,b("Use Playtest at any time to give feedback, stop recording, download or erase your report."),c?h("strong",{},(i?"Practice run · ":"Participant · ")+c.code):navigator.webdriver?h("strong",{},"Automated browser · Practice only"):null,V==="reopen"?U("reason","What brought you back? (optional)",[["own","On my own"],["asked","Someone asked me"]]):null,L(c?i?"Resume practice":"Resume playtest":"Join playtest",()=>z(c?.kind??"human")),L("Play without recording",m),c?L("View report",M,"joy-link"):L("Practice run",()=>z("test"),"joy-link"))}function z(i){const g=ke(i,navigator.webdriver,c?.kind);if(!g)return m();const v=Date.now();if(c??={format:l,code:Ve(),kind:g,startedAt:v,sessions:[]},e&&v-c.startedAt>R)return B();const S=Math.max(0,(v-c.startedAt)/36e5);if(p={visit:V,reason:O("reason"),hoursSinceStart:Math.floor(S),...e?Ze(c.startedAt,v,V):{inWindow:V==="reopen"&&S>=18&&S<=48},activeSeconds:0,events:[],responses:[]},c.sessions.push(p),!!T()){try{sessionStorage.setItem(t,c.code)}catch{}n.close(),e||(s=X()),o=!0,document.body.setAttribute("data-joy-recording",""),document.body.setAttribute("data-joy",""),a.textContent=(g==="test"?"Practice":"Recording")+" · "+c.code+"     Playtest",q(),K.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["open"]}),y=f=performance.now(),e||$(document,"sn:frontier",pe),$(document,"sn:study",A=>{(e?de:fe).includes(A.detail)&&ee([A.detail])});for(const A of["pointerdown","keydown","click"])$(document,A,ne=>{o&&!n.open&&ne.target!==a&&!n.contains(ne.target)&&(E(),f=y)});$(document,"visibilitychange",()=>{document.hidden?H():y=performance.now()}),$(window,"pagehide",()=>{document.hidden||H()}),u=setInterval(()=>{document.hidden||H()},15e3)}}function E(){const i=performance.now();C+=Math.max(0,Math.min(i,f+3e4)-y),y=i,p.activeSeconds=Math.floor(C/1e3)}function F(){return!e||!c||Date.now()-c.startedAt<=R?!1:(Z(),!0)}function H(){!o||n.open||F()||(E(),T())}function X(){try{return JSON.parse(localStorage.getItem("sn:frontier"))??{}}catch{return{}}}function pe(){if(!o)return;const i=X();if(!n.open&&!document.hidden)try{ee($e(s,i))}catch{}s=i}function ee(i){if(!(!o||document.hidden||n.open||!i.length||F())){E();for(const g of i)p.events.push({action:g,at:p.activeSeconds});T()}}let W=[];function J(){if(H(),!o)return p?M():void 0;Q("How was your time here?",b("Both questions are optional. Either choice below saves your answers."),U("enjoyment","How much did you enjoy playing?",[1,2,3,4,5,6,7].map(i=>[i,String(i)])),U("intent","Would you choose to play again?",[["yes","Yes"],["maybe","Maybe"],["no","No"]]),se(L("Continue playing",()=>te("continue")),L("Finish playtest",()=>te("stop"))),L("View report",()=>{W=[...n.querySelectorAll("input:checked")].map(i=>[i.name,i.value]),M()},"joy-link"));for(const[i,g]of W){const v=[...n.querySelectorAll("input")].find(S=>S.name===i&&S.value===g);v&&(v.checked=!0)}W=[]}function D(){y=performance.now(),n.close()}function te(i){if(F())return M();p.responses.push({at:p.activeSeconds,eventCount:p.events.length,choice:i,enjoyment:Number(O("enjoyment"))||null,returnIntent:O("intent")}),T()&&(i==="continue"?D():(Z(),M()))}function oe(){const i=new Blob([JSON.stringify(le(c),null,2)],{type:"application/json"}),g=URL.createObjectURL(i);h("a",{href:g,download:(e?"Cove-Report-":"Second-Nature-")+c.code+".json"}).click(),setTimeout(()=>URL.revokeObjectURL(g),3e4)}function M(){const i=c.sessions.length;Q(o||!p?"Playtest report":"Recording stopped",h("strong",{},(c.kind==="test"?"Practice run · ":"Participant · ")+c.code),b(i+(i===1?" session":" sessions")+" on this browser. You decide whether to share the file or code."),L("Download JSON",oe),L(o?"Back to feedback":p?"Close":"Back",o?J:p?D:B),L("Erase playtest data",()=>{Q("Erase your playtest?",b("This removes all local playtest sessions. Your game progress and any downloaded copies will stay."),se(L("Keep report",M),L("Erase now",he,"joy-erase")))},"joy-link"))}function he(){Z();try{if(localStorage.getItem(t)!==d)return N();localStorage.removeItem(t);try{sessionStorage.removeItem(t)}catch{}m()}catch{Q("Could not erase the report",b("This browser blocked access to saved data."),L("Close",m))}}return n.oncancel=i=>{i.preventDefault(),p?o&&!n.querySelector("fieldset")?J():D():m()},$(window,"storage",i=>{(i.key===t||i.key===null)&&N()}),B(),m}const x=(e,t)=>`<path fill="${e}" d="${t}"/>`,w=(e,t,l,n,a=0)=>`<g transform="translate(${e} ${t}) rotate(${a}) scale(${l})">${n}</g>`,r=(e,t,l,n,a)=>w(t,l,n,`<use href="#sn-${e}"/>`,a),k=(e,t)=>Array.from({length:e},(l,n)=>t(n)).join("");function P(e,t,l=!1){const n=l?"radialGradient":"linearGradient";return`<${n} id="sn-${e}" ${l?"":'x1="0" x2="0" y1="0" y2="1"'}>${t.map(([a,d,c=1])=>`<stop offset="${a}" stop-color="${d}" stop-opacity="${c}"/>`).join("")}</${n}>`}function He(){const e="M7 47C7 21 25 3 48 3C72 3 84 20 81 44L32 44Q35 84 79 60L82 65C61 103 7 94 7 47ZM32 37L59 35Q59 11 47 11Q35 10 32 37Z";return`<svg aria-hidden="true" viewBox="0 0 550 258" fill-rule="evenodd">
    <g fill="#fff4cf">
      <path d="M108 12L109 48L104 48C96 23 86 15 69 15C49 15 36 35 65 48L86 58C138 84 102 145 35 119L27 123L23 83L29 82Q41 115 67 113C87 111 89 92 69 83L45 71C-2 47 36 -8 99 14Z"/>
      ${w(109,35,1,x("currentColor",e))}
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
      ${w(444,155,1,x("#ffd175",e))}
    </g>
  </svg>`}function Ae(){return`
    <g id="sn-crown">
      <path fill="currentColor" d="M-46 3Q-42 -17 -31 -13Q-34 -22 -21 -24Q-12 -40 3 -31Q19 -34 22 -23Q39 -26 37 -13Q48 -13 48 -3Q42 8 8 9Q-35 11 -46 3Z"/>
      <path fill="#ffef82" opacity=".29" d="M-42 -6Q-37 -19 -30 -13Q-32 -23 -20 -24Q-11 -38 3 -31Q17 -35 22 -24Q-3 -26 -4 -15Q-27 -18 -24 -11Q-36 -12 -42 -6Z"/>
    </g>
    <g id="sn-tree">
      <path fill="#14483f" d="M-6 0L-4 -50L-31 -73L-6 -60L-1 -89L6 -62L34 -89L6 -50L8 0Z"/>
      ${r("crown",-19,-65,.76)}${r("crown",22,-75,.75)}${r("crown",2,-91,.85)}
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
      ${k(5,e=>{const t=-20-30*e;return w(12-(e-1.7)**2,t,1-e*.104,'<path fill="currentColor" d="M0 0Q-60 6 -74 -55Q-19 -52 0 0M0 -11Q56 -13 63 -87Q14 -61 0 -11Z"/>',-e*4)})}
      <path fill="currentColor" d="M0 -168Q-40 -185 -19 -244Q12 -212 0 -168Z"/>
    </g>
    <g id="sn-bloom">
      <path fill="#98ab42" d="M-6 0Q8 -67 -12 -122Q14 -64 4 0Z"/>
      ${k(5,e=>w(-e*e*.35,-35-e*18,`${(e%2?-1:1)*(1.05-.12*e)} ${1.05-.12*e}`,`
        <path fill="#ffca3e" d="M2 0Q2 -37 62 -67Q24 -3 2 0Z"/>
        <path fill="${e%2?"#e04521":"#ff662c"}" d="M-2 0Q-6 -25 70 -58Q26 -1 -2 0Z"/>`))}
    </g>`}function j(e,t,l,n){return w(e,t,l,`
    <path fill="#225c49" d="M-36 0L-4 -19L72 -2L39 9Z"/>
    <path fill="#ffe9af" d="M-31 0V-23L-14 -38L3 -23V1Z"/>
    <path fill="#db964e" d="M3 1V-23L31 -22V-2Z"/>
    <path fill="#4a4438" d="M-19 0V-14H-10V1ZM10 -16H15V-7H10ZM21 -15H26V-7H21Z"/>
    ${x(n,"M-39 -19L-15 -44L17 -43L39 -19L2 -20L-15 -38Z")}
    <path fill="#fca44d" d="M-39 -19L-15 -44L17 -43L-14 -40Z"/>`)}function Pe(){const e=(t,l)=>`<g color="${t}">${l.map(([n,a,d])=>r("tree",n,a,d)).join("")}</g>`;return`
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
    ${e("#337662",Array.from({length:34},(t,l)=>[920+l*17+Math.round(Math.sin(l)*13),412+Math.sin(l/8)*32+l*13%19,.09+l*13%19/65]))}
    <path fill="#2f7662" d="M1220 506Q1298 420 1397 404L1519 301L1600 312V595Z"/>
    <path fill="#bfd15e" d="M1016 536Q1094 453 1190 457Q1266 459 1369 435L1302 536Z"/>
    <path fill="#4e9d55" d="M1101 505Q1171 468 1233 478L1360 432Q1340 468 1322 488L1304 529Z"/>
    <g fill="none" stroke="#edd160" stroke-width="5">
      ${k(5,t=>`<path d="M1130 ${490+t*9}Q1242 ${461+t*9} 1353 ${480+t*9}"/>`)}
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
      ${r("palm",1268,599,.45)}${r("palm",1273,598,.35,20)}
      ${r("palm",1362,599,.8,8)}${r("palm",1181,635,.44,-21)}
    </g>
    ${j(1240,602,.63,"#be4126")}${j(1319,611,.79,"#ce4629")}
    ${j(1284,640,.97,"#bf341e")}${j(1211,643,.63,"#c33c22")}
    ${e("#286a48",[[1312,641,.31],[1175,652,.19],[1347,647,.7]])}
    <g color="#164d42">${r("palm",1346,660,.69,-24)}${r("palm",1390,652,.85,8)}</g>
    <path fill="#dbffb3" d="M1130 669Q1192 690 1310 694L1235 696Q1158 684 1130 669Z"/>
    <path fill="#1c6952" d="M360 792L618 537L722 430L784 446L869 504L904 556Q938 601 1039 607Q1114 637 946 676L818 720Z"/>
    <path fill="#e9d384" d="M950 604Q1152 621 936 676L824 708Q1092 625 950 604Z"/>
    ${e("#175443",[[874,580,.69],[902,585,.62],[934,598,.45],[945,604,.39],[976,612,.19],[998,625,.29],[991,631,.19]])}
    <g color="#063e36">${r("palm",946,604,.53,24)}${r("palm",954,614,.38,39)}</g>
    ${k(42,t=>`<path fill="${t%3?"#e7fdbc":"#40bba6"}" opacity=".${3+t%6}" d="M${870+t*197%450} ${697+t*37%197}l${17+t%7*7} -2 -11 4Z"/>`)}
    <g class="sn-glints" fill="#fff5ae">${k(18,t=>`<path d="M${1098+Math.round(Math.sin(t*147)*t*5)} ${678+t*9}l${9+t%5*5} -1 -8 4Z"/>`)}</g>
    <g class="sn-canoe">
      <path fill="#118279" d="M973 746L1082 739L1054 753H989Z"/>
      <path fill="#793822" d="M966 728Q1013 739 1080 725L1068 738L989 742Z"/>
      <path fill="#fff7b5" d="M966 728Q1013 739 1080 725L1076 730L982 737Z"/>
      <path fill="#e87032" d="M1001 734L1007 713H1017L1025 733Z"/>
      <path stroke="#6c3921" stroke-width="3" d="M1029 709L1001 757"/>
      <path fill="#60331d" d="M1005 713L1005 702H1018V713L1025 718L1030 721L1018 720L1010 714Z"/>
      <path fill="#ffcf4e" d="M995 706L1012 695L1027 705Z"/>
    </g>`}function je(){return`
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
    </g>`}function Re(){return`
    <path fill="#0b4f4a" d="M0 0H524Q670 43 693 234L660 432L711 741L936 847L1182 992L1600 841V1000H0Z"/>
    <path fill="#063536" d="M0 0H1031Q950 64 755 74Q637 126 630 259Q585 413 711 679L949 963L1270 912L1600 821V1000H0Z"/>
    <path fill="#092f30" d="M557 747Q626 611 601 361Q669 446 632 549Q648 518 740 485Q676 554 663 606Q654 698 807 848L640 850Z"/>
    <g color="#216948">
      ${r("leaf",516,937,1.38,58)}${r("leaf",681,856,.9,60)}
      ${r("leaf",470,156,.95,80)}${r("leaf",581,95,.86,109)}
      ${r("leaf",1544,69,1.03,-123)}${r("leaf",1588,687,1.3,-36)}
      ${r("frond",1618,631,1.1,-28)}
      ${r("frond",647,663,.65,2)}${r("frond",661,693,.85,58)}
    </g>
    <g color="#0b4840">
      ${r("frond",71,123,1.14,67)}${r("leaf",-39,314,1.28,42)}
      ${r("leaf",169,1050,1.67,-119)}${r("frond",1645,805,1.3,-61)}
      ${r("frond",636,819,1.13,40)}${r("leaf",607,17,.98,68)}
    </g>
    <path fill="#07292c" d="M1600 0H1347Q1525 85 1504 195Q1540 192 1600 297ZM0 0H499Q308 14 220 86C71 190 35 401 96 573Q123 414 191 372Q97 536 161 692Q266 824 379 889L613 870L988 962Q1231 981 1385 843L1600 691V1000H0Z"/>
    <g color="#073331">
      ${r("leaf",1648,850,1.3,-39)}${r("leaf",1520,924,1.14,-88)}
      ${r("leaf",1205,967,.81,-62)}${r("leaf",1616,278,1,-73)}
      ${r("leaf",650,76,1.12,127)}${r("leaf",611,154,1.1,80)}
      ${r("frond",1487,45,.92,-68)}${r("frond",870,968,1.27,-42)}
    </g>
    <g color="#176649">
      ${r("frond",17,199,1.1,60)}${r("frond",819,20,.85,129)}
      ${r("frond",1447,20,.96,-116)}${r("frond",1347,982,1.1,-27)}
      ${r("leaf",601,1044,1.03,-53)}${r("leaf",1250,1007,.94,-42)}
      ${r("leaf",105,1030,1.03,61)}${r("leaf",128,917,1.21,-21)}
    </g>
    <g color="#3d9050">
      ${r("leaf",687,648,.76,55)}${r("leaf",698,641,.58,-8)}
      ${r("leaf",1410,905,.98,-38)}${r("leaf",1491,866,1.08,6)}
      ${r("frond",720,953,1.1,60)}${r("frond",14,1030,1.08,39)}
    </g>
    ${r("bloom",698,638,1.18,15)}${r("bloom",1483,911,1.81,-26)}
    ${r("bloom",1426,970,1.1,-48)}${r("bloom",110,984,1.04,37)}
    <g color="#0b4b3a">
      ${r("leaf",80,1041,.99,30)}${r("leaf",55,1024,1.47,-17)}
      ${r("leaf",837,1082,1.43,32)}${r("leaf",784,1086,1.22,-34)}
      ${r("leaf",1356,1032,1.02,-24)}${r("leaf",1422,1015,1.23,39)}
    </g>
    <g color="#092c2b">
      ${r("frond",-17,1042,1.19,63)}${r("frond",616,1059,1.05,35)}
      ${r("frond",1438,1054,1.24,34)}${r("frond",1212,1050,.89,-31)}
    </g>`}function xe(){return`<svg aria-hidden="true" class="sn-panorama" viewBox="0 0 1600 1000" preserveAspectRatio="none">
    <defs>
      ${P("sky",[[0,"#319b99"],[.32,"#ffd37e"],[.59,"#ffc578"]])}
      ${P("sunlight",[[0,"#fff9b1"],[.41,"#ffdf8a",.75],[1,"#f8c373",0]],!0)}
      ${P("mountain",[[0,"#5d9782"],[1,"#c8c37a"]])}
      ${P("water",[[0,"#caf7a5"],[.32,"#28bcb0"],[1,"#01656a"]])}
      ${Ae()}
    </defs>
    <rect width="1600" height="1000" fill="url(#sn-sky)"/>
    <circle cx="1119" cy="264" r="503" fill="url(#sn-sunlight)"/>
    <circle cx="1119" cy="264" r="112" fill="#fffac0"/>
    <g fill="#fff6c0" opacity=".84">
      <path d="M646 222Q742 207 778 211Q811 182 851 192Q910 163 945 207L1024 220ZM1226 199Q1288 162 1343 174Q1376 147 1416 156Q1454 121 1553 140V209Z"/>
      <path d="M950 236Q1037 230 1082 242L996 244ZM1147 186Q1173 180 1219 182L1188 188Z"/>
    </g>
    <g fill="#305b50">
      ${[[1013,183,.96],[1058,142,.63],[1071,200,.41],[924,144,.65],[984,212,.51]].map(([e,t,l])=>w(e,t,l,x("#305b50","M-24 -12Q-11 -10 -3 -2Q7 -9 25 -7Q5 -3 -4 4Q-9 -4 -24 -12Z"),-8)).join("")}
    </g>
    ${Pe()}${Re()}
    ${w(850,453,1,je())}
    <g class="sn-motes" fill="#fff79d">
      ${k(28,e=>`<circle cx="${e*99%800+36}" cy="${e*277%922+42}" r="${1+e%3}" opacity=".${2+e%7}"/>`)}
    </g>
  </svg>`}function Oe(e){const t=h("section",{class:"sn-island-title",role:"dialog","aria-label":"Second Nature"});if(t.innerHTML=`${xe()}
    <svg aria-hidden="true" class="sn-branches" viewBox="0 0 500 400" preserveAspectRatio="xMidYMin slice">
      <g color="#0b4b42">
        ${r("leaf",-29,-33,.69,117)}${r("leaf",-27,73,.42,155)}
        ${r("leaf",504,-28,.6,-118)}${r("leaf",522,52,.5,-151)}
      </g>
      <g color="#1b614b">
        ${r("frond",-6,5,.4,163)}${r("frond",518,15,.45,-151)}
      </g>
    </svg>
    <div class="sn-lettering">
      <h1 aria-label="Second Nature">${He()}</h1>
      <p>Grow a wild island.<br>Bring the animals home.</p>
    </div>
    <div class="sn-invitation">
      <button type="button">Begin <svg aria-hidden="true" viewBox="0 0 30 20"><path fill="currentColor" d="M2 9H21L15 1L29 10L15 19L21 11H2L0 10Z"/></svg></button>
      <small>Progress stays in this browser.</small>
    </div>`,globalThis.location?.hash==="#cove"&&(t.querySelector("p").innerHTML="Four plants. Six pools.<br>Bring the fireflies home."),globalThis.location?.hash==="#lanterns"&&(t.querySelector("p").innerHTML="Six friends. Six lanterns.<br>Who’s flying above the bay?"),globalThis.location?.hash==="#otter"&&(t.querySelector("p").innerHTML="Two pebbles. One little otter.<br>Who’s on the other bank?"),globalThis.location?.hash==="#river"&&(t.querySelector("p").innerHTML="Wake a river. Grow a forest.<br>Ride to the sea with an otter."),globalThis.location?.hash==="#flock"&&(t.querySelector("p").innerHTML="Fly with Río.<br>Bring the flock home."),globalThis.location?.hash==="#living"&&(t.querySelector("p").innerHTML="Six islands. One living world.<br>Follow the tide."),globalThis.location?.hash==="#beans"&&(t.querySelector("p").innerHTML="Follow one bean.<br>Cross six worlds."),globalThis.location?.hash==="#wild"&&(t.querySelector("p").innerHTML="Six wild neighbors.<br>One sleeping island."),globalThis.location?.hash==="#rail"&&(t.querySelector("p").innerHTML="Build a railway through the trees.<br>Ride the Skygarden Express."),globalThis.location?.hash==="#sea"&&(t.querySelector("p").innerHTML="Sail the Whale Road.<br>Bring a lost calf home."),globalThis.location?.hash==="#festival"&&(t.querySelector("p").innerHTML="Six trails. One hidden spring.<br>Play solo or pass it around."),globalThis.location?.hash==="#stories"&&(t.querySelector("p").innerHTML="One little paper boat.<br>Light its way to the sea."),globalThis.location?.hash==="#profiles"&&(t.querySelector("p").innerHTML="Your island awaits.<br>Choose a player or load a save."),globalThis.location?.hash==="#2076"&&(t.querySelector("p").innerHTML="A letter from 2076.<br>Can you save my school?"),t.querySelector("button").addEventListener("click",e),globalThis.location?.hash==="#wild"&&requestAnimationFrame(()=>t.querySelector("button")?.focus({preventScroll:!0})),!globalThis.location?.hash){const l=h("dialog",{class:"sn-journeys","aria-label":"More adventures"}),n=(o,s)=>h("a",{href:"#"+o,onclick:u=>{u.preventDefault(),l.open&&l.close();try{history.replaceState(null,"",location.pathname+location.search+"#"+o)}catch{location.hash=o}e()}},s),a=h("nav",{class:"sn-quick","aria-label":"Island shortcuts"});for(const[o,s]of[["wild","Play Wild Paths"],["living","Living Islands"],["beans","The Bean Road"]]){const u=h("canvas",{width:160,height:128,"aria-hidden":"true"}),f=u.getContext("2d");if(o==="living")f.fillStyle="#20778c",f.beginPath(),f.ellipse(80,78,72,37,0,0,7),f.fill(),Le(f,84,68,122,.4,{pose:"wave",calm:!0}),f.fillStyle="#ffec8d",f.beginPath(),f.arc(122,28,16,0,7),f.fill();else if(o==="beans"){f.translate(77,68),f.rotate(.65),f.fillStyle="#ffa236",f.strokeStyle="#682933",f.lineWidth=6,f.beginPath(),f.ellipse(0,0,38,61,0,0,Math.PI*2),f.fill(),f.stroke();for(const C of[-1,1])f.beginPath(),f.moveTo(0,-60),f.quadraticCurveTo(C*36,0,0,60),f.stroke();f.fillStyle="#69d467",f.beginPath(),f.ellipse(21,-54,29,12,.2,0,Math.PI*2),f.fill(),f.stroke()}else ge(f,{x:80,y:123,size:130,joy:1});const y=n(o,s);y.prepend(u),a.append(y)}const d=h("button",{type:"button",onclick:()=>l.showModal()},"More adventures"),c=h("div",{class:"sn-options"},[n("river","Riverwild"),d,n("scores","My scores")]),p=h("nav",{"aria-label":"Other journeys"});for(const[o,s,u]of[["otter","Meet an otter","Raise a pup by the river"],["beans","The Bean Road","Carry Amparo’s letter"],["lanterns","Six lanterns","Call the sky whale"],["river","Riverwild","Grow a living valley"],["flock","Fly with Río","Guide the flock"],["rail","Skygarden Express","Build a railway"],["sea","The Whale Road","Bring a calf home"],["festival","Island festival","Play together"],["stories","Island stories","Sail a paper boat"],["profiles","Players & saves","Change player"],["cove","Weekly cove","Solve a puzzle"]]){const f=n(o,s);f.setAttribute("aria-label",s),f.append(h("small",{},u)),p.append(f)}l.append(h("h2",{},"More adventures"),p,h("button",{type:"button",onclick:()=>l.close()},"Back")),t.querySelector(".sn-invitation").append(a,c),t.append(l)}return t}function Ne(){const e=new Qe,t=new ye;t.init({events:new be});let l=!0,n=!0,a=!1;try{n=localStorage.getItem("sn:sound")!=="off",a=localStorage.getItem("sn:seen-title")==="1"}catch{l=!1}function d(o,s){const u=new URL(location.href);for(const f of["island","level","scene"])u.searchParams.delete(f);s&&u.searchParams.set("level",s),o&&u.searchParams.set("scene",o),location.assign(u)}function c(){Me(),d("levels")}const p=me({getLevels:()=>e.listLevels(),sound:{wanted:()=>n,set(o){n=o;try{localStorage.setItem("sn:sound",o?"on":"off")}catch{}t.setEnabled(o)},cue:o=>t.playCue(o)},startLevel:o=>d(null,o.id),onOpenLevel(o){ae();const s=e.listLevels().find(u=>u.id===o);s&&!s.locked?d(s.kind==="craft"?"craft":null,o):c()},onWalkClose:c,onAllLevels:c,onFreePlay(){ae(),ve(),d("freeplay")}});if(document.body.append(p.walk.root),a)p.landOnFoot({first:!0});else{const o=Oe(()=>{o.remove();try{localStorage.setItem("sn:seen-title","1")}catch{}p.landOnFoot({first:!0})});if(!l){const s=o.querySelector("small");s.textContent="Play without saving in this browser.",s.style.display="block"}document.body.append(o)}document.getElementById("loading-screen")?.remove(),Te(),window.__READY__=!0}export{Ne as startIsland};
