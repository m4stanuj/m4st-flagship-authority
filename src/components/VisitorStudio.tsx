import { useEffect, useState } from "react";
import { PROJECTS, SITE } from "../data/site";
import { RouterDemo } from "./RouterDemo";
import "./visitor.css";

const modes = ["Hiring", "Build with me", "Playground", "Find a project", "Build log","Pet guide"];
import evidence from "../data/evidence.json";
const historyRows=[["2026-04-20","M4STCLAW","Coordinating agents and keeping track of their work"],["2026-05-10","MAST","Bringing developer tools into a single workspace"],["2026-05-29","mast-llm-router","Recovering when an AI provider hits its limits"],["2026-07-28","mast-designs","Exploring different ways to present a portfolio"],["2026-12-05","kairocut","Automating video cuts with Python and FFmpeg"],["2026-12-12","m4st-sky-city","Building a portfolio you can walk through"],["2026-12-16","m4st-flagship-authority","Bringing the projects together in one place"]];
const guideRoutes=[
 ["I want to hire Anuj","Start with the one-page résumé, then inspect the repositories for the work that fits your role.",0,0,"Review experience"],
 ["My AI API keeps failing","Trigger a rate limit and watch the example switch providers. The source link opens the actual router.",2,0,"Try failover"],
 ["I edit video","Compare the original reel with a shorter playback using two sample cuts.",2,1,"Open the editing demo"],
 ["I need automation","Estimate the scope of a sprint and bring your requirements into the contact form.",1,0,"Plan a project"],
 ["How did M4ST start?","Follow the public repository history from the first operator project to Sky City.",4,0,"Explore the timeline"]
] as const;
const labs = ["AI routing", "Video cuts", "Agent mission", "Cache"];
const missions = [
  ["Plan", "Pick a task and identify its inputs."],
  ["Build", "Prepare a change in an isolated workspace."],
  ["Review", "Check the change against the task and its limits."],
  ["Test", "Run the checks. A failure sends the change back for revision."],
  ["Ready for review", "The simulation ends here. Publishing is a separate decision."]
];

function Lab({index, lite}:{index:number;lite:boolean}) {
 const [step,setStep]=useState(0);
 const [retries,setRetries]=useState(0);
 const [cut,setCut]=useState(true);
 const [prompt,setPrompt]=useState("Explain MCP");
 const [keys,setKeys]=useState<string[]>([]);
 const [result,setResult]=useState("");
 if(index===0)return <RouterDemo/>;
 if(index===1)return <div>
   <h3>Cut the pauses</h3><p>Try a sample edit. The local player skips seconds 1–2 and 3–4 in the KairoCut reel. The original file stays intact.</p>
   <video key={String(cut)} controls playsInline muted preload={lite?"none":"metadata"} poster="/scenes/kairocut-creative.webp" src="/reels/kairocut-director.mp4" onTimeUpdate={e=>{const v=e.currentTarget;if(cut&&!v.paused)for(const t of [1,3])if(v.currentTime>=t&&v.currentTime<t+1&&v.duration>t+1)v.currentTime=t+1}}/>
   <button aria-pressed={cut} onClick={()=>setCut(!cut)}>{cut?"Play original instead":"Try the shorter cut"}</button> <a href="https://github.com/m4stanuj/kairocut">KairoCut source ↗</a>
 </div>;
 if(index===2)return <div><h3>Fix a broken export</h3><p>Agent workflow simulation · {retries} revisions</p>
 <div className="vs-flow">{missions.map(([name],i)=><button key={name} aria-pressed={step===i} onClick={()=>setStep(i)}>{name}</button>)}</div>
 <p role="status">{missions[step][1]}</p>
 <button onClick={()=>{if(step===4)setRetries(0);setStep((step+1)%5)}}>{step===4?"Restart mission":step===3?"Pass tests":"Next step"}</button>
 {step===3&&<button onClick={()=>{setRetries(retries+1);setStep(1)}}>Fail tests</button>} <a href="https://github.com/m4stanuj/M4STCLAW">M4STCLAW source ↗</a></div>;
 return <div><h3>Can we reuse this request?</h3><p>Run a phrase twice to see a cache hit. This local example compares exact text after trimming spaces. The full engine also supports similarity matching.</p>
 <form onSubmit={e=>{e.preventDefault();const k=prompt.trim();if(!k)return;const hit=keys.includes(k);setResult(hit?"Hit · reused the saved key":"Miss · stored a new key");setKeys([k,...keys.filter(x=>x!==k)].slice(0,5))}}>
 <input aria-label="Cache phrase" value={prompt} maxLength={120} onChange={e=>setPrompt(e.target.value)}/><button disabled={!prompt.trim()}>Run phrase</button>
 <button type="button" onClick={()=>{setKeys([]);setResult("Cleared")}}>Clear</button></form>
 <p role="status">{result} · {keys.length}/5 slots</p><a href="https://github.com/m4stanuj/semantic-cache-engine">Cache engine source ↗</a></div>
}

