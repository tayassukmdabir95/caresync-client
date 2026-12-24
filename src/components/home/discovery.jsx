"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {ArrowUpRight,HeartPulse,Brain,Baby,ScanFace,Bone,Stethoscope,Activity} from "lucide-react";
import {api} from "@/lib/api";
import DoctorCard from "@/components/doctors/doctor-card";

const icons={Cardiology:HeartPulse,Neurology:Brain,Pediatrics:Baby,Dermatology:ScanFace,Orthopedics:Bone,"General Medicine":Stethoscope};
const subtitles={Cardiology:"Heart and circulation",Neurology:"Brain and nervous system",Pediatrics:"Care for children",Dermatology:"Skin, hair and nails",Orthopedics:"Bones and joints","General Medicine":"Everyday health concerns"};
function useLoad(path){
 const [state,setState]=useState({});
 useEffect(()=>{const c=new AbortController();api(path,{signal:c.signal}).then(data=>setState({data})).catch(err=>{if(!c.signal.aborted)setState({error:err.message})});return()=>c.abort()},[path]);
 return state;
}
function Heading({title,subtitle,href,action}){
 return <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2><p className="mt-2 text-slate-600">{subtitle}</p></div><Link href={href} className="flex items-center gap-2 text-sm font-bold text-primary hover:underline">{action}<ArrowUpRight size={17}/></Link></div>;
}
export function Departments({detail=false}){
 const {data,error}=useLoad("/departments");
 return <section>
  <Heading title="Explore by specialty" subtitle="Find the right department for your consultation." href={detail?"/doctors":"/departments"} action={detail?"Find specialists":"Clinics & departments"}/>
  {error?<p role="alert" className="rounded-xl border bg-white p-4">Could not load departments. Check the API connection.</p>:!data?<p role="status">Loading departments…</p>:data.departments.length===0?<p>No departments are available yet.</p>:<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
   {data.departments.map((d,i)=>{const Icon=icons[d.name]||Activity;return <Link key={d.id} href={detail?"/departments/"+encodeURIComponent(d.slug):"/doctors?department="+encodeURIComponent(d.name)} className="group relative flex min-h-44 flex-col rounded-2xl border border-border bg-white p-4 hover:border-teal-500 hover:shadow-sm">
    <span className={["grid size-12 place-items-center rounded-xl text-primary bg-[#e2f1ec]","grid size-12 place-items-center rounded-xl text-[#645424] bg-[#f8f0d5]","grid size-12 place-items-center rounded-xl text-[#435b8a] bg-[#e5ecfa]"][i%3]}><Icon size={24}/></span>
    <ArrowUpRight className="absolute right-3 top-4 text-primary transition group-hover:-translate-y-1" size={16}/>
    <h3 className="mt-4 break-words font-extrabold">{d.name}</h3><p className="mt-1 text-xs leading-5 text-slate-600">{subtitles[d.name]||d.description||"Explore available specialists"}</p>
   </Link>})}
  </div>}
 </section>
}
export function Featured(){
 const {data,error}=useLoad("/doctors/featured");
 return <section>
  <Heading title="Featured specialists" subtitle="Explore approved profiles and compare consultation fees." href="/doctors" action="View all specialists"/>
  {error?<p role="alert" className="rounded-xl border bg-white p-4">Could not load specialists. Please try again later.</p>:!data?<p role="status">Loading specialists…</p>:!data.doctors.length?<div className="rounded-3xl border border-border bg-white p-6"><h3 className="text-xl font-bold">No verified specialists yet</h3><p className="mt-2 text-slate-600">Approved doctor profiles will appear here as they become available.</p></div>:<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{data.doctors.map(d=><DoctorCard key={d.id} doctor={d}/>)}</div>}
 </section>
}
