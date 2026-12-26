import {readFile, writeFile} from "node:fs/promises";
const path=new URL("../src/data/evidence.json",import.meta.url);
const rows=JSON.parse(await readFile(path,"utf8"));
const allowed=new Set(["MAST","M4STCLAW","mast-llm-router","semantic-cache-engine","kairocut"]);
const updated=await Promise.all(rows.map(async row=>{
 const [repo]=row;
 if(!allowed.has(repo))throw Error("Unexpected project");
 try{
  const res=await fetch("https://api.github.com/repos/m4stanuj/"+repo+"/commits?per_page=1",{signal:AbortSignal.timeout(5000),redirect:"error",headers:{"User-Agent":"M4ST-portfolio-build"}});
  if(!res.ok)throw Error(String(res.status));
  const [item]=await res.json();
  if(!/^[0-9a-f]{40}$/.test(item.sha))throw Error("Unexpected commit");
  const date=new Date(item.commit.committer.date).toISOString().slice(0,10);
  if(date<row[1])throw Error("Older timestamp");
  console.log("Verified",repo,item.sha.slice(0,8));
  return [repo,date,"https://github.com/m4stanuj/"+repo+"/commit/"+item.sha,item.sha.slice(0,8)];
 }catch{console.warn("Using saved snapshot for",repo);return row}
}));
await writeFile(path,JSON.stringify(updated,null,2)+"\n");
