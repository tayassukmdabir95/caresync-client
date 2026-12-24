"use client";
import {useEffect,useState} from "react";
import {Download,Video,FileText} from "lucide-react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {downloadPdf} from "@/lib/download";
import {Button} from "@/components/ui/button";
export default function ConsultationSummary({appointment}){
 const [data,setData]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const eligible=appointment.paymentStatus==="paid"&&["confirmed","in-progress","completed"].includes(appointment.status);
 useEffect(()=>{if(!eligible)return;const c=new AbortController();const load=()=>api("/consultations/"+appointment.id,{signal:c.signal}).then(d=>{setData(d.consultation);setError("")}).catch(e=>{if(!c.signal.aborted)setError(e.message)});load();const i=setInterval(load,10000);return()=>{c.abort();clearInterval(i)}},[appointment.id,appointment.status,eligible]);
 async function download(){setBusy(true);try{await downloadPdf("/consultations/"+appointment.id+"/pdf","caresync-visit-"+appointment.id+".pdf");toast.success("Summary downloaded")}catch(e){toast.error(e.message)}finally{setBusy(false)}}
 if(!eligible)return null;
 return <section className="rounded-3xl border bg-white p-5"><h2 className="flex items-center gap-2 text-xl font-extrabold"><FileText size={22} className="text-primary"/> Consultation record</h2>{error&&<p role="alert" className="mt-3 text-rose-700">{error}</p>}{!data&&!error&&<p className="mt-3 text-sm" role="status">Loading record…</p>}{data&&<><p className="mt-3 text-sm">Attendance: <strong>{data.attendance}</strong></p>{data.mode==="online"&&["confirmed","in-progress"].includes(data.status)&&<div className="mt-4 rounded-xl bg-background p-4">{data.meetingUrl?<a className="inline-flex items-center gap-2 font-bold text-primary underline" href={data.meetingUrl} target="_blank" rel="noopener noreferrer"><Video size={19}/> Join consultation</a>:<p className="text-sm">Your specialist has not shared a meeting link yet.</p>}<p className="mt-2 text-xs text-slate-600">Video access is through the specialist’s external meeting service.</p></div>}{data.status==="completed"?<div className="mt-5 space-y-4"><div><h3 className="font-bold">Consultation summary</h3><p className="mt-1 whitespace-pre-wrap break-words text-sm">{data.sharedNotes||"No shared notes provided."}</p></div><div><h3 className="font-bold">Specialist-entered prescription / instructions</h3><p className="mt-1 whitespace-pre-wrap break-words text-sm">{data.prescription||"No prescription provided."}</p></div><Button disabled={busy} onClick={download}><Download size={17}/> Download consultation PDF</Button></div>:<p className="mt-4 text-sm text-slate-600">Visit notes and prescriptions appear after the specialist completes the consultation.</p>}</>}</section>
}
