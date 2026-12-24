"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {ArrowLeft,Building2,Stethoscope,MapPin,ArrowUpRight} from "lucide-react";
import {api} from "@/lib/api";
export default function CatalogDetail({kind,id}){
 const [state,setState]=useState({});
 useEffect(()=>{const c=new AbortController();api("/"+kind+"/"+encodeURIComponent(id),{signal:c.signal}).then(setState).catch(e=>{if(!c.signal.aborted)setState({error:e.message})});return()=>c.abort()},[id,kind]);
 if(state.error)return <div className="rounded-3xl border bg-white p-8"><h1 className="text-2xl font-bold">Listing unavailable</h1><p role="alert" className="mt-3">{state.error}</p><Link href="/departments" className="mt-4 inline-block text-primary underline">Back to directory</Link></div>;
 if(!state.item)return <p role="status">Loading listing…</p>;
 const d=state.item,clinic=kind==="clinics",Icon=clinic?Building2:Stethoscope;
 const href="/doctors?"+new URLSearchParams(clinic?{q:d.name,city:d.city||""}:{department:d.name});
 return <section><Link href="/departments" className="mb-6 inline-flex items-center gap-2 font-bold text-primary"><ArrowLeft size={18}/> Clinics & departments</Link>
  <div className="monitor rounded-[2rem] p-8 text-white sm:p-12"><Icon size={48} className="text-lime-200"/><h1 className="mt-5 text-4xl font-extrabold sm:text-5xl">{d.name}</h1>{clinic&&<p className="mt-3 flex items-center gap-2"><MapPin size={18}/>{[d.area,d.city].filter(Boolean).join(", ")}</p>}{d.isDemo&&<p className="mt-3 text-sm text-lime-200">Fictional sample listing</p>}</div>
  <div className="mt-6 grid gap-5 md:grid-cols-[2fr_1fr]"><article className="rounded-3xl border bg-white p-6"><h2 className="text-2xl font-extrabold">Overview</h2><p className="mt-4 whitespace-pre-wrap break-words leading-7 text-slate-600">{d.description||"Browse the directory to find specialists in this listing."}</p></article><aside className="rounded-3xl border bg-white p-6"><h2 className="text-xl font-extrabold">Find a specialist</h2><p className="mt-3 text-sm text-slate-600">Review profiles, fees and consultation options.</p><Link href={href} className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-primary p-3 font-bold text-white">Browse doctors <ArrowUpRight size={17}/></Link></aside></div>
 </section>
}
