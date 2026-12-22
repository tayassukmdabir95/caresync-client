"use client";
import {useEffect,useState} from "react";
import {FileCheck2,ShieldCheck} from "lucide-react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {jsonOptions,encodeFile} from "@/lib/files";
import {Field} from "@/components/ui/field";
import {Button} from "@/components/ui/button";

const fields=[["registrationNumber","Medical registration number"],["qualification","Qualifications"],["clinic","Clinic or hospital"],["city","City"]];
export default function Application(){
 const [data,setData]=useState(null),[departments,setDepartments]=useState([]),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 async function load(){const [a,b]=await Promise.all([api("/doctors/application/me"),api("/doctors/application/options")]);setData(a.doctor);setDepartments(b.departments);}
 useEffect(()=>{let live=true;Promise.all([api("/doctors/application/me"),api("/doctors/application/options")]).then(([a,b])=>{if(live){setData(a.doctor);setDepartments(b.departments)}}).catch(e=>{if(live)setError(e.message)});return()=>{live=false}},[]);
 async function submit(e){
  e.preventDefault();setBusy(true);const form=e.currentTarget;
  try{
   const body=Object.fromEntries(new FormData(form));
   body.experience=Number(body.experience);body.fee=Number(body.fee);
   body.credential=await encodeFile(body.credential);
   await api("/doctors/application",jsonOptions("POST",body));toast.success("Application submitted for review");form.reset();await load();
  }catch(err){toast.error(err.message)}finally{setBusy(false)}
 }
 if(!data)return <p role="status">{error||"Loading application…"}</p>;
 const a=data.application||{},approved=data.verificationStatus==="approved";
 return <section>
  <h1 className="text-3xl font-extrabold">Professional profile</h1>
  <div className="mt-4 flex items-start gap-4 rounded-2xl border border-border bg-white p-5">
   <ShieldCheck className="text-primary shrink-0" size={26}/>
   <div><p className="font-bold capitalize">{!data.application?"Application required":data.verificationStatus}</p>
    <p className="mt-1 text-sm text-slate-600">{approved?"Your application has been approved.":data.application?"Your submission is recorded. You can replace a pending or rejected application.":"Submit your details and a sample credential for verification."}</p>
    {data.reviewNote&&<p className="mt-3 rounded-xl bg-background p-3 text-sm">{data.reviewNote}</p>}</div>
  </div>
  <form key={a.revision||"new"} onSubmit={submit} className="mt-5 rounded-3xl border border-border bg-white p-6">
   <fieldset disabled={busy||approved} className="grid gap-4 sm:grid-cols-2">
   {fields.map(([key,label])=><Field key={key} label={label} name={key} required defaultValue={a[key]||""}/>)}
   <Field label="Department" name="department" as="select" required defaultValue={a.department||""}><option value="">Choose department</option>{departments.map(x=><option key={x}>{x}</option>)}</Field>
   <Field label="Years of experience" name="experience" type="number" min={0} max={70} required defaultValue={a.experience??0}/>
   <Field label="Consultation fee (BDT)" name="fee" type="number" min={0} max={100000} required defaultValue={a.fee??500}/>
   <div className="sm:col-span-2"><Field label="Professional biography" name="bio" as="textarea" rows={4} required maxLength={800} defaultValue={a.bio||""}/></div>
   <div className="sm:col-span-2 rounded-2xl bg-background p-4">
    <div className="mb-3 flex items-center gap-2 font-bold"><FileCheck2 size={20} className="text-primary"/> Medical license / certificate</div>
    {a.credentialType&&<p className="mb-2 text-sm text-primary">Credential on file</p>}
    {!approved&&<Field label="Attach a new document" name="credential" type="file" accept="application/pdf,image/jpeg,image/png" required hint="PDF, JPEG or PNG up to 512 KB. For this assignment use fictional credentials only."/>}
   </div>
   {!approved&&<Button className="min-h-12 sm:col-span-2" disabled={busy}>{busy?"Submitting…":"Submit application"}</Button>}
   </fieldset>
  </form>
 </section>
}
