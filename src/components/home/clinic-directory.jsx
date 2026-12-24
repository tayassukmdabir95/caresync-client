"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Building2,MapPin} from "lucide-react";
import {api} from "@/lib/api";
import {Departments} from "./discovery";
export default function ClinicDirectory({compact=false}){
 const [state,setState]=useState({});
 useEffect(()=>{const c=new AbortController();api("/clinics",{signal:c.signal}).then(setState).catch(e=>{if(!c.signal.aborted)setState({error:e.message})});return()=>c.abort()},[]);
 return <div className="space-y-12">{!compact&&<><div><h1 className="text-4xl font-extrabold">Clinics & departments</h1><p className="mt-3 text-slate-600">Explore the CareSync directory by facility or specialty.</p></div><Departments detail/></>}<section>{!compact&&<h2 className="mb-5 text-3xl font-extrabold">Clinic directory</h2>}
 {state.error&&<p role="alert">{state.error}</p>}{!state.clinics&&!state.error&&<p role="status">Loading clinics…</p>}
 {state.clinics?.length===0&&<p>No clinics listed yet.</p>}
 <div className="grid gap-4 sm:grid-cols-2">{state.clinics?.map(c=><article key={c.id} className="rounded-3xl border border-border bg-white p-6"><Building2 className="mb-4 text-primary" size={30}/><h3 className="text-xl font-bold">{c.name}</h3><p className="mt-2 flex gap-2 text-slate-600"><MapPin size={18}/>{c.area&&c.area+", "}{c.city}</p>{c.isDemo&&<p className="mt-2 text-xs text-slate-500">Sample clinic</p>}{c.description&&<p className="mt-3 text-sm">{c.description}</p>}<Link href={"/clinics/"+encodeURIComponent(c.slug)} className="mt-5 inline-block font-bold text-primary">View clinic details →</Link></article>)}</div>
 </section></div>
}
