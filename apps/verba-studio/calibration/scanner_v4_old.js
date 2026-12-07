/* ---------- Scanner (port of verba_real_scanner_v4.py core) ---------- */
const FORMULAIC_VOCAB=["utilize","delve","tapestry","testament","landscape","realm","arena","myriad","plethora","embark","foster","seamless","robust","dynamic","holistic","synergy","paradigm","leverage","unlock","unleash","elevate","revolutionize","underscore","underscores","showcase","showcasing","bolster","harness","multifaceted","nuanced","intricate","comprehensive","cutting-edge","state-of-the-art","unprecedented","game-changer"];
const FORMAL_TRANSITIONS=["moreover","furthermore","additionally","subsequently","consequently","nonetheless","notwithstanding","henceforth","thus","hence","whilst","in conclusion","to summarize","it is important to note","it should be noted","in today's world","navigate the complexities"];
const HEDGING=["might","perhaps","could potentially","arguably","it could be argued","seems to","appears to","possibly","somewhat","to some extent","may or may not","it is possible that"];
const CONCLUSION_CUES=["in summary","overall, this","this demonstrates that","this shows that","this highlights","ultimately, this","this illustrates","to conclude","in essence","at its core","the key takeaway"];
const ENUMERATION=["first,","second,","third,","firstly","secondly","thirdly","there are three","three main","three key"];
const BALANCED=["not only","but also","both","whether","on the one hand","on the other hand"];
const META=["this section will","let's examine","in this response","this post will","i will discuss","we will explore","this will cover","this response will","this discussion will","let us examine","this answer will"];
const STOP=new Set("a an and are as at be because been but by can could did do does for from had has have he her hers him his i if in into is it its may me might more most my no not of on or our ours she should so than that the their theirs them then there these they this those to too us was we were what when where which who why will with would you your yours".split(" "));
const ALWAYS_ABBR=new Set(["dr.","mr.","mrs.","ms.","prof.","sr.","jr.","st.","vs.","e.g.","i.e.","p.","pp."]);
const CTX_ABBR=new Set(["u.s.","u.k.","etc.","inc.","ltd.","corp.","co.","et al."]);
const PARTS=["paid","written","given","made","done","said","seen","known","taken","held","told","found","left","brought","bought","thought","kept","sent","spent","built","sold","understood","chosen","shown","drawn","begun","broken","driven","grown","spoken","stolen","worn","gone"];
const PASSIVE=new RegExp("\\b(?:is|are|was|were|be|been|being)\\s+(?:\\w+ly\\s+){0,2}(?:\\w+ed|"+PARTS.join("|")+")\\b","gi");
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const isAlnum=c=>/[\p{L}\p{N}_]/u.test(c||"");
const norm=t=>t.replace(/\r\n?/g,"\n").trim();
const wcount=t=>(t.match(/[\p{L}\p{N}_]+/gu)||[]).length;
const toks=t=>(t.match(/[\p{L}\p{N}_'’.-]+/gu)||[]).map(w=>w.toLowerCase().replace(/’/g,"'").replace(/^[.'-]+|[.'-]+$/g,"")).filter(Boolean);
function prevTok(t,i){let s=i;while(s>0&&!/\s/.test(t[s-1]))s--;return t.slice(s,i+1).replace(/^["“”'‘’(\[{]+/,"")}
function nextWord(t,i){const m=t.slice(i).match(/[A-Za-z0-9]+/);return m?m[0]:""}
function splitSentences(text){
  text=norm(text);if(!text)return[];const out=[];let start=0,i=0;
  while(i<text.length){const ch=text[i];if(!".!?".includes(ch)){i++;continue}
    let end=i+1;while(end<text.length&&".!?\"'”’)]}".includes(text[end]))end++;
    let b="!?".includes(ch);
    if(ch==="."){
      if(i>0&&/\d/.test(text[i-1])&&/\d/.test(text[i+1]||""))b=false;
      else{let tok=prevTok(text,i),tl=tok.toLowerCase();
        if(/\bet\s+al\.$/i.test(text.slice(Math.max(0,i-12),i+1)))tl="et al.";
        let ni=end;while(ni<text.length&&/\s/.test(text[ni]))ni++;const nc=text[ni]||"",nw=nextWord(text,end);
        if(ALWAYS_ABBR.has(tl))b=false;
        else if(CTX_ABBR.has(tl))b=!((nw&&nw[0]===nw[0].toLowerCase()&&/[a-z]/.test(nw[0]))||/^\d+$/.test(nw));
        else if(/^[A-Za-z]\.$/.test(tok))b=!(nw&&/[A-Z]/.test(nw[0])&&nw.length>1);
        else if(/^(?:[A-Za-z]\.){2,}$/.test(tok))b=!(nw&&/[a-z]/.test(nw[0]));
        else b=true;
        if(ni===end&&nc&&isAlnum(nc))b=false}}
    if(b){const c=text.slice(start,end).trim();if(c)out.push(c);start=end;while(start<text.length&&/\s/.test(text[start]))start++;i=start}else i=end}
  const tail=text.slice(start).trim();if(tail)out.push(tail);return out}
const splitParas=t=>norm(t)?norm(t).split(/\n\s*\n+/).map(p=>p.trim()).filter(Boolean):[];
function phraseRe(p){return new RegExp((isAlnum(p[0])?"(?<![\\p{L}\\p{N}_])":"")+reEsc(p.toLowerCase())+(isAlnum(p[p.length-1])?"(?![\\p{L}\\p{N}_])":""),"giu")}
function findPhrases(sents,list){const found={};for(const p of list){const re=phraseRe(p);let count=0,nums=[];sents.forEach((s,k)=>{const h=s.match(re);if(h){count+=h.length;for(const _ of h)nums.push(k+1)}});if(count)found[p]={count,nums}}return found}
const total=m=>Object.values(m).reduce((a,x)=>a+x.count,0);
const locs=m=>[...new Set(Object.values(m).flatMap(x=>x.nums))].sort((a,b)=>a-b);
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
function cv(v){if(v.length<2)return null;const m=mean(v);if(!m)return null;const sd=Math.sqrt(v.reduce((a,x)=>a+(x-m)**2,0)/(v.length-1));return sd/m}
const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v));
const cwords=t=>new Set(toks(t).filter(w=>w.length>2&&!STOP.has(w)&&!/^\d+$/.test(w)));
function jac(a,b){const u=new Set([...a,...b]);if(!u.size)return 0;let n=0;for(const x of a)if(b.has(x))n++;return n/u.size}
function redundancy(sents){const sets=sents.map(cwords),r=[];for(let i=0;i<sets.length-1;i++){if(sets[i].size<5||sets[i+1].size<5)continue;const s=jac(sets[i],sets[i+1]);if(s>=.45)r.push([i+1,i+2,s])}return r}
function openings(sents){const o={};sents.forEach((s,k)=>{const w=toks(s);if(w.length>=3){const key=w.slice(0,3).join(" ");(o[key]=o[key]||[]).push(k+1)}});for(const k in o)if(o[k].length<2)delete o[k];return o}
function runs(L,tol=2){const r=[];let cur=[];L.forEach((len,i)=>{if(!cur.length){cur=[i];return}const ref=mean(cur.map(j=>L[j]));if(Math.abs(len-ref)<=tol)cur.push(i);else{if(cur.length>=4)r.push(cur.map(j=>j+1));cur=[i]}});if(cur.length>=4)r.push(cur.map(j=>j+1));return r}
const sdens=(c,w,t)=>w<=0?0:clamp((c/w)*1000/t);

function scan(text){
  text=norm(text);const sents=splitSentences(text),paras=splitParas(text);
  const L=sents.map(wcount),PL=paras.map(wcount),W=wcount(text);
  const G={formulaic_vocab:findPhrases(sents,FORMULAIC_VOCAB),transitions:findPhrases(sents,FORMAL_TRANSITIONS),hedging:findPhrases(sents,HEDGING),conclusions:findPhrases(sents,CONCLUSION_CUES),enumeration:findPhrases(sents,ENUMERATION),balanced:findPhrases(sents,BALANCED),meta:findPhrases(sents,META)};
  const ro=openings(sents),rd=redundancy(sents),ur=runs(L),sig=[];
  const scv=cv(L);sig.push({label:"Sentence-length sameness",max:14,pts:14*(scv!=null&&L.length>=8?clamp((.6-scv)/.35):0),why:scv!=null?`Length variation ${scv.toFixed(2)} across ${L.length} sentences (low = samey).`:"Not enough sentences."});
  const pcv=cv(PL);sig.push({label:"Paragraph-length sameness",max:10,pts:10*(pcv!=null&&PL.length>=3?clamp((.45-pcv)/.3):0),why:pcv!=null?`Variation ${pcv.toFixed(2)} across ${PL.length} paragraphs.`:"Not enough paragraphs."});
  const rsc=Object.values(ro).reduce((a,n)=>a+n.length,0);
  sig.push({label:"Repeated sentence openings",max:12,pts:12*clamp(rsc/Math.max(4,sents.length*.5)),why:`${Object.keys(ro).length} repeated three-word opening(s).`,locs:[...new Set(Object.values(ro).flat())]});
  for(const[k,label,w,t]of[["transitions","Stiff transitions",10,8],["meta","Talking about the writing",9,4],["conclusions","Wrap-up and restating cues",9,5],["formulaic_vocab","AI-favourite words",8,7],["enumeration","First/second/third lists",6,5],["balanced","Balanced constructions",4,6]]){
    const c=total(G[k]);let s=sdens(c,W,t);if(k==="enumeration"&&c<2)s=0;
    sig.push({label,max:w,pts:w*s,why:`${c} found${c?": "+Object.keys(G[k]).slice(0,6).map(x=>"“"+x+"”").join(", "):""}.`,locs:locs(G[k])})}
  sig.push({label:"Back-to-back sentences saying the same thing",max:12,pts:12*clamp(rd.reduce((a,x)=>a+x[2],0)/Math.max(1,sents.length*.2)),why:`${rd.length} near-duplicate neighbour pair(s).`,locs:[...new Set(rd.flatMap(x=>[x[0],x[1]]))]});
  const rc=ur.reduce((a,r)=>a+r.length,0);
  sig.push({label:"Runs of same-size sentences",max:6,pts:6*clamp(rc/Math.max(4,sents.length*.5)),why:`${ur.length} run(s) of 4+ similar-length sentences.`,locs:[...new Set(ur.flat())]});
  const rel=.5*clamp(W/600)+.35*clamp(sents.length/15)+.15*(paras.length?clamp(paras.length/5):.25);
  const tmax=sig.reduce((a,s)=>a+s.max,0),raw=100*sig.reduce((a,s)=>a+s.pts,0)/tmax;
  const mapped=5+90/(1+Math.exp(-(raw-35)/12)),adj=50+(mapped-50)*(.45+.55*rel),ai=Math.round(clamp(adj,5,95));
  // sentence assessments
  const R={};const add=(n,r,p)=>(R[n]=R[n]||[]).push([r,p]);
  for(const[g,[r,p]]of Object.entries({transitions:["stiff transition",18],meta:["talks about the writing",22],conclusions:["wrap-up cue",18],formulaic_vocab:["AI-favourite word",12],enumeration:["enumeration cue",10],balanced:["balanced construction",7]}))for(const m of Object.values(G[g]))for(const n of m.nums)add(n,r,p);
  for(const[o,ns]of Object.entries(ro))for(const n of ns)add(n,`repeated opening “${o}”`,18);
  for(const[a,b,s]of rd){const p=Math.round(12+18*clamp((s-.45)/.4));add(a,`very similar to sentence ${b}`,p);add(b,`very similar to sentence ${a}`,p)}
  for(const r of ur)for(const n of r)add(n,"part of a run of same-size sentences",10);
  const ml=L.length?mean(L):0;
  const sa=sents.map((s,k)=>{const n=k+1;let rs=[...(R[n]||[])],sc=18;for(const[,p]of rs)sc+=p;
    if(L.length>=8&&ml&&Math.abs(L[k]-ml)<=1){sc+=5;rs.push(["length right at the average",5])}
    if(/[?!]$/.test(s)){sc-=6;rs.push(["question or exclamation",-6])}
    if(L[k]<=4){sc-=5;rs.push(["very short sentence",-5])}
    if(/\b(?:I|my|me|we|our)\b/.test(s)){sc-=3;rs.push(["first-person voice",-3])}
    return{text:s,ai:Math.round(clamp(sc,5,95)),reasons:[...new Set(rs.filter(r=>r[1]>0).map(r=>r[0]))]}});
  // writing observations for quick fixes
  const lower=text.toLowerCase().replace(/’/g,"'");
  const emd=(text.match(/—|–|(?<!-)--(?!-)/g)||[]).length;
  const passive=(text.match(PASSIVE)||[]).length;
  const commaHeavy=sents.filter(s=>(s.match(/,/g)||[]).length>=3).length;
  const contractions=(lower.match(/\b\w+'(?:t|re|ve|ll|d|m|s)\b/g)||[]).length;
  return{ai,raw,rel,W,sents:sa,signals:sig,G,emd,passive,commaHeavy,contractions,hedges:total(G.hedging)}}

module.exports={scan};
