"use client";
import {useEffect,useState} from "react";
import {ArrowLeft,ArrowRight,Quote,ShieldCheck} from "lucide-react";
import {api} from "@/lib/api";
const examples=[
 {quote:"I want to check the specialty and consultation fee before making a booking.",title:"Finding the right specialist"},
 {quote:"I prefer to choose a consultation time that fits my work schedule.",title:"Planning a visit"},
 {quote:"Having my appointment details in one place would make follow-up easier.",title:"Managing care"},
];
export default function Trust(){
 const [stats,setStats]=useState(null),[index,setIndex]=useState(0);
 useEffect(()=>{const c=new AbortController();api("/doctors/metrics",{signal:c.signal}).then(setStats).catch(()=>{});return()=>c.abort()},[]);
 const move=delta=>setIndex(i=>(i+delta+examples.length)%examples.length);
 return <section className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
  <div className="rounded-[2rem] bg-[#0c3e3c] p-7 text-white sm:p-10">
   <ShieldCheck size={30} className="text-lime-200"/><h2 className="mt-4 text-3xl font-extrabold tracking-tight">A directory you can explore</h2><p className="mt-2 text-sm leading-6 text-teal-50/80">Live counts from the CareSync directory. Sample listings may be included during development.</p>
   <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/20 pt-6">{[["specialists","Verified specialists"],["departments","Departments"],["clinics","Clinics"]].map(([key,label])=><div key={key}><p className="text-3xl font-extrabold text-lime-200">{stats?.[key]??"—"}</p><p className="mt-2 text-xs text-teal-50">{label}</p></div>)}</div>
  </div>
  <div className="flex flex-col rounded-[2rem] border border-border bg-white p-7 sm:p-10">
   <div className="flex items-center justify-between gap-4"><div><h2 className="text-2xl font-extrabold">What matters to patients</h2><p className="mt-1 text-sm text-slate-600">Illustrative feedback · fictional examples</p></div><Quote size={30} className="shrink-0 text-primary"/></div>
   <div aria-live="polite" className="my-6 flex-1"><blockquote className="text-2xl font-bold leading-snug tracking-tight">“{examples[index].quote}”</blockquote><p className="mt-4 text-sm font-semibold text-primary">{examples[index].title}</p></div>
   <div className="flex items-center justify-between border-t border-border pt-5"><div className="flex gap-2">{examples.map((_,i)=><button key={i} onClick={()=>setIndex(i)} aria-label={"Feedback "+(i+1)} aria-pressed={i===index} className={"size-3 rounded-full "+(i===index?"bg-primary":"bg-slate-300")}/>)}</div><div className="flex gap-2"><button aria-label="Previous feedback" onClick={()=>move(-1)} className="rounded-full border border-border p-3 hover:bg-teal-50"><ArrowLeft size={18}/></button><button aria-label="Next feedback" onClick={()=>move(1)} className="rounded-full bg-primary p-3 text-white hover:bg-teal-900"><ArrowRight size={18}/></button></div></div>
  </div>
 </section>
}
