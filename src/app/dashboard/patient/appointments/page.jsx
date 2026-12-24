"use client";
import {useCallback,useEffect,useState} from "react";
import Link from "next/link";
import {CalendarDays,RefreshCw} from "lucide-react";
import {api} from "@/lib/api";
import {Button} from "@/components/ui/button";
import {Field} from "@/components/ui/field";
import AppointmentCard from "@/components/booking/appointment-card";
export default function Page(){
 const [rows,setRows]=useState(null),[error,setError]=useState(""),[filter,setFilter]=useState("");
 const reload=useCallback(async()=>{try{setRows((await api("/appointments")).appointments);setError("")}catch(e){setError(e.message)}},[]);
 useEffect(()=>{const t=setTimeout(()=>void reload(),0);const i=setInterval(reload,10000);return()=>{clearTimeout(t);clearInterval(i)}},[reload]);
 const shown=rows?.filter(a=>!filter||a.status===filter);
 return <section className="space-y-5"><div className="monitor rounded-3xl p-6 text-white"><CalendarDays className="text-lime-200" size={30}/><h1 className="mt-4 text-3xl font-extrabold">My appointments</h1><p className="mt-2 text-sm text-teal-50">Track your upcoming and past consultations. Status refreshes every ten seconds.</p><div className="mt-4 flex flex-wrap gap-3"><Link href="/doctors" className="rounded-full bg-lime-200 px-4 py-2 text-sm font-bold text-teal-950">Find specialists</Link><Button variant="light" onClick={reload}><RefreshCw size={16}/> Refresh</Button></div></div>
 <Field label="Filter by status" as="select" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All appointments</option>{["pending","confirmed","in-progress","completed","cancelled"].map(s=><option value={s} key={s}>{s[0].toUpperCase()+s.slice(1)}</option>)}</Field>
 {error&&<p role="alert" className="text-rose-700">{error}</p>}{!rows&&!error&&<p role="status">Loading appointments…</p>}{shown?.length===0&&<p className="rounded-2xl border bg-white p-5">No appointments in this view.</p>}{shown?.map(a=><AppointmentCard key={a.id} a={a} reload={reload}/>)}</section>
}
