"use client";
import {useCallback,useEffect,useState} from "react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {Field} from "@/components/ui/field";
import {Button} from "@/components/ui/button";
const labels={open:"Open","in-progress":"In progress",resolved:"Resolved"};
export default function Page(){
 const [filter,setFilter]=useState(""),[page,setPage]=useState(1),[data,setData]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const reload=useCallback(async()=>{setError("");try{setData(await api("/admin/tickets?"+new URLSearchParams({page:String(page),status:filter})))}catch(e){setError(e.message)}},[filter,page]);
 useEffect(()=>{const t=setTimeout(()=>void reload(),0);return()=>clearTimeout(t)},[reload]);
 async function update(id,status){setBusy(true);try{await api("/admin/tickets/"+id,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});toast.success("Ticket updated");await reload()}catch(e){toast.error(e.message)}finally{setBusy(false)}}
 return <section className="space-y-4"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-3xl font-extrabold">Support tickets</h1><Button onClick={reload} disabled={busy}>Refresh</Button></div><Field as="select" label="Filter by status" value={filter} onChange={e=>{setFilter(e.target.value);setPage(1);setData(null)}}><option value="">All statuses</option>{Object.entries(labels).map(([key,text])=><option key={key} value={key}>{text}</option>)}</Field>
 {error&&<p role="alert" className="text-rose-700">{error}</p>}{!data&&!error&&<p role="status">Loading tickets…</p>}
 {data&&<><p className="text-sm text-slate-600">{data.total} tickets</p>{!data.tickets.length&&<p className="rounded-2xl border bg-white p-5">No tickets in this view.</p>}{data.tickets.map(t=><article key={t.id} className="rounded-3xl border bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><h2 className="break-words text-lg font-extrabold">{t.subject}</h2><p className="break-all text-sm text-slate-600">{t.name} · {t.email}</p></div><span className="rounded-full bg-[#e5f1eb] px-3 py-1 text-sm font-bold text-primary">{labels[t.status]}</span></div><p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6">{t.message}</p><p className="mt-3 text-xs text-slate-500">{new Date(t.createdAt).toLocaleString()}</p><div className="mt-4 flex flex-wrap gap-2">{Object.entries(labels).filter(([key])=>key!==t.status).map(([key,label])=><Button key={key} disabled={busy} onClick={()=>update(t.id,key)}>Mark {label.toLowerCase()}</Button>)}</div></article>)}
 <div className="flex items-center gap-3">{page>1&&<Button onClick={()=>{setPage(page-1);setData(null)}}>Previous</Button>}<span className="text-sm">Page {page} of {Math.max(data.totalPages,1)}</span>{page<data.totalPages&&<Button onClick={()=>{setPage(page+1);setData(null)}}>Next</Button>}</div></>}
 </section>
}
