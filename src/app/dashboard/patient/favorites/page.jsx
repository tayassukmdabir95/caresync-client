"use client";
import {useEffect,useState,useCallback} from "react";
import Link from "next/link";
import {Bookmark} from "lucide-react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {Button} from "@/components/ui/button";
import DoctorCard from "@/components/doctors/doctor-card";
export default function Page(){
 const [rows,setRows]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState("");
 const reload=useCallback(async()=>{try{setRows((await api("/favorites")).favorites);setError("")}catch(e){setError(e.message)}},[]);
 useEffect(()=>{const t=setTimeout(()=>void reload(),0);return()=>clearTimeout(t)},[reload]);
 async function remove(id){setBusy(id);try{await api("/favorites/"+id,{method:"DELETE"});setRows(r=>r.filter(x=>x.doctorId!==id));toast.success("Specialist removed")}catch(e){toast.error(e.message)}finally{setBusy("")}}
 return <section className="space-y-5"><div className="monitor rounded-3xl p-6 text-white"><Bookmark size={32} className="text-lime-200"/><h1 className="mt-3 text-3xl font-extrabold">Saved specialists</h1><p className="mt-2 text-sm text-teal-50">Keep track of the specialists you want to revisit.</p><Link href="/doctors" className="mt-4 inline-block rounded-full bg-lime-200 px-4 py-2 text-sm font-bold text-teal-950">Find specialists</Link></div>{error&&<p role="alert" className="text-rose-700">{error}</p>}{!rows&&!error&&<p role="status">Loading saved specialists…</p>}{rows?.length===0&&<p className="rounded-2xl border bg-white p-5">No saved specialists yet.</p>}<div className="grid gap-4 sm:grid-cols-2">{rows?.map(r=><div key={r.doctorId} className="flex flex-col gap-2">{r.doctor?<DoctorCard doctor={r.doctor} booking/>:<p className="rounded-3xl border bg-white p-5">This saved specialist is currently unavailable.</p>}<Button disabled={busy===r.doctorId} onClick={()=>remove(r.doctorId)} className="bg-slate-700">Remove saved specialist</Button></div>)}</div></section>
}
