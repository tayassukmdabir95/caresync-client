"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight,MapPin,Star,ShieldCheck} from "lucide-react";

export default function DoctorCard({doctor:d,booking=false}){
 const [failed,setFailed]=useState(false);
 const initials=(d.name||"Specialist").split(/\s+/).slice(0,2).map(x=>x[0]).join("");
 return <article className="flex h-full flex-col rounded-3xl border border-border bg-white p-5 transition hover:border-teal-400 hover:shadow-md">
  <div className="flex items-start gap-3">
   {d.photoURL&&!failed?<Image unoptimized src={d.photoURL} alt="" width={64} height={64} referrerPolicy="no-referrer" onError={()=>setFailed(true)} className="size-16 shrink-0 rounded-2xl object-cover"/>:<div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[#d9efea] text-xl font-extrabold text-primary">{initials}</div>}
   <div className="min-w-0 flex-1"><p className="flex items-center gap-1 text-xs font-bold text-primary"><ShieldCheck size={15} className="shrink-0"/>{d.isDemo?"Sample listing":"Verified"}</p><h3 className="mt-1 break-words text-lg font-extrabold leading-snug">{d.name}</h3><p className="text-sm text-slate-600">{d.department}</p></div>
  </div>
  <p className="mt-4 min-h-10 text-sm text-slate-600">{d.qualification} · {d.experience} years experience</p>
  <p className="mt-2 flex items-start gap-1.5 text-sm"><MapPin size={15} className="mt-0.5 shrink-0 text-primary"/><span>{d.clinic}, {d.city}</span></p>
  <p className="mt-2 flex items-center gap-1.5 text-sm">{d.ratingAverage!=null?<><Star size={16} className="fill-amber-400 text-amber-500"/><strong>{Number(d.ratingAverage).toFixed(1)}</strong> ({d.ratingCount})</>:<span className="text-slate-500">No reviews yet</span>}</p>
  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4"><div><p className="text-xs text-slate-500">Consultation</p><p className="text-lg font-extrabold">৳{Number(d.fee).toLocaleString("en-BD")}</p></div><Link href={"/doctors/"+d.id} className="flex items-center gap-1 rounded-full bg-primary px-3 py-2.5 text-sm font-bold text-white hover:bg-teal-900">View profile <ArrowUpRight size={15}/></Link></div>
  {booking&&<Link href={"/book/"+d.id} className="mt-3 block rounded-xl border border-primary px-3 py-2.5 text-center text-sm font-bold text-primary hover:bg-teal-50">Book consultation</Link>}
 </article>;
}
