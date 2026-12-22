"use client";
import {useEffect,useState} from "react";
import Image from "next/image";
import {toast} from "sonner";
import {Camera,UserRound} from "lucide-react";
import {api} from "@/lib/api";
import {encodeFile,jsonOptions} from "@/lib/files";
import {Field} from "@/components/ui/field";
import {Button} from "@/components/ui/button";
import {useSession} from "@/providers/session";

export default function Profile() {
  const [data,setData]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState(false),[failed,setFailed]=useState(false);
  const {refresh}=useSession();
  useEffect(()=>{let active=true;api("/users/me").then(({user})=>{if(active)setData(user)}).catch(e=>{if(active)setError(e.message)});return()=>{active=false}},[]);
  const change=(key,value)=>setData(old=>({...old,[key]:value}));
  async function upload(e){
    const file=e.target.files[0];if(!file)return;
    setBusy(true);
    try{const image=await encodeFile(file);const {url}=await api("/users/me/avatar",jsonOptions("POST",{image}));change("photoURL",url);setFailed(false);toast.success("Photo uploaded. Save changes to apply it.");}
    catch(err){toast.error(err.message)}finally{setBusy(false);e.target.value=""}
  }
  async function save(e){
    e.preventDefault();setBusy(true);
    try{const {user}=await api("/users/me",jsonOptions("PATCH",data));setData(user);await refresh();toast.success("Profile saved");}
    catch(err){toast.error(err.message)}finally{setBusy(false)}
  }
  if(!data)return <p role="status">{error||"Loading your profile…"}</p>;
  return <section className="mx-auto max-w-4xl">
    <h1 className="text-4xl font-extrabold tracking-tight">Profile settings</h1>
    <p className="mt-2 text-slate-600">Manage your personal information and photo.</p>
    <form onSubmit={save} className="mt-7 grid gap-7 rounded-3xl border border-border bg-white p-6 md:grid-cols-[1fr_2fr] md:p-8">
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-background p-5 text-center">
        {data.photoURL&&!failed?<Image src={data.photoURL} unoptimized width={100} height={100} alt="Profile photo" onError={()=>setFailed(true)} referrerPolicy="no-referrer" className="size-24 rounded-full object-cover"/>:<UserRound size={60} className="rounded-full bg-teal-100 p-3 text-primary"/>}
        <p className="font-bold">{data.name}</p><p className="text-sm capitalize text-primary">{data.role}</p>
        <label className="flex cursor-pointer items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-semibold"><Camera size={16}/> Upload photo<input type="file" disabled={busy} accept="image/png,image/jpeg" onChange={upload} className="sr-only"/></label>
        <p className="text-xs text-slate-600">JPEG or PNG, up to 512 KB. Profile photos uploaded here are hosted publicly by ImgBB. Use a sample photo.</p>
      </div>
      <div className="grid gap-5">
        <Field label="Name" required value={data.name} onChange={e=>change("name",e.target.value)}/>
        <Field label="Email" value={data.email} readOnly/>
        <Field label="Phone" type="tel" value={data.phone} onChange={e=>change("phone",e.target.value)}/>
        <Field label="Bio" as="textarea" rows={4} maxLength={500} value={data.bio} onChange={e=>change("bio",e.target.value)}/>
        <Field label="Photo URL" type="url" value={data.photoURL} onChange={e=>{change("photoURL",e.target.value);setFailed(false)}}/>
        <Button disabled={busy} className="min-h-12">{busy?"Working…":"Save changes"}</Button>
      </div>
    </form>
  </section>
}
