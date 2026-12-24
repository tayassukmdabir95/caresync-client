"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Search,SlidersHorizontal,ArrowLeft,ArrowRight,SearchX} from "lucide-react";
import {api} from "@/lib/api";
import {Field} from "@/components/ui/field";
import DoctorCard from "./doctor-card";

const keys=["q","department","city","minFee","maxFee","sort","page","limit"];
const sorts=[["rating","Top rated"],["fee-asc","Fee: low to high"],["fee-desc","Fee: high to low"],["experience","Most experienced"],["newest","Recently added"]];
export default function SearchPreview({filters}){
 const qs=new URLSearchParams(keys.flatMap(k=>typeof filters[k]==="string"&&filters[k]!==""?[[k,filters[k]]]:k==="city"&&typeof filters.location==="string"?[[k,filters.location]]:[])).toString();
 const [state,setState]=useState({loading:true});
 const [departments,setDepartments]=useState([]);
 const [selectedDepartment,setSelectedDepartment]=useState(typeof filters.department==="string"?filters.department:"");
 const [feeError,setFeeError]=useState("");
 useEffect(()=>{const c=new AbortController();api("/departments",{signal:c.signal}).then(d=>setDepartments(d.departments)).catch(()=>{});return()=>c.abort()},[]);
 useEffect(()=>{const c=new AbortController();api("/doctors?"+qs,{signal:c.signal}).then(data=>setState({data})).catch(e=>{if(!c.signal.aborted)setState({error:e.message})});return()=>c.abort()},[qs]);
 const {data,error,loading}=state;

 const cities=typeof filters.city==="string"?filters.city:typeof filters.location==="string"?filters.location:"";
 const value=k=>typeof filters[k]==="string"?filters[k]:"";
 function page(number){const params=new URLSearchParams(qs);params.set("page",number);return "/doctors?"+params.toString()}
 function validate(e){const f=new FormData(e.currentTarget);if(f.get("minFee")!==""&&f.get("maxFee")!==""&&Number(f.get("minFee"))>Number(f.get("maxFee"))){e.preventDefault();setFeeError("Minimum fee must not exceed maximum fee.");}else setFeeError("");}
 return <section>
  <div className="monitor rounded-[2rem] px-6 py-9 text-white sm:p-10"><h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">Find the right specialist.</h1><p className="mt-3 max-w-xl text-teal-50/80">Compare approved profiles, consultation fees and locations before choosing your care.</p></div>
  <div className="mt-7 grid items-start gap-6 lg:grid-cols-[265px_minmax(0,1fr)]">
   <form action="/doctors" onSubmit={validate} className="space-y-4 rounded-3xl border border-border bg-white p-5">
    <div className="flex items-center justify-between gap-2"><h2 className="flex items-center gap-2 font-extrabold"><SlidersHorizontal size={19}/> Filters</h2><Link href="/doctors" className="text-sm font-bold text-primary underline">Reset</Link></div>
    <Field label="Keyword" name="q" maxLength={100} defaultValue={value("q")} placeholder="Name or specialty"/>
    <Field label="Department" name="department" as="select" value={selectedDepartment} onChange={e=>setSelectedDepartment(e.target.value)}><option value="">All departments</option>{selectedDepartment&&!departments.some(d=>d.name===selectedDepartment)&&<option>{selectedDepartment}</option>}{departments.map(d=><option key={d.id}>{d.name}</option>)}</Field>
    <Field label="City" name="city" maxLength={100} defaultValue={cities} placeholder="e.g. Dhaka"/>
    <fieldset className="space-y-3"><legend className="mb-2 text-sm font-bold">Consultation fee (৳)</legend><div className="grid grid-cols-2 gap-2"><Field label="Minimum" name="minFee" type="number" min={0} max={100000} step={1} defaultValue={value("minFee")} placeholder="0"/><Field label="Maximum" name="maxFee" type="number" min={0} max={100000} step={1} defaultValue={value("maxFee")} placeholder="5000"/></div>{feeError&&<p role="alert" className="text-sm text-rose-700">{feeError}</p>}</fieldset>
    <Field label="Sort by" name="sort" as="select" defaultValue={value("sort")||"rating"}>{sorts.map(([v,label])=><option key={v} value={v}>{label}</option>)}</Field>
    <Field label="Results per page" name="limit" as="select" defaultValue={value("limit")||"12"}>{["6","12","24"].map(n=><option key={n}>{n}</option>)}</Field>
    <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-bold text-white"><Search size={18}/> Apply filters</button>
   </form>
   <div className="min-w-0">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-extrabold">Specialists</h2>{data&&<p aria-live="polite" className="text-sm font-semibold text-slate-600">{data.total} {data.total===1?"specialist":"specialists"} found</p>}</div>
    {loading&&<div role="status" className="rounded-3xl border bg-white p-8">Loading specialists…</div>}
    {error&&<div role="alert" className="rounded-3xl border bg-white p-6 text-rose-700">{error}<Link href="/doctors" className="mt-3 block font-bold text-primary">Reset search</Link></div>}
    {data&&<>{!data.doctors.length?<div className="rounded-3xl border border-border bg-white p-8 text-center"><SearchX className="mx-auto mb-4 text-primary" size={38}/><h3 className="text-xl font-bold">No matching specialists</h3><p className="mt-2 text-slate-600">Try adjusting the filters or returning to the first page.</p><Link href={data.total?page(1):"/doctors"} className="mt-4 inline-block font-bold text-primary">{data.total?"First page":"See all specialists"}</Link></div>:<div className="grid gap-4 sm:grid-cols-2">{data.doctors.map(d=><DoctorCard key={d.id} doctor={d} booking/>)}</div>}
    {data.totalPages>1&&<nav aria-label="Results pages" className="mt-7 flex flex-wrap items-center justify-center gap-3">{data.page>1&&<Link className="flex items-center gap-2 rounded-full border bg-white px-4 py-2" href={page(data.page-1)}><ArrowLeft size={16}/> Previous</Link>}<span className="text-sm font-bold">Page {data.page} of {data.totalPages}</span>{data.page<data.totalPages&&<Link className="flex items-center gap-2 rounded-full border bg-white px-4 py-2" href={page(data.page+1)}>Next <ArrowRight size={16}/></Link>}</nav>}</>}
   </div>
  </div>
 </section>
}
