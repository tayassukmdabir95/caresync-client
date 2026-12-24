"use client";
import {useState,useEffect} from "react";
import {api} from "@/lib/api";
import {jsonOptions} from "@/lib/files";
import {Field} from "@/components/ui/field";
import {Button} from "@/components/ui/button";
import {toast} from "sonner";
function Catalog({kind}){
 const [rows,setRows]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState(false),[selected,setSelected]=useState(null),[form,setForm]=useState({name:"",description:"",city:"",area:""}),[version,setVersion]=useState(0);
 useEffect(()=>{const c=new AbortController();api("/admin/"+kind,{signal:c.signal}).then(d=>setRows(d[kind])).catch(e=>{if(!c.signal.aborted)setError(e.message)});return()=>c.abort()},[kind,version]);
 function edit(row){setSelected(row?.slug||null);setForm({name:row?.name||"",description:row?.description||"",city:row?.city||"",area:row?.area||""})}
 function field(k){return {value:form[k],onChange:e=>setForm(f=>({...f,[k]:e.target.value}))}}
 async function submit(e){e.preventDefault();setBusy(true);try{await api("/admin/"+kind+(selected?"/"+selected:""),jsonOptions(selected?"PATCH":"POST",form));toast.success(selected?"Listing updated":"Listing created");edit(null);setError("");setVersion(v=>v+1)}catch(e){toast.error(e.message)}finally{setBusy(false)}}
 return <section className="rounded-3xl border bg-white p-5"><h2 className="text-xl font-extrabold capitalize">{kind}</h2><form onSubmit={submit} className="mt-4 space-y-3"><Field label="Name" required maxLength={120} disabled={!!selected} {...field("name")}/>{kind==="clinics"&&<><Field label="City" required maxLength={80} {...field("city")}/><Field label="Area" maxLength={120} {...field("area")}/></>}<Field label="Description" as="textarea" rows={3} maxLength={500} {...field("description")}/><div className="flex flex-wrap gap-2"><Button disabled={busy}>{selected?"Save changes":"Create listing"}</Button>{selected&&<Button type="button" variant="outline" onClick={()=>edit(null)}>Cancel editing</Button>}</div></form>{error&&<p className="mt-4 text-rose-700" role="alert">{error} <button type="button" className="underline" onClick={()=>{setError("");setVersion(v=>v+1)}}>Retry</button></p>}{!rows&&!error&&<p role="status" className="mt-4">Loading listings…</p>}<div className="mt-5 space-y-2">{rows?.map(r=><article key={r.slug} className="rounded-xl border p-3"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="break-words font-bold">{r.name}</h3><p className="break-words text-sm text-slate-600">{r.description}</p>{r.city&&<p className="text-xs">{r.city} · {r.area}</p>}</div><Button variant="outline" type="button" onClick={()=>edit(r)}>Edit</Button></div></article>)}</div></section>
}
export default function Page(){return <section className="space-y-4"><h1 className="text-3xl font-extrabold">Departments & clinics</h1><p className="text-sm text-slate-600">Create and update directory listings. Names are fixed after creation to preserve existing specialist affiliations.</p><div className="grid gap-4 xl:grid-cols-2"><Catalog kind="departments"/><Catalog kind="clinics"/></div></section>}
