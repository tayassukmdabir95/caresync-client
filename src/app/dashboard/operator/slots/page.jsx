"use client";
import {useCallback,useEffect,useState} from "react";
import {CalendarDays,Clock,Plus,RefreshCw} from "lucide-react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {jsonOptions} from "@/lib/files";
import {Field} from "@/components/ui/field";
import {Button} from "@/components/ui/button";
import {Dialog} from "@/components/ui/dialog";
import {dhakaDate,niceDate,taka,modes} from "@/components/booking/time";
const blank=()=>({date:dhakaDate(),startTime:"09:00",endTime:"09:30",fee:"800",mode:"in-person"});
export default function Page(){
 const [rows,setRows]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState(false),[editing,setEditing]=useState(null),[form,setForm]=useState(blank),[deleting,setDeleting]=useState(null);
 const reload=useCallback(async()=>{setError("");try{setRows((await api("/slots")).slots)}catch(e){setError(e.message)}},[]);
 useEffect(()=>{const t=setTimeout(()=>void reload(),0);return()=>clearTimeout(t)},[reload]);
 const change=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
 function open(slot){setEditing(slot||{});setForm(slot?{date:slot.date,startTime:slot.startTime,endTime:slot.endTime,fee:String(slot.fee),mode:slot.mode}:blank())}
 async function save(e){e.preventDefault();setBusy(true);try{await api("/slots"+(editing.id?"/"+editing.id:""),jsonOptions(editing.id?"PATCH":"POST",{...form,fee:Number(form.fee)}));toast.success("Slot saved");setEditing(null);await reload()}catch(e){toast.error(e.message)}finally{setBusy(false)}}
 async function remove(){setBusy(true);try{await api("/slots/"+deleting.id,{method:"DELETE"});toast.success("Slot removed");setDeleting(null);await reload()}catch(e){toast.error(e.message)}finally{setBusy(false)}}
 const counts=(rows||[]).filter(s=>new Date(s.startAt)>new Date());
 return <section className="space-y-5"><div className="monitor rounded-3xl p-6 text-white"><CalendarDays size={30} className="text-lime-200"/><h1 className="mt-4 text-3xl font-extrabold">Schedule & slots</h1><p className="mt-2 text-sm text-teal-50">Set your consultation availability. All times are Bangladesh time (UTC+6).</p><div className="mt-5 flex flex-wrap gap-3"><Button onClick={()=>open()} className="bg-lime-200 text-teal-950 hover:bg-lime-300"><Plus size={17}/> Add slot</Button><Button variant="light" onClick={reload}><RefreshCw size={16}/> Refresh</Button></div></div>
 <div className="grid grid-cols-2 gap-3"><div className="rounded-2xl border bg-white p-4"><p className="text-sm text-slate-600">Upcoming slots</p><p className="text-3xl font-extrabold">{counts.length}</p></div><div className="rounded-2xl border bg-white p-4"><p className="text-sm text-slate-600">Available</p><p className="text-3xl font-extrabold">{counts.filter(s=>s.status==="available").length}</p></div></div>
 {error&&<p role="alert" className="text-rose-700">{error}</p>}{!rows&&!error&&<p role="status">Loading schedule…</p>}{rows?.length===0&&<p className="rounded-2xl border bg-white p-5">No slots yet. Approved specialists can add their first slot.</p>}
 {rows?.map(s=><article key={s.id} className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border bg-white p-5"><div><h2 className="font-extrabold">{niceDate(s.date)}</h2><p className="mt-2 flex items-center gap-2 text-sm"><Clock size={16}/>{s.startTime}–{s.endTime} · {modes[s.mode]}</p><p className="mt-1 text-sm text-slate-600">{s.clinic} · {taka(s.fee)}</p></div><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#e4f2eb] px-3 py-1 text-xs font-bold uppercase text-primary">{new Date(s.startAt)<=new Date()?"Past":s.status}</span>{s.status==="available"&&new Date(s.startAt)>new Date()&&<><Button disabled={busy} onClick={()=>open(s)}>Edit</Button><Button disabled={busy} onClick={()=>setDeleting(s)} className="bg-slate-700">Remove</Button></>}</div></article>)}
 <Dialog title={editing?.id?"Edit slot":"Add consultation slot"} open={!!editing} onClose={()=>!busy&&setEditing(null)}><form onSubmit={save} className="grid gap-3"><Field label="Date" type="date" min={dhakaDate()} value={form.date} onChange={change("date")} required/><div className="grid grid-cols-2 gap-2"><Field label="Start time" type="time" value={form.startTime} onChange={change("startTime")} required/><Field label="End time" type="time" value={form.endTime} onChange={change("endTime")} required/></div><Field label="Consultation fee (৳)" type="number" min={10} max={100000} step={1} value={form.fee} onChange={change("fee")} required/><Field label="Mode" as="select" value={form.mode} onChange={change("mode")}><option value="in-person">In person</option><option value="online">Online</option></Field><p className="text-sm text-slate-600">Doctor and clinic are assigned automatically from your verified profile.</p><Button disabled={busy}>{busy?"Saving…":"Save slot"}</Button></form></Dialog>
 <Dialog title="Remove slot?" open={!!deleting} onClose={()=>!busy&&setDeleting(null)}><p className="mb-4 text-sm">This removes your available slot from the directory.</p><Button disabled={busy} onClick={remove}>Confirm removal</Button></Dialog>
 </section>
}
