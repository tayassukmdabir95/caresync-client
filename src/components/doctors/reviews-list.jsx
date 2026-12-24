"use client";
import {useEffect,useState} from "react";
import {Star} from "lucide-react";
import {api} from "@/lib/api";
export default function ReviewsList({id}){
 const [rows,setRows]=useState(null),[error,setError]=useState("");
 useEffect(()=>{const c=new AbortController();api("/doctors/"+id+"/reviews",{signal:c.signal}).then(d=>setRows(d.reviews)).catch(e=>{if(!c.signal.aborted)setError(e.message)});return()=>c.abort()},[id]);
 return <article className="rounded-3xl border bg-white p-6"><h2 className="text-2xl font-extrabold">Patient feedback</h2><p className="mt-2 text-sm text-slate-600">Anonymous reviews from completed paid consultations.</p>{error&&<p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}{!rows&&!error&&<p role="status" className="mt-3 text-sm">Loading reviews…</p>}{rows?.length===0&&<p className="mt-4 text-sm">No reviews yet.</p>}{rows?.map(r=><div key={r.id} className="mt-4 border-t border-border pt-4"><div className="flex items-center gap-2"><Star size={18} className="fill-amber-400 text-amber-500"/><strong>{r.rating} / 5</strong><span className="text-xs text-slate-500">{new Date(r.createdAt).toLocaleDateString("en-BD")}</span></div><p className="mt-2 whitespace-pre-wrap break-words text-sm">{r.comment||"Rating only"}</p></div>)}</article>
}
