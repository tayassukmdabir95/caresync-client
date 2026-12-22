"use client";
import {useState} from "react";
import {toast} from "sonner";
import {Download,ShieldCheck} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Field} from "@/components/ui/field";
import {Dialog} from "@/components/ui/dialog";
import {apiUrl} from "@/lib/api";
import {useAdmin} from "@/components/admin/use-admin";
import Status from "@/components/admin/status";

export default function Doctors(){
 const {rows,error,busy,mutate,reload}=useAdmin("doctors");
 const [filter,setFilter]=useState("all"),[target,setTarget]=useState(null),[decision,setDecision]=useState("approved"),[note,setNote]=useState("");
 async function download(doctor){
  try{
   const res=await fetch(apiUrl+"/admin/doctors/"+doctor._id+"/credential",{credentials:"include",cache:"no-store"});
   if(!res.ok)throw new Error("Credential unavailable");
   const blob=await res.blob();const url=URL.createObjectURL(blob),anchor=document.createElement("a");
   anchor.href=url;anchor.download="credential."+({"application/pdf":"pdf","image/png":"png","image/jpeg":"jpg"}[blob.type]||"bin");
   anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }catch(e){toast.error(e.message)}
 }
 async function review(e){
  e.preventDefault();if(await mutate("doctors/"+target._id+"/review",{decision,revision:target.application.revision,note}))setTarget(null);
 }
 const visible=rows?.filter(d=>filter==="all"||d.verificationStatus===filter);
 return <section>
  <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-3xl font-extrabold">Doctor verification</h1><p className="mt-1 text-sm text-slate-600">Review credentials and manage specialist badges.</p></div><Button onClick={reload}>Refresh</Button></div>
  <div className="my-5 flex flex-wrap gap-2">{["all","pending","approved","rejected"].map(x=><button key={x} aria-pressed={filter===x} onClick={()=>setFilter(x)} className={"rounded-full border px-4 py-2 text-sm font-semibold capitalize "+(filter===x?"bg-primary text-white":"bg-white border-border")}>{x} {rows&&"("+rows.filter(d=>x==="all"||d.verificationStatus===x).length+")"}</button>)}</div>
  {error&&<p role="alert" className="text-rose-700">{error}</p>}
  {!rows&&!error&&<p role="status">Loading doctors…</p>}
  {visible?.length===0&&<p className="rounded-2xl bg-white p-6">No applications in this category.</p>}
  <div className="grid gap-4">{visible?.map(d=><article key={d._id} className="rounded-3xl border border-border bg-white p-5">
   <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-bold">{d.name}</h2><p className="break-all text-sm text-slate-600">{d.email}</p></div><div className="flex gap-2"><Status value={d.status}/><Status value={d.verificationStatus||"pending"}/></div></div>
   {d.application?<><dl className="my-5 grid grid-cols-2 gap-3 rounded-2xl bg-background p-4 text-sm">{[["License",d.application.registrationNumber],["Degree",d.application.qualification],["Department",d.application.department],["Clinic",d.application.clinic],["City",d.application.city],["Experience",d.application.experience+" years"],["Fee",d.application.fee+" BDT"]].map(([k,v])=><div key={k}><dt className="text-slate-500">{k}</dt><dd className="break-words font-semibold">{v}</dd></div>)}</dl>
    <p className="mb-4 break-words text-sm">{d.application.bio}</p>
    <button onClick={()=>download(d)} className="mb-4 flex items-center gap-2 text-sm font-bold text-primary"><Download size={16}/> Download credential</button></>:<p className="my-5 text-sm text-slate-600">Awaiting first application.</p>}
   {d.reviewNote&&<p className="mb-4 text-sm">Review note: {d.reviewNote}</p>}
   <div className="flex flex-wrap gap-2">
    {d.application&&d.verificationStatus==="pending"&&<Button disabled={busy} onClick={()=>{setTarget(d);setDecision("approved");setNote("")}}>Review application</Button>}
    {d.verificationStatus==="approved"&&<Button disabled={busy} onClick={()=>mutate("doctors/"+d._id+"/badge",{verified:!d.verified})}><ShieldCheck size={16}/> {d.verified?"Remove verified badge":"Restore verified badge"}</Button>}
    <Button disabled={busy} className="bg-slate-700 hover:bg-slate-900" onClick={()=>mutate("users/"+d._id,{status:d.status==="active"?"suspended":"active"})}>{d.status==="active"?"Suspend":"Reactivate"}</Button>
   </div>
  </article>)}</div>
  <Dialog title="Review application" open={!!target} onClose={()=>setTarget(null)}>
   <form onSubmit={review} className="grid gap-4">
    <p className="text-sm">{target?.name}</p>
    <Field label="Decision" as="select" value={decision} onChange={e=>setDecision(e.target.value)}><option value="approved">Approve</option><option value="rejected">Reject</option></Field>
    <Field label="Review note" as="textarea" rows={3} required={decision==="rejected"} maxLength={500} value={note} onChange={e=>setNote(e.target.value)}/>
    <Button disabled={busy}>Save decision</Button>
   </form>
  </Dialog>
 </section>
}
