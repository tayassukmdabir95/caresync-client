"use client";
import {useCallback,useEffect,useState} from "react";
import Link from "next/link";
import {UsersRound,RefreshCw,Clock} from "lucide-react";
import {api} from "@/lib/api";
import {Button} from "@/components/ui/button";
import {Field} from "@/components/ui/field";
import {niceDate,modes} from "@/components/booking/time";
export default function Page(){
 const [rows,setRows]=useState(null),[error,setError]=useState(""),[filter,setFilter]=useState("");
 const reload=useCallback(async()=>{try{setRows((await api("/consultations/queue")).appointments);setError("")}catch(e){setError(e.message)}},[]);
 useEffect(()=>{const t=setTimeout(()=>void reload(),0);const i=setInterval(reload,10000);return()=>{clearTimeout(t);clearInterval(i)}},[reload]);
 const shown=rows?.filter(a=>!filter||a.status===filter);
 return <section className="space-y-5"><div className="monitor rounded-3xl p-6 text-white"><UsersRound size={32} className="text-lime-200"/><h1 className="mt-4 text-3xl font-extrabold">Patient queue</h1><p className="mt-2 text-sm text-teal-50">Verified paid consultations assigned to you. Refreshes every ten seconds.</p><Button variant="light" className="mt-4" onClick={reload}><RefreshCw size={16}/> Refresh</Button></div>
 <div className="grid grid-cols-3 gap-2">{["confirmed","in-progress","completed"].map(s=><div key={s} className="rounded-2xl border bg-white p-3"><p className="text-xs capitalize text-slate-600">{s}</p><p className="mt-2 text-2xl font-extrabold">{rows?.filter(a=>a.status===s).length||0}</p></div>)}</div>
 <Field as="select" label="Visit stage" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All visits</option>{["confirmed","in-progress","completed"].map(s=><option value={s} key={s}>{s}</option>)}</Field>{error&&<p role="alert" className="text-rose-700">{error}</p>}{!rows&&!error&&<p role="status">Loading queue…</p>}{shown?.length===0&&<p className="rounded-2xl border bg-white p-5">No paid appointments in this view.</p>}
 {shown?.map(a=><article key={a.id} className="flex flex-wrap items-start justify-between gap-4 rounded-3xl border bg-white p-5"><div className="min-w-0"><h2 className="text-xl font-extrabold break-words">{a.patientName}</h2><p className="mt-2 flex gap-2 text-sm text-slate-600"><Clock size={17}/>{niceDate(a.date)} · {a.startTime}–{a.endTime}</p><p className="mt-1 text-sm text-slate-600">{modes[a.mode]} · Attendance: {a.attendance}</p></div><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#e4f2eb] px-3 py-1 text-xs font-bold capitalize text-primary">{a.status}</span><Link href={"/dashboard/operator/queue/"+a.id} className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-white">Open visit</Link></div></article>)}</section>
}
