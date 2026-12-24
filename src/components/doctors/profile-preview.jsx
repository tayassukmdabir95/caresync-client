"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import Image from "next/image";
import {ArrowLeft,ShieldCheck,MapPin,GraduationCap,BriefcaseMedical,Star,CalendarDays,Building2} from "lucide-react";
import SaveButton from "./save-button";
import ReviewsList from "./reviews-list";
import {api} from "@/lib/api";
export default function ProfilePreview({id}){
 const [state,setState]=useState({});
 const [failed,setFailed]=useState(false);
 const [slots,setSlots]=useState(null);
 useEffect(()=>{const c=new AbortController();api("/doctors/"+encodeURIComponent(id)+"/slots",{signal:c.signal}).then(d=>setSlots(d.slots)).catch(()=>{});return()=>c.abort()},[id]);
 useEffect(()=>{const c=new AbortController();api("/doctors/"+encodeURIComponent(id),{signal:c.signal}).then(setState).catch(e=>{if(!c.signal.aborted)setState({error:e.message})});return()=>c.abort()},[id]);
 if(state.error)return <div className="rounded-3xl border bg-white p-8"><h1 className="text-2xl font-bold">Specialist unavailable</h1><p role="alert" className="mt-3">{state.error}</p><Link href="/doctors" className="mt-5 inline-block font-bold text-primary underline">Return to specialists</Link></div>;
 if(!state.doctor)return <p role="status">Loading specialist…</p>;
 const d=state.doctor;
 const initials=d.name.split(/\s+/).slice(0,2).map(x=>x[0]).join("");
 return <section>
  <Link href="/doctors" className="mb-6 inline-flex items-center gap-2 font-bold text-primary"><ArrowLeft size={18}/> All specialists</Link>
  <div className="monitor flex flex-col gap-6 rounded-[2rem] p-6 text-white sm:flex-row sm:items-center sm:p-9">
   {d.photoURL&&!failed?<Image unoptimized src={d.photoURL} alt="" width={128} height={128} onError={()=>setFailed(true)} referrerPolicy="no-referrer" className="size-32 rounded-3xl object-cover"/>:<div className="grid size-32 shrink-0 place-items-center rounded-3xl bg-[#d8eee6] text-4xl font-extrabold text-primary">{initials}</div>}
   <div className="min-w-0"><p className="flex items-center gap-2 text-sm font-bold text-lime-200"><ShieldCheck size={19}/>{d.isDemo?"Fictional sample profile":"Verified specialist"}</p><h1 className="mt-2 break-words text-3xl font-extrabold sm:text-5xl">{d.name}</h1><p className="mt-2 text-xl text-teal-50">{d.department}</p><p className="mt-3 flex items-center gap-2 text-sm text-teal-100"><MapPin size={17}/>{d.clinic}, {d.city}</p></div>
  </div>
  <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
   <div className="space-y-5"><article className="rounded-3xl border bg-white p-6"><h2 className="text-2xl font-extrabold">Professional overview</h2><p className="mt-4 whitespace-pre-wrap break-words leading-7 text-slate-600">{d.bio||"A professional biography has not been added."}</p><dl className="mt-6 grid gap-5 border-t pt-5 sm:grid-cols-2"><div><dt className="flex items-center gap-2 text-sm text-slate-600"><GraduationCap size={20}/> Qualification</dt><dd className="mt-1 font-bold">{d.qualification}</dd></div><div><dt className="flex items-center gap-2 text-sm text-slate-600"><BriefcaseMedical size={20}/> Experience</dt><dd className="mt-1 font-bold">{d.experience} years</dd></div><div><dt className="text-sm text-slate-600">Registration number</dt><dd className="mt-1 break-words font-bold">{d.registrationNumber}</dd></div><div><dt className="flex items-center gap-2 text-sm text-slate-600"><Star size={19}/> Patient feedback</dt><dd className="mt-1 font-bold">{d.ratingAverage==null?"No reviews yet":Number(d.ratingAverage).toFixed(1)+" / 5 · "+d.ratingCount+" reviews"}</dd></div></dl></article>
   <article className="rounded-3xl border bg-white p-6"><h2 className="flex items-center gap-2 text-xl font-extrabold"><Building2 className="text-primary"/> Clinic affiliation</h2><p className="mt-3 font-bold">{d.clinic}</p><p className="text-slate-600">{d.city}</p><Link className="mt-4 inline-block font-bold text-primary underline" href="/departments">Explore clinics and departments</Link></article><ReviewsList id={d.id}/></div>
   <aside className="rounded-3xl border bg-white p-6 lg:sticky lg:top-24"><CalendarDays className="text-primary" size={30}/><h2 className="mt-3 text-2xl font-extrabold">Book a consultation</h2><p className="mt-5 text-sm text-slate-600">Listed consultation fee</p><p className="text-4xl font-extrabold">৳{Number(d.fee).toLocaleString("en-BD")}</p><p className="mt-3 text-sm leading-6 text-slate-600">Choose a future slot on the booking page. No appointment is reserved by opening the page.</p>{slots&&<div className="mt-4 rounded-xl bg-background p-3 text-sm"><p className="font-bold">{slots.length?slots.length+" available slot"+(slots.length===1?"":"s"):"No future slots currently available"}</p>{slots.slice(0,3).map(s=><p className="mt-1 text-slate-600" key={s.id}>{s.date} · {s.startTime} · {s.mode==="online"?"Online":"In person"}</p>)}{slots.length>0&&<p className="mt-1 text-xs text-slate-500">Bangladesh time</p>}</div>}<Link href={"/book/"+d.id} className="mt-5 block rounded-xl bg-primary p-3.5 text-center font-bold text-white">Continue to booking</Link><SaveButton id={d.id}/>{d.isDemo&&<p className="mt-3 text-xs text-slate-500">Sample profile — not a real medical service.</p>}</aside>
  </div>
 </section>;
}
