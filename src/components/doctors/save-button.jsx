"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Bookmark} from "lucide-react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {useSession} from "@/providers/session";
export default function SaveButton({id}){
 const {user}=useSession(),[saved,setSaved]=useState(null),[busy,setBusy]=useState(false);
 const patient=user?.role==="patient";
 useEffect(()=>{if(!patient)return;const c=new AbortController();api("/favorites/"+id,{signal:c.signal}).then(d=>setSaved(d.saved)).catch(()=>{});return()=>c.abort()},[patient,id,user?.id]);
 async function toggle(){setBusy(true);try{const d=await api("/favorites/"+id,{method:saved?"DELETE":"PUT"});setSaved(d.saved);toast.success(d.saved?"Specialist saved":"Specialist removed")}catch(e){toast.error(e.message)}finally{setBusy(false)}}
 if(user===undefined)return null;
 if(!user)return <Link href="/login" className="mt-3 flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold text-primary"><Bookmark size={16}/> Sign in to save</Link>;
 if(!patient)return null;
 return <button type="button" aria-pressed={saved===true} disabled={busy||saved===null} onClick={toggle} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold text-primary"><Bookmark size={16} fill={saved?"currentColor":"none"}/>{saved===null?"Checking…":saved?"Saved specialist":"Save specialist"}</button>
}