export function VisitorStudio({lite,toggle}:{lite:boolean;toggle:()=>void}){
 const [mode,change]=useState(0),[lab,choose]=useState(0),[query,search]=useState(""),[seen,mark]=useState<number[]>([]);
 const [route,setRoute]=useState(0);
 const [remember,savePreference]=useState(false);
 const [storageError,setStorageError]=useState(false);
 const guide=guideRoutes[route];
 useEffect(()=>{try{const raw=localStorage.getItem("m4st_passport_v1");if(raw){const ids=JSON.parse(raw);if(Array.isArray(ids)){mark(modes.map((_,i)=>i).filter(i=>ids.includes(i)));savePreference(true)}}}catch{setStorageError(true)}},[]);
 useEffect(()=>{if(remember)try{localStorage.setItem("m4st_passport_v1",JSON.stringify(seen))}catch{setStorageError(true);savePreference(false)}},[remember,seen]);
 function select(i:number){change(i);mark(s=>s.includes(i)?s:[...s,i])}
 useEffect(()=>{
   function open(){const i=["#hire","#brief","#play","#find","#log","#guide"].indexOf(location.hash);if(i>=0){select(i);document.getElementById("studio")?.scrollIntoView()}}
   function shortcut(e:KeyboardEvent){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();select(3);requestAnimationFrame(()=>document.getElementById("project-query")?.focus())}}
   open();window.addEventListener("hashchange",open);window.addEventListener("keydown",shortcut);
   return ()=>{window.removeEventListener("hashchange",open);window.removeEventListener("keydown",shortcut)}
 },[]);
 const words=query.toLowerCase().split(/\W+/).filter(w=>w&&!["show","me","your","the","an","a","for","i","need","about","projects","find","with","how","do","you","what","can"].includes(w));
 const results=PROJECTS.map(p=>({p,score:words.filter(w=>[p.name,p.tag,p.summary,...p.stack].join(" ").toLowerCase().includes(w)).length})).filter(x=>!words.length||x.score).sort((a,b)=>b.score-a.score);
 return <section id="studio" className="vs" aria-label="Explore Anuj’s work">
 <div className="vs-bar"><img width="48" height="48" src="/pets/m4st/expr/02_wave_greeting.webp" alt=""/><strong>What brings you here?</strong><button aria-pressed={lite} onClick={toggle}>{lite?"Enable 3D":"Lite mode"}</button></div>
 <div className="vs-flow">{modes.map((name,i)=><button key={name} onClick={()=>select(i)} aria-pressed={i===mode}>{name}</button>)}<button onClick={()=>{select(2);choose((lab+1+Math.floor(Math.random()*3))%4)}}>Surprise me ↗</button></div>
 <div className="vs-body" key={mode}>
 {mode===0&&<><h3>Anuj · Independent developer</h3><p>I’m a BCA student in Bareilly, India. I build tools that route AI requests around failures, turn video into editable timelines and coordinate agent workflows.</p>
 <div className="vs-flow"><a href="/resume/">Résumé & PDF</a><a href="/work">Engineering work</a><a href={"mailto:"+SITE.email+"?subject=Engineering%20opportunity"}>Email Anuj</a></div></>}
 {mode===1&&<><h3>What are you trying to build?</h3><p>Start with the outcome, the tools you use today and one example of a successful result.</p><div className="vs-flow"><a href="#estimator">Estimate a sprint</a><a href="/services">Compare services</a><a href="#contact-section">Send a brief</a></div></>}
 {mode===2&&<><div className="vs-flow">{labs.map((x,i)=><button key={x} onClick={()=>choose(i)} aria-pressed={lab===i}>{x}</button>)}</div><Lab key={lab} index={lab} lite={lite}/></>}
 {mode===3&&<><label htmlFor="project-query">Search projects and skills · Ctrl / ⌘ K</label><input id="project-query" placeholder="Try video editing, SQLite or Python" value={query} onChange={e=>search(e.target.value)}/>
 <p role="status">{results.length?results.length+" matching projects":"Try another tool or skill."} · Local keyword search</p>
 {results.map(({p})=><details key={p.id}><summary>{p.name} · {p.tag}</summary><p>{p.summary}</p><a href={p.repoUrl}>Open repository ↗</a></details>)}</>}
 {mode===4&&<><h3>Selected engineering changes</h3><p>Each build checks GitHub and keeps a saved snapshot if the request fails. Open any commit to see the diff.</p>{evidence.map(([name,date,url,sha])=><a className="vs-change" key={sha} href={url}><time>{date}</time> {name} <code>{sha} ↗</code></a>)}<details className="vs-history"><summary>How M4ST grew</summary><p>I’m Anuj, a BCA student in Bareilly. I work on AI reliability, editing tools and interactive worlds. These dates show when I created each GitHub repository.</p>{historyRows.map(([date,name,story])=><article key={name}><small>{date}</small><a href={"https://github.com/m4stanuj/"+name}>{name} ↗</a><p>{story}</p></article>)}</details></>}
 {mode===5&&<div className="vs-guide"><img src="/pets/m4st/expr/02_wave_greeting.webp" alt="" width="80" height="80"/><h3>Let me show you around.</h3><label htmlFor="tour-choice">Choose your goal</label><select id="tour-choice" value={route} onChange={e=>setRoute(Number(e.target.value))}>{guideRoutes.map(([title],i)=><option key={title} value={i}>{title}</option>)}</select><p role="status">{guide[1]}</p><button onClick={()=>{choose(guide[3]);select(guide[2])}}>{guide[4]} →</button></div>}
 </div>
 <details className="vs-passport"><summary>Visitor passport · {seen.length}/{modes.length}</summary>
 <p>{seen.length===modes.length?"All six stops explored.": "Explore each section to complete your tour."}</p>
 <progress max={modes.length} value={seen.length} aria-label="Tour progress"/>
 <label><input type="checkbox" checked={remember} onChange={e=>{savePreference(e.target.checked);if(!e.target.checked)try{localStorage.removeItem("m4st_passport_v1")}catch{setStorageError(true)}}}/> Remember progress on this browser</label>
 <button onClick={()=>mark([])}>Reset progress</button>
 {storageError&&<p>Browser storage unavailable. Progress may not persist.</p>}
 {seen.length===modes.length&&<a href="https://m4st-sky-city.vercel.app/">Explore Sky City ↗</a>}</details>
 </section>
}
