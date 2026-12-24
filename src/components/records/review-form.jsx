"use client";
import {useEffect,useState} from "react";
import {Star} from "lucide-react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {jsonOptions} from "@/lib/files";
import {Button} from "@/components/ui/button";
import {Field} from "@/components/ui/field";
export default function ReviewForm({appointment}){
 const [data,setData]=useState(null),[rating,setRating]=useState(5),[comment,setComment]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const eligible=appointment.status==="completed"&&appointment.paymentStatus==="paid";
 useEffect(()=>{if(!eligible)return;const c=new AbortController();api("/reviews/appointments/"+appointment.id,{signal:c.signal}).then(setData).catch(e=>{if(!c.signal.aborted)setError(e.message)});return()=>c.abort()},[appointment.id,eligible]);
 async function submit(e){e.preventDefault();setBusy(true);try{const d=await api("/reviews/appointments/"+appointment.id,jsonOptions("POST",{rating,comment}));setData({eligible:true,review:d.review});toast.success("Review published")}catch(e){toast.error(e.message)}finally{setBusy(false)}}
 if(!eligible)return null;
 return <section className="rounded-3xl border bg-white p-5"><h2 className="flex items-center gap-2 text-xl font-extrabold"><Star size={21} className="text-primary"/> Rate your consultation</h2>{error&&<p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}{!data&&!error&&<p role="status" className="mt-3">Loading review…</p>}{data?.review?<div className="mt-3"><p className="font-bold text-primary">Published: {data.review.rating}/5</p><p className="mt-2 whitespace-pre-wrap break-words text-sm">{data.review.comment||"Rating only"}</p></div>:data?.eligible&&<form className="mt-4 space-y-4" onSubmit={submit}><Field label="Rating" as="select" value={rating} onChange={e=>setRating(Number(e.target.value))}>{[5,4,3,2,1].map(n=><option value={n} key={n}>{n} / 5</option>)}</Field><Field as="textarea" label="Public feedback (optional)" rows={3} maxLength={500} value={comment} onChange={e=>setComment(e.target.value)} hint="Your feedback is public and anonymous. Do not include names, diagnoses, contact details or medical information."/><Button disabled={busy}>{busy?"Publishing…":"Publish review"}</Button></form>}</section>
}
