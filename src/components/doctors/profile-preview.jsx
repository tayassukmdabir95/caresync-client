"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {api} from "@/lib/api";
import DoctorCard from "./doctor-card";
export default function ProfilePreview({id}){
 const [state,setState]=useState({});
 useEffect(()=>{const c=new AbortController();api("/doctors/"+encodeURIComponent(id),{signal:c.signal}).then(setState).catch(e=>{if(!c.signal.aborted)setState({error:e.message})});return()=>c.abort()},[id]);
 if(state.error)return <div><p role="alert">{state.error}</p><Link href="/doctors" className="text-primary underline">Return to specialists</Link></div>;
 if(!state.doctor)return <p role="status">Loading specialist…</p>;
 const d=state.doctor;
 return <section><Link href="/doctors" className="mb-6 inline-block font-bold text-primary">← All specialists</Link><div className="grid gap-6 md:grid-cols-[1fr_2fr]"><DoctorCard doctor={d}/><div className="rounded-3xl border border-border bg-white p-6"><h1 className="text-3xl font-extrabold">About {d.name}</h1><p className="mt-4 leading-7 text-slate-600">{d.bio}</p><p className="mt-4 text-sm">Registration: {d.registrationNumber}</p><p className="mt-6 rounded-xl bg-background p-4 text-sm text-slate-600">Consultation scheduling will be available after the booking feature is connected.</p></div></div></section>;
}
