import { useEffect, useState } from "react";
import { PROJECTS, SITE } from "../data/site";
import { RouterDemo } from "./RouterDemo";
import "./visitor.css";

const modes = ["Hiring", "Build with me", "Playground", "Find a project", "Build log"];
const evidence = [["MAST","2026-12-17","https://github.com/m4stanuj/MAST/commit/a843b88c4b07cd05e8e6ebf604c64dfddd85d409","a843b88c"],["kairocut","2026-12-16","https://github.com/m4stanuj/kairocut/commit/4e4e684b1914b58ac61cca0fa82f57329fabc3ba","4e4e684b"],["M4STCLAW","2026-12-16","https://github.com/m4stanuj/M4STCLAW/commit/a873e67dfe5c611175657262d543568de06f4274","a873e67d"],["semantic-cache-engine","2026-12-16","https://github.com/m4stanuj/semantic-cache-engine/commit/5441eb4a5e20661625a061d517e1489f2b6dfe35","5441eb4a"],["mast-llm-router","2026-12-16","https://github.com/m4stanuj/mast-llm-router/commit/cdbf75a0b28ff7392ff0c1398998573dcff835fc","cdbf75a0"]];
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
 function select(i:number){change(i);mark(s=>s.includes(i)?s:[...s,i])}
 useEffect(()=>{
   function open(){const i=["#hire","#brief","#play","#find","#log"].indexOf(location.hash);if(i>=0){select(i);document.getElementById("studio")?.scrollIntoView()}}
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
 {mode===4&&<><h3>Selected engineering changes</h3><p>Public GitHub snapshots. Open a commit to inspect the diff.</p>{evidence.map(([name,date,url,sha])=><a className="vs-change" key={sha} href={url}><time>{date}</time> {name} <code>{sha} ↗</code></a>)}</>}
 </div>
 {seen.length>0&&<small>{seen.length} of 5 sections explored this visit {seen.length===5&&<a href="https://m4st-sky-city.vercel.app/"> · Visit Sky City ↗</a>}</small>}
 </section>
}
