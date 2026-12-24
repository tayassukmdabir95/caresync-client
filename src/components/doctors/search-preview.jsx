"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {api} from "@/lib/api";
import DoctorCard from "./doctor-card";
export default function SearchPreview({filters}){
 const qs=new URLSearchParams(Object.entries(filters).filter(([,v])=>typeof v==="string"&&v!=="")).toString();
 const [state,setState]=useState({loading:true});
 useEffect(()=>{const controller=new AbortController();api("/doctors?"+qs,{signal:controller.signal}).then(data=>setState({data})).catch(e=>{if(!controller.signal.aborted)setState({error:e.message})});return()=>controller.abort()},[qs]);
 const {data,error,loading}=state;
 function page(number){const params=new URLSearchParams(qs);params.set("page",number);return "/doctors?"+params.toString()}
 return <section>
  <h1 className="text-4xl font-extrabold tracking-tight">Find specialists</h1>
  <form action="/doctors" className="my-6 grid gap-3 rounded-2xl border border-border bg-white p-4 sm:grid-cols-[1fr_1fr_auto]">
   <input name="q" aria-label="Search specialists" className="field-control" defaultValue={filters.q||""} placeholder="Name or specialty"/>
   <input name="city" aria-label="City" className="field-control" defaultValue={filters.city||""} placeholder="City"/>
   {filters.department&&<input type="hidden" name="department" value={filters.department}/>}
   <button className="rounded-xl bg-primary px-6 py-3 font-bold text-white">Search</button>
  </form>
  {filters.department&&<p className="mb-4">Department: <strong>{filters.department}</strong> · <Link href="/doctors" className="text-primary underline">Clear filters</Link></p>}
  {loading&&<p role="status">Loading specialists…</p>}{error&&<p role="alert" className="rounded-xl bg-white p-5 text-rose-700">{error} · <Link href="/doctors">Reset search</Link></p>}
  {data&&<><p className="mb-4 text-sm font-semibold text-slate-600">{data.total} specialists found</p>
  {!data.doctors.length?<div className="rounded-3xl border border-border bg-white p-8"><h2 className="text-xl font-bold">No matching specialists</h2><p className="mt-2 text-slate-600">Try a different city or specialty.</p><Link href="/doctors" className="mt-4 inline-block font-bold text-primary">See all specialists</Link></div>:<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{data.doctors.map(d=><DoctorCard key={d.id} doctor={d}/>)}</div>}
  {data.totalPages>1&&<nav aria-label="Results pages" className="mt-6 flex items-center justify-center gap-4">{data.page>1&&<Link className="rounded-full border bg-white px-4 py-2" href={page(data.page-1)}>Previous</Link>}<span>{data.page} / {data.totalPages}</span>{data.page<data.totalPages&&<Link className="rounded-full border bg-white px-4 py-2" href={page(data.page+1)}>Next</Link>}</nav>}</>}
 </section>
}
