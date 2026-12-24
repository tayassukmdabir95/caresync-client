"use client";
import {useState} from "react";
import {CheckCircle2,Copy,Send,Search} from "lucide-react";
import {toast} from "sonner";
import {Field} from "@/components/ui/field";
import {api} from "@/lib/api";
const send=(path,body)=>api(path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
const labels={open:"Open","in-progress":"In progress",resolved:"Resolved"};
export default function ContactForm(){
 const [busy,setBusy]=useState(false),[ticket,setTicket]=useState(null),[error,setError]=useState("");
 const [reference,setReference]=useState(""),[tracking,setTracking]=useState(false),[tracked,setTracked]=useState(null),[trackError,setTrackError]=useState("");
 async function submit(e){
  e.preventDefault();if(busy)return;const form=e.currentTarget;setBusy(true);setError("");
  try{const result=await send("/support/tickets",Object.fromEntries(new FormData(form)));setTicket(result.ticket);setReference(result.ticket.reference);setTracked(null);setTrackError("");form.reset();toast.success("Ticket submitted")}
  catch(e){setError(e.message);toast.error("Could not submit ticket")}finally{setBusy(false)}
 }
 async function track(e){e.preventDefault();if(tracking)return;setTracking(true);setTracked(null);setTrackError("");try{const result=await send("/support/tickets/track",{reference:reference.trim()});setTracked(result.ticket)}catch(e){setTrackError(e.message)}finally{setTracking(false)}}
 async function copy(){try{await navigator.clipboard.writeText(ticket.reference);toast.success("Reference copied")}catch{toast.error("Please select and copy the reference manually")}}
 return <div className="space-y-5">
  <form onSubmit={submit} className="grid gap-4 rounded-3xl border bg-white p-6 sm:p-8">
   <h2 className="text-2xl font-extrabold">Send a support request</h2>
   <p className="text-sm text-slate-600">Use this form for account, booking and technical questions. Do not include medical records, passwords or payment card information.</p>
   <div className="grid gap-4 sm:grid-cols-2"><Field name="name" label="Name" autoComplete="name" minLength={2} maxLength={100} required/><Field name="email" label="Email" type="email" autoComplete="email" maxLength={254} required/></div>
   <Field label="Subject" name="subject" minLength={3} maxLength={120} required placeholder="What can we help you with?"/>
   <Field label="Message" name="message" as="textarea" rows={5} minLength={10} maxLength={2000} required placeholder="Describe your platform issue"/>
   {error&&<p role="alert" className="text-sm text-rose-700">{error}</p>}
   <button disabled={busy} className="flex items-center justify-center gap-2 rounded-xl bg-primary p-3.5 font-bold text-white disabled:opacity-60"><Send size={18}/>{busy?"Submitting…":"Submit ticket"}</button>
   {ticket&&<div role="status" className="rounded-2xl bg-[#e6f4ec] p-4"><p className="flex items-center gap-2 font-bold text-primary"><CheckCircle2 size={20}/> Ticket submitted</p><p className="mt-2 text-sm">Save this private reference to check your ticket status later. It will not be emailed automatically.</p><p className="mt-3 select-all break-all font-mono text-sm">{ticket.reference}</p><button type="button" onClick={copy} className="mt-3 flex items-center gap-2 text-sm font-bold text-primary"><Copy size={16}/> Copy reference</button></div>}
  </form>
  <form onSubmit={track} className="grid gap-3 rounded-3xl border bg-white p-6">
   <h2 className="text-xl font-extrabold">Track your ticket</h2><Field label="Private ticket reference" value={reference} onChange={e=>setReference(e.target.value)} minLength={48} maxLength={48} pattern="[a-f0-9]{48}" required/>
   <button disabled={tracking} className="flex items-center justify-center gap-2 rounded-xl border border-primary p-3 font-bold text-primary"><Search size={18}/>{tracking?"Checking…":"Check status"}</button>
   {trackError&&<p role="alert" className="text-sm text-rose-700">{trackError}</p>}
   {tracked&&<div role="status" className="rounded-xl bg-background p-4"><p className="font-bold">Status: {labels[tracked.status]}</p><p className="mt-1 text-sm text-slate-600">Updated: {new Date(tracked.updatedAt).toLocaleString()}</p></div>}
  </form>
 </div>
}
